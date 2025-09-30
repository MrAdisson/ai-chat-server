import { Hono } from 'hono';
import chat from './chat';

const api = new Hono();

api.route('/chat', chat);

export default api;
