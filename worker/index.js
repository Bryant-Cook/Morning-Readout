// worker/index.js
// Sends www.morningreadout.com to morningreadout.com, and serves the static
// files for everything else.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.morningreadout.com") {
      url.hostname = "morningreadout.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
