// Model names come from references/models.json (one shared file). Never hard-code a model id in a script.
//   import { model, coder } from "../models.mjs";
//   model("vision")  -> the API id for a role in defaults (an image key like "nano-banana-3" resolves to its API model id)
//   coder("fable")   -> { key, label, id, cli, ... } from the coders block
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
export const MODELS_FILE = process.env.MODELS_JSON || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "references", "models.json");
export const M = JSON.parse(fs.readFileSync(MODELS_FILE, "utf8"));
export const model = (role) => {
  const v = M.defaults[role];
  if (typeof v === "string" && M.image?.[v]?.model) return M.image[v].model;
  return v;
};
export const coder = (key) => {
  const c = M.coders?.[key];
  if (!c || !c.id) throw new Error(`unknown coder "${key}". Coders in references/models.json: ${Object.keys(M.coders || {}).filter((k) => M.coders[k]?.id).join(", ")}`);
  return { key, ...c };
};
export const coderKeys = () => Object.keys(M.coders || {}).filter((k) => M.coders[k]?.id);
