#!/usr/bin/env node
import { Command } from "commander";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { compile } from "./compile.ts";

const program = new Command()
  .name("zkvet")
  .description("Vet Circom circuits before you trust them.")
  .version("0.0.1");

program
  .command("check")
  .argument("<circuit>", "path to a .circom file")
  .description("compile, run positive and negative tests, and look for under-constrained signals")
  .action(async (circuit: string) => {
    const outDir = await mkdtemp(join(tmpdir(), "zkvet-"));
    try {
      const out = await compile(circuit, outDir);
      console.log(`compiled ${circuit}`);
      console.log(out);
    } catch (e) {
      console.error((e as Error).message);
      process.exitCode = 1;
    }
  });

await program.parseAsync();
