export const EMOJIS = [
  "✨","🔥","🐛","🚀","✅","🧹","🩹","🧪","🔧","💄","📝",
  "🍀","🧠","🤖","🧰","🦄","🌈","🛟","🧊","🍕","🥑","🎯",
  "⏱️","🔒","📦","🔍","♻️","🌱","💥","📈","🧱","🧩","🛠️"
];

// optional mapping to Conventional Commit types (used when it can guess)
export const TYPE_TO_EMOJI = {
  feat: ["🚀","✨","🎯","🌈"],
  fix:  ["🐛","🩹","🔧","🛟"],
  docs: ["📝","📚"],
  chore:["🧹","🧰","♻️"],
  test: ["🧪","✅"],
  perf: ["⚡","📈","⏱️"],
  refactor:["🧠","🧩","🔧"],
  ci:   ["🤖","🛠️"],
  style:["💄","🎨"]
};
