import { readFileSync } from "node:fs";

export function readJsonData(filePath: string): any {
    return JSON.parse(readFileSync(filePath, "utf-8"));
}
