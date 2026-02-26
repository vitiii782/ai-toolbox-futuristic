import OpenAI from 'openai';

// Check for API key in environment or localStorage
const getApiKey = () => {
    return import.meta.env.VITE_OPENAI_API_KEY || localStorage.getItem('openai_api_key');
};

const apiKey = getApiKey();

if (!apiKey && typeof window !== 'undefined') {
    console.warn("OpenAI API Key is missing. Please set VITE_OPENAI_API_KEY or use the settings to set it in the browser.");
}

export const openai = new OpenAI({
    apiKey: apiKey || 'placeholder-key',
    dangerouslyAllowBrowser: true,
});

// Helper to check availability and throw friendly error
export const checkOpenAIAvailability = () => {
    const key = getApiKey();
    if (!key) {
        throw new Error("OpenAI API Key is missing. Please add it in the settings.");
    }
    // Update the instance if the key was set after initial load
    if (openai.apiKey !== key) {
        openai.apiKey = key;
    }
};

export const setBrowserApiKey = (key: string) => {
    localStorage.setItem('openai_api_key', key);
    openai.apiKey = key;
};
