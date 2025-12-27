let apiUrl = "";
let apiKey = "";
let modelName = "";

// 保存设置
function saveSettings() {
  apiUrl = document.getElementById('base-url').value;
  apiKey = document.getElementById('api-key').value;
  modelName = document.getElementById('model-name').value;
  document.getElementById('settings').style.display = "none";
  document.getElementById('chat-container').style.display = "block";
  alert("设置已保存，您可以开始聊天了！");
}

// 发送消息
function sendMessage() {
  const userInput = document.getElementById('user-input').value;
  if (!userInput) return;

  // 显示用户消息
  const userMessageElement = document.createElement('div');
  userMessageElement.textContent = `你：${userInput}`;
  document.getElementById('chat-box').appendChild(userMessageElement);

  document.getElementById('user-input').value = '';
  
  // 调用 API 获取回复
  callAPI(userInput);
}

// 调用 OpenAI API
async function callAPI(userMessage) {
  const prompt = generatePrompt(userMessage);
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: modelName,
      prompt: prompt,
      max_tokens: 100,
      temperature: 0.7,
    })
  });

  const data = await response.json();
  const botMessageElement = document.createElement('div');
  botMessageElement.textContent = `机器人：${data.choices[0].text.trim()}`;
  document.getElementById('chat-box').appendChild(botMessageElement);
}

// 生成 Prompt 用于调用 OpenAI API
function generatePrompt(userMessage) {
  return `
  你是一个非常真实的人类聊天伙伴，尽量让你的对话自然流畅，不要表现出是 AI，避免使用机器人的语气。你对每一个问题都会认真回答，尽量模仿人类的语气、态度和思维。
  
  用户说：${userMessage}

  你说：`;
}

// 生成按钮点击事件
function generateResponse() {
  const userMessage = document.getElementById('user-input').value;
  if (userMessage) {
    sendMessage();
  }
}

// 初始化设置界面
document.getElementById('settings').style.display = "block";
document.getElementById('chat-container').style.display = "none";
