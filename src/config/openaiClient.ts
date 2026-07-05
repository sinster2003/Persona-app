import { OpenAI } from "openai";

const client = new OpenAI({
    apiKey: import.meta.env.OPEN_AI_API_KEY
});

export default client;