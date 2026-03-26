import { createContext } from "react";
import parsedJSON from "../assets/runewords.json";
import type { Runeword } from "../parser_types";

const parsed = parsedJSON as unknown as Runeword[];

export const RunewordContext = createContext(parsed);
