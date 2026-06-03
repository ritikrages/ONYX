import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function OpenAIStream({
  messages,
  systemPrompt,
}: {
  messages: { role: "user" | "assistant"; content: string }[];
  systemPrompt: { role: "system"; content: string }[];
}) {
  const stream = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [...systemPrompt, ...messages],
    stream: true,
  });

  return new ReadableStream({
    async start(controller) {
      try {
        const encoder = new TextEncoder();
        for await (const part of stream) {
          const delta = part.choices?.[0]?.delta?.content;
          if (delta) controller.enqueue(encoder.encode(delta));
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        controller.enqueue(new TextEncoder().encode(`\n[error] ${msg}`));
      } finally {
        controller.close();
      }
    },
  });
}

