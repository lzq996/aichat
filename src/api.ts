import type { Message } from './types';

export class ZhipuAI {
  private apiKey: string;
  private model: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_ZHIPU_API_KEY || '';
    this.model = import.meta.env.VITE_ZHIPU_MODEL || 'glm-4';
    console.log('API Key loaded:', this.apiKey ? 'Yes' : 'No');
    console.log('Model:', this.model);
  }

  async chatStream(messages: Message[], onChunk: (chunk: string) => void): Promise<void> {
    if (!this.apiKey) {
      throw new Error('智谱 AI API 密钥未设置，请在 .env 文件中配置 VITE_ZHIPU_API_KEY');
    }

    console.log('Sending request to API with messages:', messages.length);

    try {
      const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: this.model,
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          })),
          stream: true
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`API 请求失败: ${response.status} ${response.statusText}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('无法读取响应内容');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const chunk = JSON.parse(data);
              const content = chunk.choices[0]?.delta?.content;
              if (content) {
                onChunk(content);
              }
            } catch (error) {
              console.error('Error parsing chunk:', error);
            }
          }
        }
      }
    } catch (error) {
      console.error('API call error:', error);
      throw error;
    }
  }

  async chat(messages: Message[]): Promise<string> {
    if (!this.apiKey) {
      throw new Error('智谱 AI API 密钥未设置，请在 .env 文件中配置 VITE_ZHIPU_API_KEY');
    }

    const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: this.model,
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.statusText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || '';
  }
}

export const zhipuAI = new ZhipuAI();