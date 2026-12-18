import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

/** The origin the visitor is using, so canonical URLs follow whichever domain serves the site. */
export const getOrigin = createIsomorphicFn()
  .server(() => {
    const request = getRequest();
    const url = new URL(request.url);
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? url.host;
    const proto = request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
    const isLocal = host.startsWith("localhost") || host.startsWith("127.");
    return `${isLocal ? proto : "https"}://${host}`;
  })
  .client(() => window.location.origin);
