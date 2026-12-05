import { mkdirSync, writeFileSync } from "node:fs";

const line = "Indonesia begins where your feet meet a coral beach, gamelan floats through the palms, and satay smoke leads you into a night market—book the flight and follow it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
