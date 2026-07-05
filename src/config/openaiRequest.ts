import { OpenAI } from "openai";
import { SYSTEM_PROMPT_HITESH, SYSTEM_PROMPT_PIYUSH } from "../constants"

const MESSAGE_DB: { role: string, content: string }[] = [];

let client : any = null;

async function openAICall(openAIAPIKey: string, personaId: string = "hitesh", userprompt: string = "") {
    if(!openAIAPIKey || !userprompt) {
        return null;
    }

    if(client === null) {
        client = new OpenAI({
            apiKey: openAIAPIKey,
            dangerouslyAllowBrowser: true
        });
    }

    MESSAGE_DB.push({
        role: "system",
        content: personaId === "hitesh" ? SYSTEM_PROMPT_HITESH : SYSTEM_PROMPT_PIYUSH
    });

    MESSAGE_DB.push({
        role:"user",
        content : userprompt
    });

    try {
        while (true) {
            const response = await client.chat.completions.create({
                model: "gpt-4.1-nano",
                response_format: {
                    type: "json_object"
                },
                //@ts-ignore
                messages: MESSAGE_DB,
            });

            const output = response.choices[0].message.content;

            const jsonRes = JSON.parse(output as string);

            MESSAGE_DB.push({
                role: "assistant", content: output as string
            })

            if (jsonRes?.step?.toLowerCase() === "output") {
                return jsonRes;
            }
        }
    }
    catch(err){
        console.log(err);
        MESSAGE_DB.push({
            role: "assistant", content: JSON.stringify({ step: "error", content: err })
        });
    }
}

export default openAICall;