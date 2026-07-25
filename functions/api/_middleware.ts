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

  // Detect IP
  const cfIp = request.headers.get('CF-Connecting-IP');
  const xForwarded = request.headers.get('X-Forwarded-For');
  const clientIp = cfIp || (xForwarded ? xForwarded.split(',')[0].trim() : '127.0.0.1');

  // If KV is not bound (e.g. local dev without KV), allow request
  if (!env.RATE_LIMIT_KV) {
    return next();
  }

  const hourTimestamp = Math.floor(Date.now() / 3600000);
  const kvKey = `ratelimit:${clientIp}:${hourTimestamp}`;

  try {
    const rawVal = await env.RATE_LIMIT_KV.get(kvKey);
    let count = 0;
    if (rawVal) {
      const data = JSON.parse(rawVal);
      count = data.count || 0;
    }

    const maxLimit = parseInt(env.RATE_LIMIT_MAX || '15', 10);

    if (count >= maxLimit) {
      return new Response(
        JSON.stringify({
          error: 'RateLimitExceeded',
          message: `You've reached the demo extraction limit (${maxLimit} reqs/hr). Please try again later.`,
          limit: maxLimit,
          remaining: 0,
          resetInSeconds: 3600,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '3600',
            'X-RateLimit-Limit': maxLimit.toString(),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    // Increment count
    await env.RATE_LIMIT_KV.put(
      kvKey,
      JSON.stringify({
        count: count + 1,
        lastRequest: Date.now(),
      }),
      { expirationTtl: 3600 }
    );
  } catch (err) {
    // If KV fails, log error and allow request to proceed cleanly
    console.error('Rate limiting KV error:', err);
  }

  return next();
}
