import { FastifyInstance } from "fastify";
import {
  AIItemData,
  ImproveDescriptionResponse,
  SuggestPriceResponse,
} from "./types.js";

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const MODEL = process.env.OLLAMA_MODEL || "qwen2.5:3b";

async function callOllama(prompt: string): Promise<string> {
  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      prompt,
      stream: false,
      options: { temperature: 0.7, keep_alive: "5m" },
    }),
  });
  if (!response.ok) {
    throw new Error(`Ollama error: ${response.status}`);
  }
  const data = await response.json();
  return data["response"] as string;
}

export default async function aiRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: AIItemData }>(
    "/ai/improve-description",
    async (request, reply) => {
      const data = request.body;
      const prompt =
        `Ты — AI-ассистент на сайте объявлений. Улучши описание товара. Товар в json: ${JSON.stringify(data)}}.` +
        "Напиши новое, более подробное и привлекательное описание, которое поможет быстрее продать товар. Используй русский язык. Ответ должен быть только ТЕКСТОМ ОПИСАНИЯ. Ответ не должен превышать 1000 символов";
      try {
        const description = await callOllama(prompt);
        const response: ImproveDescriptionResponse = { description };
        reply.send(response);
      } catch (err: any) {
        reply.status(500).send({ error: err.message });
      }
    },
  );

  fastify.post<{ Body: AIItemData }>(
    "/ai/suggest-price",
    async (request, reply) => {
      const data = request.body;
      const prompt =
        `Ты — AI-ассистент на сайте объявлений. Улучши описание товара. Товар в json: ${JSON.stringify(data)}}.` +
        "Предложи новую цену в рублях, объясни, почему она будет более конкурентной. Ответ строго в формате: первая строка - ТОЛЬКО ЦЕНА, без пробелов, только цифры; на последующих строках - ОБЪЯСНЕНИЕ в таком формате:\n" +
        "Средняя цена на <название>:\n" +
        " - <примерная цена>₽ — <почему такая цена>.\n" +
        " - <примерная цена>₽ — <почему такая цена>.\n" +
        " - <примерная цена>₽ — <почему такая цена>.";
      try {
        const suggestion = await callOllama(prompt);
        const newLine = suggestion.indexOf("\n");
        const response: SuggestPriceResponse = {
          price: parseInt(suggestion.slice(0, newLine), 10),
          about: suggestion.slice(newLine + 1),
        };
        console.log(response);
        reply.send(response);
      } catch (err: any) {
        reply.status(500).send({ error: err.message });
      }
    },
  );
}
