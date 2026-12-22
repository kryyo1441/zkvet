import { execFile } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { basename, join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);

export type Compiled = { r1cs: string; wasm: string; sym: string };

// Run circom on one .circom file and return the paths of what it wrote.
export async function compile(circuit: string, outDir: string): Promise<Compiled> {
  await mkdir(outDir, { recursive: true }); // circom won't create it for us

  try {
    await run("circom", [circuit, "--r1cs", "--wasm", "--sym", "-o", outDir]);
  } catch (e) {
    const err = e as NodeJS.ErrnoException & { stderr?: string };
    if (err.code === "ENOENT") {
      throw new Error(
        "circom isn't installed (or isn't on your PATH).\n" +
          "Install circom 2: https://docs.circom.io/getting-started/installation/",
      );
    }
    // circom's own error already points at the file, line and column
    throw new Error(`circom couldn't compile ${circuit}:\n${err.stderr ?? err.message}`);
  }

  const name = basename(circuit, ".circom");
  return {
    r1cs: join(outDir, `${name}.r1cs`),
    wasm: join(outDir, `${name}_js`, `${name}.wasm`),
    sym: join(outDir, `${name}.sym`),
  };
}
