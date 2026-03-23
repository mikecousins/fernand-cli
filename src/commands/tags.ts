import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { Tag } from "../types.js";

export function registerTags(program: Command) {
  const cmd = program.command("tags").description("Manage tags");

  cmd
    .command("list")
    .description("List all tags")
    .action(async () => {
      const data = await request<Tag[]>("GET", "/tags");
      print(data);
    });

  cmd
    .command("create")
    .description("Create a new tag")
    .requiredOption("--name <name>", "Tag name")
    .option("--color <color>", "Tag color")
    .action(async (opts) => {
      const body: Record<string, unknown> = { name: opts.name };
      if (opts.color) body.color = opts.color;
      const data = await request<Tag>("POST", "/tags", { body });
      print(data);
    });

  cmd
    .command("add")
    .description("Add a tag to a conversation")
    .argument("<conversation-id>", "Conversation ID")
    .requiredOption("--tag <tag>", "Tag name or slug")
    .action(async (conversationId, opts) => {
      const data = await request<unknown>(
        "POST",
        `/conversations/${conversationId}/tags`,
        { body: { tag: opts.tag } }
      );
      print(data);
    });

  cmd
    .command("remove")
    .description("Remove a tag from a conversation")
    .argument("<conversation-id>", "Conversation ID")
    .requiredOption("--tag <tag>", "Tag name or slug")
    .action(async (conversationId, opts) => {
      await request<void>(
        "DELETE",
        `/conversations/${conversationId}/tags/${encodeURIComponent(opts.tag)}`
      );
      print({ success: true, removed: opts.tag, conversation_id: Number(conversationId) });
    });
}
