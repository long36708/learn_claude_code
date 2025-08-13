const { generateText } = require("ai");
const { openai } = require('./llm_openai.js');

async function testOpenAI() {
    console.log('Testing OpenAI integration with ai package...');

    try {
        // 使用generateText函数生成文本
        console.log('\n--- Using generateText with openai model ---');

        const { text } = await generateText({
            model: openai("Qwen/Qwen3-Coder-480B-A35B-Instruct"),
            messages: [
                {
                    role: "system",
                    content: 'You are a helpful assistant.',
                },
                {
                    role: "user",
                    content: '你好，我是Claude Code的研究者，请简单介绍一下你自己',
                }]
        })

        console.log('OpenAI response:', text)
    } catch (error) {
        console.error('Error testing OpenAI:', error.message);
    }
}

// 运行测试
testOpenAI();
