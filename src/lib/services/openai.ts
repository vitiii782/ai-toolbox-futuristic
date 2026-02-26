import OpenAI from 'openai';

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
    console.warn("VITE_OPENAI_API_KEY is not defined in .env.local. App will not function properly.");
}

export const openai = new OpenAI({
    apiKey: apiKey || 'placeholder-key',
    dangerouslyAllowBrowser: true, // Required to call API directly from frontend
});

export const checkOpenAIAvailability = () => {
    if (!apiKey) {
        throw new Error("OpenAI API Key is missing. Please add VITE_OPENAI_API_KEY to your .env.local file.");
    }
};
