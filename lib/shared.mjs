/* Isti core.js i render.js koje koristi i pregledac. */
import { createRequire } from "module";
const require = createRequire(import.meta.url);
export const PG = require("../public/assets/core.js");
export const R = require("../public/assets/render.js");
