import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "We locked ourselves inside on purpose because your spare key has spent three years bragging he could handle an emergency, and we wanted to watch him finally earn his keep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
