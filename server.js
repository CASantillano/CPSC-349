import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(cors());
app.use(express.json());

// get api key from .env
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

//force it to give structured reply
const workoutResponseSchema = {
    type: 'object',
    properties:  {
        reply: {
            type: 'string',
            description: 'short and casual summary of what was changed'
        },
        workout: {
            type: 'array',
            description: 'up to 5 excercises matching available equipment and target muscles',
            items: {
                type: 'object',
                properties: {
                    title: {type: 'string'},
                    sets: {type: 'integer'},
                    reps: {type: 'integer'},
                    unit: {type: 'string',
                        description: 'use reps or seconds depending on which is appropriate'
                    }
                },
                required: ['title', 'sets', 'reps', 'unit']
            }
        },
        estimatedMinutes: {
            type: 'integer',
            description: 'estimated total workout time in minutes, including sets and rest'
        },
        recoveryTime: {
            type: 'integer',
            description: 'estimated recovery time in hours before recommended to train these muscles again'
        },
    },
    required: ['reply', 'estimatedMinutes', 'recoveryTime', 'workout']
};

app.post('/api/chat', async (req, res) => {
  try {
    const { message, workout, equipment, muscles } = req.body;

    // pick model and give it context
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: `You are a helpful workout-planning assistant.
                The user's available equipment is: ${equipment.join(', ') || 'not specified'}.
                The user's target muscle groups are: ${muscles.join(', ') || 'not specified'}.
                Their current workout is: ${JSON.stringify(workout)}. User message: ${message}
                Give a concise, helpful response. Do not recommend exercises requiring unavailable equipment.
                This is general fitness guidance, not medical advice. Only include max of 5 excercises in workout.
                Plank, Standing Calf Raise, and Glute Bridge all do not require equipment`,
        config: {
            responseMimeType: 'application/json',
            responseJsonSchema: workoutResponseSchema
        } 
    });

    const data = JSON.parse(response.text);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gemini request failed' });
  }
});

app.listen(3001, () => {
  console.log('Gemini backend running at http://localhost:3001');
});