import { readFileSync, readSync } from "fs";
import path from "path";

export default function Home() {
  const file = readFileSync(
    path.join(process.cwd(), "/public/content.json"),
    "utf-8"
  ).toString();

  const parsed = JSON.parse(file) as string[];

  return (
    <div>
      {parsed.map((entry, index) => (
        <p key={index}>{entry}</p>
      ))}
    </div>
  );
}
