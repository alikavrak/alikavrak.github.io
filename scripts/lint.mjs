import { readdir, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import ts from "typescript";

const errors = [];
async function inspect(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) {
      await inspect(path);
      continue;
    }
    if (!/\.(ts|m?js|css|svg)$/.test(path)) continue;
    const source = await readFile(path, "utf8");
    if (!source.endsWith("\n")) errors.push(`${path}: expected a final newline`);
    for (const [index, line] of source.split("\n").entries()) {
      if (/[ \t]+$/.test(line)) errors.push(`${path}:${index + 1}: trailing whitespace`);
    }
    if (/\.m?js$/.test(path)) {
      const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
      if (result.status !== 0) errors.push(result.stderr || `${path}: syntax check failed`);
    }
    if (path.endsWith(".ts")) {
      const file = ts.createSourceFile(path, source, ts.ScriptTarget.Latest, true);
      function visit(node) {
        if (node.kind === ts.SyntaxKind.AnyKeyword || node.kind === ts.SyntaxKind.DebuggerStatement) {
          const { line } = file.getLineAndCharacterOfPosition(node.getStart(file));
          errors.push(`${path}:${line + 1}: avoid explicit any and debugger statements`);
        }
        ts.forEachChild(node, visit);
      }
      visit(file);
    }
  }
}

for (const directory of ["src", "public", "scripts"]) await inspect(directory);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("Source lint passed (JavaScript syntax, TypeScript rules and whitespace).");
}
