import { Command } from "commander";
import { request } from "../client.js";
import { print } from "../output.js";
import type { Agent } from "../types.js";

export function registerAgents(program: Command) {
  const cmd = program.command("agents").description("Manage agents");

  cmd
    .command("list")
    .description("List all active agents")
    .action(async () => {
      const data = await request<Agent[]>("GET", "/agents");
      print(data);
    });
}
