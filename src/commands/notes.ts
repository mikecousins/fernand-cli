import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { ConversationNote } from "../types.js";

export function registerNotes(program: Command) {
  const cmd = program.command("notes").description("Manage conversation notes");

  cmd
    .command("add")
    .description("Add an internal note to a conversation")
    .argument("<conversation-id>", "Conversation ID")
    .requiredOption("--message <html>", "Note content (HTML)")
    .action(async (conversationId, opts) => {
      const data = await request<ConversationNote>(
        "POST",
        `/conversations/${conversationId}/notes`,
        { body: { message: opts.message } }
      );
      print(data);
    });

  cmd
    .command("update")
    .description("Update a note")
    .argument("<conversation-id>", "Conversation ID")
    .argument("<note-id>", "Note ID")
    .requiredOption("--message <html>", "Updated note content (HTML)")
    .action(async (conversationId, noteId, opts) => {
      const data = await request<ConversationNote>(
        "PATCH",
        `/conversations/${conversationId}/notes/${noteId}`,
        { body: { message: opts.message } }
      );
      print(data);
    });

  cmd
    .command("delete")
    .description("Delete a note")
    .argument("<conversation-id>", "Conversation ID")
    .argument("<note-id>", "Note ID")
    .action(async (conversationId, noteId) => {
      await request<void>(
        "DELETE",
        `/conversations/${conversationId}/notes/${noteId}`
      );
      print({ success: true, deleted: noteId });
    });
}
