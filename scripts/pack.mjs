import {
  readFileSync as read,
  writeFileSync as write,
  copyFileSync,
} from "node:fs";
copyFileSync("public/tokens.css", "lib/tokens.css");
write(
  "lib/style.css",
  read("public/tokens.css", "utf8") +
    "\n" +
    read("src/kit/style.css", "utf8") +
    "\n" +
    read("src/kit/patterns.css", "utf8") +
    "\n" +
    read("src/kit/extras.css", "utf8"),
);
