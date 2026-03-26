#!/usr/bin node

const runewordsPageUrl = "https://docs.median-xl.com/doc/items/runewords";

import axios from "axios";
import fs from "fs";
import {JSDOM} from "jsdom";
import { parse } from "./src/parse";
import { Runeword } from "./src/parser_types";

const parseRunewordsPage = async () => {
    const response = await axios.get(runewordsPageUrl);
    const html = response.data;

    const dom = new JSDOM(html);

    globalThis.Node = dom.window.Node;

    const runewords = parse(html, dom.window.DOMParser, dom.window.XPathResult);

    fs.writeFileSync("./src/assets/runewords.json", JSON.stringify(runewords, null, 2));
};

parseRunewordsPage().catch((error) => {
    console.error("Error parsing runewords page:", error);
    process.exit(1);
}).then(() => {
    console.log("Runewords parsed and saved to src/assets/runewords.json");
});