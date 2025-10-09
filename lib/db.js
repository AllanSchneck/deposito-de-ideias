import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "ideias.json");

export async function readIdeas() {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch (error) {
    console.error("Erro ao ler ideias.json", error);
    return [];
  }
}

export async function writeIdeas(data) {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Erro ao escrever ideias.json", error);
  }
}
