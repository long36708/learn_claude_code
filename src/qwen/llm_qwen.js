const { fetch, ProxyAgent } = require("undici");

// 由于 @ai-sdk/qwen 可能不存在，我们直接使用 API 调用方式
const dispatcher = process.env.http_proxy ? new ProxyAgent(process.env.http_proxy) : undefined;

// Qwen API 配置
// const QWEN_API_BASE = "https://dashscope.aliyuncs.com/api/v1";
const QWEN_API_BASE = "https://api-inference.modelscope.cn/v1";
const QWEN_API_KEY = process.env.DASHSCOPE_API_KEY || process.env.QWEN_API_KEY;

/**
 * 调用 Qwen 模型的函数
 * @param {Array} messages - 消息历史数组
 * @param {Object} options - 配置选项
 * @returns {Promise<Object>} - 返回 API 响应
 */
async function callQwen(messages, options = {}) {
  if (!QWEN_API_KEY) {
    throw new Error("QWEN_API_KEY is not set. Please set DASHSCOPE_API_KEY or QWEN_API_KEY environment variable.");
  }

  const model = options.model || "Qwen/Qwen3-Coder-480B-A35B-Instruct";
  const requestOptions = {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${QWEN_API_KEY}`,
      "Content-Type": "application/json",
      "X-DashScope-SSE": "enable"
    },
    body: JSON.stringify({
      model: model,
      input: {
        messages: messages
      },
      parameters: {
        temperature: options.temperature || 0.8,
        max_tokens: options.maxTokens || 2048,
        top_p: options.topP || 0.8,
        ...options.parameters
      }
    })
  };

  // 如果设置了代理，则添加代理配置
  if (dispatcher) {
    requestOptions.dispatcher = dispatcher;
  }

  try {
    // const response = await fetch(`${QWEN_API_BASE}/services/aigc/text-generation/generation`, requestOptions);
    const response = await fetch(`${QWEN_API_BASE}/chat/completions`, requestOptions);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Qwen API request failed with status ${response.status}: ${errorText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(`Failed to call Qwen API: ${error.message}`);
  }
}

/**
 * 简单的 Qwen 对话函数
 * @param {string} prompt - 用户提示
 * @param {Object} options - 配置选项
 * @returns {Promise<string>} - 返回模型回复
 */
async function qwenChat(prompt, options = {}) {
  const messages = [
    {
      role: "user",
      content: prompt
    }
  ];
  
  const result = await callQwen(messages, options);
  
  if (result.output && result.output.text) {
    return result.output.text;
  }
  
  throw new Error("Invalid response format from Qwen API");
}

module.exports = {
  qwen: {
    chat: qwenChat,
    call: callQwen
  },
  QWEN_API_KEY,
  QWEN_API_BASE
};