import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { TimelineItem, Message } from "../types.js";

export function registerMessages(program: Command) {
  const cmd = program.command("messages").description("Manage conversation messages");

  cmd
    .command("list")
    .description("List messages in a conversation")
    .argument("<conversation-id>", "Conversation ID")
    .option("--before <timestamp>", "Fetch entries before this time (ISO 8601 or Unix)")
    .option("--limit <n>", "Max results (5-100, default 20)", parseInt)
    .action(async (conversationId, opts) => {
      const data = await request<TimelineItem[]>(
        "GET",
        `/conversations/${conversationId}/messages`,
        {
          params: {
            before: opts.before,
            limit: opts.limit,
          },
        }
      );
      print(data);
    });

  cmd
    .command("reply")
    .description("Reply to a conversation")
    .argument("<conversation-id>", "Conversation ID")
    .requiredOption("--content <html>", "HTML content of the reply")
    .option("--agent-id <id>", "Sending agent ID", parseInt)
    .option("--agent-email <email>", "Sending agent email (alt to --agent-id)")
    .option("--delay <seconds>", "Delay before sending (0-86400, default 7)", parseInt)
    .action(async (conversationId, opts) => {
      const body: Record<string, unknown> = {
        content: opts.content,
      };
      if (opts.agentId) body.agent_id = opts.agentId;
      if (opts.agentEmail) body.agent_email = opts.agentEmail;
      if (opts.delay !== undefined) body.delay = opts.delay;
      const data = await request<Message>(
        "POST",
        `/conversations/${conversationId}/reply`,
        { body }
      );
      print(data);
    });

  cmd
    .command("delete")
    .description("Delete a message permanently")
    .argument("<conversation-id>", "Conversation ID")
    .argument("<message-id>", "Message ID")
    .action(async (conversationId, messageId) => {
      await request<void>(
        "DELETE",
        `/conversations/${conversationId}/messages/${messageId}`
      );
      print({ success: true, deleted: messageId });
    });
}
