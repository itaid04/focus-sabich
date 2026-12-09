// PreToolUse hook: blocks any tool call that touches the secrets file (.env.local).
// Exit code 2 stops the call; the reason on stderr goes back to Claude.
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8").replace(/^﻿/, ""));
const tool = input.tool_name ?? "";
const args = input.tool_input ?? {};

// The secrets file, or a wildcard that would match it (.env*, .env.*).
const SECRET = /\.env\.local|\.env\*|\.env\.\*|\.env\.l\*/i;

// Text to check for each kind of tool. A Grep pattern is only a search word, so it is skipped.
const fields = ["file_path", "notebook_path", "path", "glob", "command"];
if (tool === "Glob") fields.push("pattern");
const text = fields.map((f) => String(args[f] ?? "")).join("\n");

if (!SECRET.test(text)) process.exit(0);

// Allowed: git commands that only check the file is ignored. Any chaining or redirection is refused.
const command = String(args.command ?? "").trim();
const gitOnly = /^git\s+(check-ignore|status)\b/.test(command) && !/[;&|`$<>\n]/.test(command);
if (gitOnly) process.exit(0);

console.error(
  "נחסם: .env.local הוא קובץ הסודות של המשתמש. אסור לקרוא, לחפש או לשנות אותו, גם לא דרך הטרמינל. " +
    "אפשר להשתמש ב-.env.example.",
);
process.exit(2);
