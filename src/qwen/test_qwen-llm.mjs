import { generateText } from 'ai';
import {qwen} from "./qwen-llm.mjs";

const { text } = await generateText({
    model: qwen('Qwen/Qwen3-Coder-480B-A35B-Instruct'),
    prompt: '你好，我是Claude Code的研究者，请简单介绍一下你自己',
});

console.log( text)