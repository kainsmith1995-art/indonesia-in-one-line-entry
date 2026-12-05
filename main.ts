import { mkdirSync, writeFileSync } from "node:fs";

const line = "Book Indonesia: at a Yogyakarta night market, a paper cone of hot gudeg rests in your hands while gamelan threads through the crowd—one bite, and the map becomes an invitation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
