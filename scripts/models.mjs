// Model names come from references/models.json (one shared file). import { model } from "../models.mjs"; model("vision")
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
export const M = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "references", "models.json"), "utf8"));
export const model = (role) => M.defaults[role];
