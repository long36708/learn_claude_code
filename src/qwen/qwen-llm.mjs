import { createQwen } from 'qwen-ai-provider';
import {fetch, ProxyAgent} from "undici";

const dispatcher = process.env.http_proxy ? new ProxyAgent(process.env.http_proxy) : undefined;
const QWEN_API_BASE = "https://api-inference.modelscope.cn/v1";
const QWEN_API_KEY = process.env.DASHSCOPE_API_KEY || process.env.QWEN_API_KEY;


const qwen =createQwen({
    apiKey: QWEN_API_KEY,
    baseURL: QWEN_API_BASE,
    fetch: async (req, options) => {
        return fetch(req, {
            ...options,
            ...(dispatcher && { dispatcher }),
        });
    },
});


export { qwen}