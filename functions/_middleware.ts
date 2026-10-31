interface PagesMiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

const previewHostname = "novaverse-creatives.pages.dev";

export const onRequest = async ({ request, next }: PagesMiddlewareContext) => {
  const response = await next();
  const hostname = new URL(request.url).hostname.toLowerCase();
  const isPreviewDeployment =
    hostname === previewHostname || hostname.endsWith(`.${previewHostname}`);

  if (!isPreviewDeployment) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
