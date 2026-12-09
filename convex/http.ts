import { httpActionGeneric, httpRouter } from "convex/server";

// Fourfold is retired: every page goes to Score Four. Convex answers HEAD through GET.
const http = httpRouter();

http.route({
  pathPrefix: "/",
  method: "GET",
  handler: httpActionGeneric(async () =>
    Response.redirect("https://insightful-crow-151.eu-west-1.convex.site/", 301),
  ),
});

export default http;
