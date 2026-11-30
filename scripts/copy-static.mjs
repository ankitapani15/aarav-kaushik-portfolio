import fs from "node:fs";
import path from "node:path";

const copyDir = (source, destination) => {
  if (fs.existsSync(source)) {
    fs.cpSync(source, destination, { recursive: true });
  }
};

copyDir("public", ".next/standalone/public");
copyDir(".next/static", ".next/standalone/.next/static");

console.log("Standalone static assets copied successfully.");
