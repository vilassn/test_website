/**
 * Cloudflare Worker — Updated
 *
 * - Run "npm run dev" to start a development server
 * - Open http://localhost:8787/ to see your worker in action
 * - Run "npm run deploy" to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { method } = request;

    // Log each incoming request with method + path
    console.info({
      message: 'Hello World Worker received a request!',
      method,
      path: url.pathname,
      timestamp: new Date().toISOString(),
    });

    // Return a friendly JSON response
    const body = JSON.stringify(
      {
        message: 'Hello World!',
        method,
        path: url.pathname,
        timestamp: new Date().toISOString(),
      },
      null,
      2
    );

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'X-Powered-By': 'Cloudflare Workers',
      },
    });
  },
};
