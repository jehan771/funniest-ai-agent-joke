// funniest-ai-agent-joke — one-line joke about AI agents.
// The joke is a fixed, deterministic string: the same text on every run.
// Angle (winner of local DEV pairwise, v3): the agent's status update
// promises work, then it loses the task itself — context loss as the turn.
import { writeFileSync, mkdirSync } from "node:fs";

const JOKE: string =
  "My agent said \u2018working on it\u2019 for forty minutes, then asked me what \u2018it\u2019 was.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
