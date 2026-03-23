import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { Contact } from "../types.js";

export function registerContacts(program: Command) {
  const cmd = program.command("contacts").description("Manage contacts");

  cmd
    .command("search")
    .description("Search for contacts")
    .option("--query <query>", "Search term (prefix with @ to search email only)")
    .option("--limit <n>", "Max results (1-99, default 10)", parseInt)
    .action(async (opts) => {
      const data = await request<Contact[]>("GET", "/contacts", {
        params: {
          query: opts.query,
          limit: opts.limit,
        },
      });
      print(data);
    });

  cmd
    .command("get")
    .description("Get contact details")
    .argument("<id>", "Contact ID")
    .action(async (id) => {
      const data = await request<Contact>("GET", `/contacts/${id}`);
      print(data);
    });

  cmd
    .command("update")
    .description("Update a contact")
    .argument("<id>", "Contact ID")
    .requiredOption("--name <name>", "New contact name")
    .action(async (id, opts) => {
      const data = await request<Contact>("PATCH", `/contacts/${id}`, {
        body: { name: opts.name },
      });
      print(data);
    });
}
