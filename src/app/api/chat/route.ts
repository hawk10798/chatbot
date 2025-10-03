import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { openai } from "@ai-sdk/openai";
import { tools } from '@/ai/tools';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const {
        model,
        messages,
        webSearch
    }: {
        messages: UIMessage[];
        model: string;
        webSearch?: boolean;
    } = await req.json();

    const result = streamText({
        model: model.startsWith('gpt') ? openai(model) : model,
        messages: convertToModelMessages(messages),
        tools,
    });

    return result.toUIMessageStreamResponse();
}