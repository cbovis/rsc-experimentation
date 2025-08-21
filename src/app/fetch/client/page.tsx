import { Renderer } from "./_renderer";
import { readFileSync } from "fs";
import path from "path";

export default function Home() {
  const file = readFileSync(
    path.join(process.cwd(), "/public/content.json"),
    "utf-8"
  ).toString();

  const parsed = JSON.parse(file) as string[];

  return <Renderer content={parsed} />;
}
