import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import middleware from "../src/middleware";

test("AI Brain domain root serves the French AI Brain page", async () => {
  const response = await middleware(
    new NextRequest("https://ai-brain-chi.vercel.app/"),
  );

  assert.equal(
    response.headers.get("x-middleware-rewrite"),
    "https://ai-brain-chi.vercel.app/fr/ai-brain",
  );
});

test("other domains keep their existing homepage route", async () => {
  const response = await middleware(new NextRequest("https://ieee.example/"));

  assert.equal(response.headers.get("x-middleware-next"), "1");
});
