import { translateSummary } from './SDC_PROJECT_/backend/services/geminiService.js';
import dotenv from 'dotenv';

dotenv.config();

const testTranslation = async () => {
    const text = "The protagonist begins a journey of self-discovery.";
    
    console.log("Testing translation to Spanish...");
    try {
        const result = await translateSummary(text, 'es');
        console.log("Result:", result);
    } catch (error) {
        console.error("Error:", error.message);
    }
};

testTranslation();
