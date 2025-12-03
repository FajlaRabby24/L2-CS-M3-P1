import path from "path";
import fs from "fs";

const filePath = path.join(process.cwd(), "./src/database/database.json");

export const readProduct = () => {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
};

export const writeProduct = (product: any) => {
  fs.writeFileSync(filePath, JSON.stringify(product));
};
