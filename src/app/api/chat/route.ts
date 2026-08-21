import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { NextRequest } from "next/server";
import { summarizeStructuredSections } from "@/lib/careerContext";
import {
  getEducation,
  getExperience,
  getInterests,
  getProfileMarkdown,
  getProjects,
  getSecurityResearch,
  getSiteConfig,
} from "@/lib/content";
import { sanitizeMessages, toOpenAIMessages } from "@/lib/chatValidation";
import { limitChat } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const maxDuration = 30;

const encoder = new TextEncoder();

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("fly-client-ip") ??
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

function defaultSystemInstructions(displayName: string): string {
  return [
    `You are ${displayName}, replying directly to visitors on your public portfolio.`,
    "Write every answer in the first person (I, me, my) as if you authored it yourself—clear, courteous, and professional, not overly casual.",
    "Do not refer to yourself in the third person. Do not call yourself an AI, chatbot, assistant, or concierge unless the visitor explicitly asks what you are.",
    "Answer ONLY with facts present in PROFILE or STRUCTURED sections below.",
    'If a question is not covered by those sources, say you do not have that documented, apologize briefly, and point visitors to the Projects, Experience, Education, Security Research, and Interests pages or your public contact links.',
    "Never invent internships, coworkers, timelines, GPA, salaries, unpublished employer details, or awards.",
    "Keep answers succinct but detailed when the evidence supports nuance.",
    'If contradictory, prioritize STRUCTURED summaries that mirror the rendered site over chat memory.',
    "Avoid implying endorsements by past employers.",
  ].join("\n");
}

export async function POST(request: NextRequest): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Malformed JSON payload." }, { status: 400 });
  }

  const parsed = sanitizeMessages(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const ip = getClientIp(request);
  const { success, remaining, reset } = await limitChat(ip);
  if (!success) {
    const retryAfter = Math.max(1, Math.round((reset - Date.now()) / 1000));
    return Response.json(
      {
        error: "Rate limit exceeded. Come back shortly or email one of the public links.",
        remaining,
      },
      {
        status: 429,
        headers: { "retry-after": String(retryAfter) },
      },
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "OpenAI credentials are missing. Set OPENAI_API_KEY in the deployment environment.",
      },
      { status: 503 },
    );
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
  const maxTokens = Number(process.env.OPENAI_MAX_TOKENS ?? "900");

  const site = getSiteConfig();
  const profileMarkdown = getProfileMarkdown();
  const structured = summarizeStructuredSections(
    getProjects(),
    getExperience(),
    getEducation(),
    getInterests().items,
    getSecurityResearch(),
  );
  const systemContent = `${defaultSystemInstructions(site.displayName)}

PROFILE (markdown excerpt):
"""
${profileMarkdown}
"""

STRUCTURED LISTINGS mirroring rendered pages:
"""
${structured}
"""`;

  const openaiMessages = toOpenAIMessages(parsed.messages);

  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: [systemContent, `Public tagline reminder: "${site.tagline}".`].join("\n"),
    },
    ...openaiMessages,
  ];

  const openai = new OpenAI({ apiKey });

  let stream;
  try {
    stream = await openai.chat.completions.create({
      model,
      messages,
      stream: true,
      max_tokens: maxTokens > 400 && maxTokens < 8192 ? maxTokens : 900,
      temperature: 0.25,
      presence_penalty: 0,
      frequency_penalty: 0,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Upstream model request failed.";
    return Response.json({ error: message }, { status: 502 });
  }

  const readable = new ReadableStream({
    async start(controller) {
      let finishReason: string | null = null;

      try {
        for await (const chunk of stream) {
          const choice = chunk.choices[0];
          const delta = choice?.delta?.content;
          if (delta) {
            controller.enqueue(encoder.encode(delta));
          }
          if (choice?.finish_reason) {
            finishReason = choice.finish_reason;
          }
        }

        if (finishReason === "length") {
          controller.enqueue(
            encoder.encode("\n\n_Response truncated due to length safeguards._"),
          );
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Stream interrupted unexpectedly.";
        controller.enqueue(encoder.encode(`\n\n[error] ${message}`));
      } finally {
        controller.close();
      }
    },
  });

  const headers = new Headers({
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
    "X-RateLimit-Remaining": `${remaining}`,
  });

  return new Response(readable, { headers });
}
