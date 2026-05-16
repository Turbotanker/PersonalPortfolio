import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

let ratelimit: Ratelimit | null = null;

if (url && token) {
  ratelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(20, "1 h"),
    analytics: true,
    prefix: "portfolio-chat",
  });
}

export function isRatelimitConfigured(): boolean {
  return Boolean(ratelimit);
}

export async function limitChat(ip: string): Promise<{
  success: boolean;
  reset: number;
  remaining: number;
}> {
  if (!ratelimit) {
    return { success: true, reset: Date.now(), remaining: 999 };
  }
  const result = await ratelimit.limit(ip);
  return {
    success: result.success,
    reset: result.reset,
    remaining: result.remaining,
  };
}
