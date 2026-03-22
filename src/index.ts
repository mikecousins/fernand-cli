#!/usr/bin/env node

import { Command } from "commander";
import { setApiKey } from "./config.js";
import { registerConversations } from "./commands/conversations.js";
import { registerMessages } from "./commands/messages.js";
import { registerNotes } from "./commands/notes.js";
import { registerTags } from "./commands/tags.js";
import { registerContacts } from "./commands/contacts.js";
import { registerAgents } from "./commands/agents.js";

const program = new Command();

program
  .name("fernand")
  .description("CLI for AI agents to interact with the Fernand support system")
  .version("1.0.0")
  .option("--api-key <key>", "Fernand API key (or set FERNAND_API_KEY env var)")
  .hook("preAction", (thisCommand) => {
    const opts = thisCommand.optsWithGlobals();
    if (opts.apiKey) {
      setApiKey(opts.apiKey);
    }
  });

registerConversations(program);
registerMessages(program);
registerNotes(program);
registerTags(program);
registerContacts(program);
registerAgents(program);

program.parse();
