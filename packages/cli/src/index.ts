#!/usr/bin/env node
import { Command } from "commander";

const program = new Command()
  .name("zkvet")
  .description("Vet Circom circuits before you trust them.")
  .version("0.0.1");

program
  .command("check")
  .argument("<circuit>", "path to a .circom file")
  .description("compile, run positive and negative tests, and look for under-constrained signals")
  .action((circuit: string) => {
    console.error(`zkvet check: not implemented yet (got ${circuit})`);
    process.exitCode = 1;
  });

program.parse();
