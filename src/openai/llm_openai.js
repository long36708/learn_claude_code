const {createOpenAI} = require("@ai-sdk/openai")
const {fetch, ProxyAgent} = require("undici");

const dispatcher = process.env.http_proxy ? new ProxyAgent(process.env.http_proxy) : undefined;

const openai = createOpenAI({
    baseURL: "https://api-inference.modelscope.cn/v1",
    apiKey: process.env.OPENAI_API_KEY,
    fetch: async (req, options) => {
        return fetch(req, {
            ...options,
            ...(dispatcher && {dispatcher}),
        });
    },
});

module.exports = {
    openai,
};