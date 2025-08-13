import { createOpenai } from "@ai-sdk/openai"
const { fetch, ProxyAgent } = require("undici");

const dispatcher = process.env.http_proxy ? new ProxyAgent(process.env.http_proxy) : undefined;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  fetch: async (req, options) => {
    return fetch(req, {
      ...options,
      ...(dispatcher && { dispatcher }),
    });
  },
});

module.exports = {
  openai,
};