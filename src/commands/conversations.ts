import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { Conversation, ConversationList, Message } from "../types.js";

export function registerConversations(program: Command) {
  const cmd = program.command("conversations").description("Manage support conversations");

  cmd
    .command("list")
    .description("List conversations")
    .option("--limit <n>", "Max results (3-250, default 25)", parseInt)
    .option("--search <query>", "Filter: status:, assigned:, unassigned:, tag:, or keyword")
    .option("--cursor <cursor>", "Pagination cursor from previous response")
    .option("--order <order>", "Sort: priority|oldest|newest|longest")
    .action(async (opts) => {
      const data = await request<ConversationList>("GET", "/conversations", {
        params: {
          limit: opts.limit,
          search: opts.search,
          cursor: opts.cursor,
          order: opts.order,
        },
      });
      print(data);
    });

  cmd
    .command("get")
    .description("Get a specific conversation")
    .argument("<id>", "Conversation ID")
    .action(async (id) => {
      const data = await request<Conversation>("GET", `/conversations/${id}`);
      print(data);
    });

  cmd
    .command("update")
    .description("Update a conversation")
    .argument("<id>", "Conversation ID")
    .option("--status <status>", "OPENED|CLOSED|SPAM|SNOOZED")
    .option("--agent-id <id>", "Assign to agent", parseInt)
    .option("--snooze-until <time>", "Snooze until (ISO 8601, 5m, tomorrow)")
    .action(async (id, opts) => {
      const body: Record<string, unknown> = {};
      if (opts.status) body.status = opts.status;
      if (opts.agentId) body.agent_id = opts.agentId;
      if (opts.snoozeUntil) body.snooze_until = opts.snoozeUntil;
      const data = await request<Conversation>("PATCH", `/conversations/${id}`, { body });
      print(data);
    });

  cmd
    .command("delete")
    .description("Delete a conversation permanently")
    .argument("<id>", "Conversation ID")
    .action(async (id) => {
      await request<void>("DELETE", `/conversations/${id}`);
      print({ success: true, deleted: Number(id) });
    });

  cmd
    .command("compose")
    .description("Create and send a new conversation")
    .requiredOption("--channel-id <id>", "Channel to send from", parseInt)
    .requiredOption("--to <email>", "Recipient email")
    .option("--cc <emails>", "CC recipients")
    .option("--bcc <emails>", "BCC recipients")
    .requiredOption("--subject <subject>", "Email subject")
    .requiredOption("--content <html>", "HTML body content")
    .requiredOption("--agent-id <id>", "Sending agent ID", parseInt)
    .option("--delay <seconds>", "Delay before sending (0-86400, default 7)", parseInt)
    .action(async (opts) => {
      const data = await request<Message>("POST", "/conversations/compose", {
        body: {
          channel_id: opts.channelId,
          to: opts.to,
          cc: opts.cc,
          bcc: opts.bcc,
          subject: opts.subject,
          content: { content: opts.content },
          agent_id: opts.agentId,
          delay: opts.delay,
        },
      });
      print(data);
    });

  cmd
    .command("bulk")
    .description("Bulk update multiple conversations")
    .requiredOption("--ids <ids>", "Comma-separated conversation IDs")
    .option("--status <status>", "OPENED|CLOSED|SPAM|SNOOZED|DELETE")
    .option("--agent-id <id>", "Assign to agent", parseInt)
    .option("--tag <tag>", "Tag to add")
    .option("--untag <tag>", "Tag to remove")
    .option("--block", "Block contact when marking SPAM")
    .action(async (opts) => {
      const body: Record<string, unknown> = {
        ids: opts.ids.split(",").map(Number),
      };
      if (opts.status) body.status = opts.status;
      if (opts.agentId) body.agent_id = opts.agentId;
      if (opts.tag) body.tag = opts.tag;
      if (opts.untag) body.untag = opts.untag;
      if (opts.block) body.block = true;
      const data = await request<unknown>("POST", "/conversations/bulk", { body });
      print(data);
    });
}
