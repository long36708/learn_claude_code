const { qwen } = require('./llm_qwen.js');

async function testQwen() {
  console.log('Testing Qwen integration...');
  
  try {
    // 测试简单的对话
    const response = await qwen.chat("你好，我是Claude Code的研究者，请简单介绍一下你自己");
    console.log('Qwen response:', response);
    
    // 测试带参数的对话
    const response2 = await qwen.chat("请用中文简要解释JavaScript中的async/await", {
      temperature: 0.5,
      maxTokens: 500
    });
    console.log('\nQwen response with parameters:', response2);
    
  } catch (error) {
    console.error('Error testing Qwen:', error.message);
  }
}

// 运行测试
testQwen();