import { OpenAIStream } from "./openai-stream";
import { buildTutorSystemPrompt, toChatMessages, type TutorChatMessage } from "./tutor";

export async function streamTutorChat({
  messages,
}: {
  messages: TutorChatMessage[];
}) {
  return OpenAIStream({
    messages: toChatMessages(messages),
    systemPrompt: buildTutorSystemPrompt(),
  });
}


