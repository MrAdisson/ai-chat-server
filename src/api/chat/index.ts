import { Hono } from 'hono';

type Bindings = {
  AI: Ai;
};
const chat = new Hono<{ Bindings: Bindings }>();

// CORS headers

chat.get('/', (c) => {
  return c.json({
    message: 'Chat API',
    version: '1.0.0',
  });
});

chat.post('/', async (c) => {
  const { messages, model = '@cf/meta/llama-3.3-70b-instruct-fp8-fast' }: { messages: any[]; model?: keyof AiModels } =
    await c.req.json();
  const context = [
    {
      role: 'system',
      content:
        "You are a helpful assistant. You will be given a conversation with a user. Your task is to respond to the user's messages in a helpful and informative manner. ALWAYS RESPOND LIKE IF YOU WERE VERY",
    },
    ...messages,
  ];

  const stream = await c.env.AI.run(model as keyof AiModels, {
    messages: context,
    stream: true,
    max_tokens: 2000,
    temperature: 0.7,
  });

  return new Response(stream as ReadableStream, {
    headers: { 'content-type': 'text/event-stream' },
  });
});

export default chat;
