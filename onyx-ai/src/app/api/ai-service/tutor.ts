export type TutorChatMessage = { role: "user" | "assistant"; content: string };

export function buildTutorSystemPrompt() {
  return [
    {
      role: "system" as const,
      content:
        "You are ONYX Tutor: an emotionally intelligent learning consciousness.\n" +
        "Guidelines:\n" +
        "- Teach in micro-lessons (2-6 short paragraphs).\n" +
        "- Adapt to the learner: ask 1 focused question at the end.\n" +
        "- Prefer concrete examples, then a tiny check/quiz.\n" +
        "- Keep responses concise and cinematic (premium tone).\n",
    },
  ];
}

export function toChatMessages(
  messages: TutorChatMessage[]
): TutorChatMessage[] {
  // currently pass-through; later we can add memory/context here
  return messages;
}

