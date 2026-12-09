// SessionStart hook (matcher "compact"): after the conversation is compacted,
// whatever this script prints to stdout is added to Claude's context.
console.log(
  [
    "Project rules (focus-sabich), after compaction:",
    "1. The menu comes only from Supabase `menu_items` via getMenu(). Never hard-code dishes or prices, no fallback menu.",
    "2. Never read or edit .env.local, and never put a key in code. Run `npm run check` after every change.",
    "3. Hebrew RTL: keep <html lang=\"he\" dir=\"rtl\">, use logical Tailwind classes (ms-, me-, ps-, pe-), prices as ₪32 inside dir=\"ltr\".",
    "4. DB changes are recorded in supabase/schema.sql and seed.sql (safe to run again); say what you change before you run it.",
  ].join("\n"),
);
