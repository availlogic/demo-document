interface EventContext {
  request: Request;
  env: {
    RATE_LIMIT_KV?: {
      get: (key: string) => Promise<string | null>;
      put: (key: string, value: string, options?: { expirationTtl?: number }) => Promise<void>;
    };
    RATE_LIMIT_MAX?: string;
  };
  next: () => Promise<Response>;
}

export async function onRequest(context: EventContext): Promise<Response> {
  const { request, env, next } = context;
  const url = new URL(request.url);

  // Only rate limit POST requests to /api/extract
  if (url.pathname !== '/api/extract' || request.method !== 'POST') {
    return next();
  }

  // Obtain client IP using CF-Connecting-IP (do NOT use X-Forwarded-For to prevent IP spoofing)
  const clientIp = request.headers.get('CF-Connecting-IP') || '127.0.0.1';

  // If KV is not bound (e.g. local dev without KV), allow request
  if (!env.RATE_LIMIT_KV) {
    return next();
  }

  const kvKey = `rate:${clientIp}`;
  const now = Date.now();
  const WINDOW_MS = 60 * 60 * 1000; // 1-hour sliding window (3600000 ms)
  const maxLimit = parseInt(env.RATE_LIMIT_MAX || '10', 10);

  try {
    const rawVal = await env.RATE_LIMIT_KV.get(kvKey);
    let timestamps: number[] = rawVal ? JSON.parse(rawVal) : [];

    // Core cleanup logic: Filter out timestamps older than the sliding 1-hour window.
    // This per-request filtering is the sole mechanism for purging expired timestamps from the array.
    timestamps = timestamps.filter((ts) => now - ts < WINDOW_MS);

    if (timestamps.length >= maxLimit) {
      // Calculate dynamic Retry-After seconds based on the earliest timestamp in the window
      const retryAfter = Math.ceil((WINDOW_MS - (now - timestamps[0])) / 1000);

      return new Response(
        JSON.stringify({
          error: 'RateLimitExceeded',
          message: `You've reached the demo extraction limit (${maxLimit} reqs/hr). Please try again later.`,
          limit: maxLimit,
          remaining: 0,
          resetInSeconds: retryAfter,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(retryAfter),
            'X-RateLimit-Limit': maxLimit.toString(),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    // Append current timestamp and save updated window to KV
    timestamps.push(now);

    // expirationTtl: 3600 is solely used as a garbage-collection mechanism for inactive keys when an IP stops sending requests;
    // it does NOT manage or clear individual array elements.
    await env.RATE_LIMIT_KV.put(kvKey, JSON.stringify(timestamps), {
      expirationTtl: 3600,
    });
  } catch (err) {
    // Fail-open: If KV encounters an error, log error and allow request to proceed cleanly
    console.error('Rate limiting KV error:', err);
  }

  return next();
}

