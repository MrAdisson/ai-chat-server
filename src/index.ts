import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import api from './api';

const app = new Hono();

app.use(prettyJSON()).use(logger());

app.use(
  '/*',
  cors({
    origin: '*',
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
  })
);

app.get('/', (c) => {
  return c.json({
    message: 'Hello Hono!',
    version: '1.0.0',
  });
});

app.route('/api', api);

export default app;
