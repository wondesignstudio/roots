import ts from "typescript";
import fs from "node:fs";
const content = fs.readFileSync("src/docs/code.ts", "utf8");
const module = ts.transpileModule(content, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const { snippet } = await import(
  "data:text/javascript;base64," + Buffer.from(module).toString("base64")
);
const reg = JSON.parse(fs.readFileSync("public/registry.json"));
let output =
  'import { useState } from "react"\nimport { multipartUpload, ' +
  reg.components.map((i) => i.name).join(", ") +
  ' } from "../src/kit/index"\n';
for (const item of reg.components) {
  const example = snippet(item, item.props);
  item.example = example;
  output +=
    example
      .slice(example.indexOf("export default"))
      .replace(
        "export default function Example",
        "export function Example" + item.name,
      ) + "\n";
}
fs.writeFileSync("tests/examples.tsx", output);

fs.writeFileSync("public/registry.json", JSON.stringify(reg, null, 2) + "\n");
