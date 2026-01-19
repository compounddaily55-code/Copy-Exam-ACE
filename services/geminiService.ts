
import { GoogleGenAI } from "@google/genai";
import { PerformanceMetric, ExamAttempt } from "../types";

export const getAIPerformanceAnalysis = async (metrics: PerformanceMetric[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const metricsJson = JSON.stringify(metrics, null, 2);
  
  const prompt = `
    Analyze these mock test results for an Indian Competitive Exam aspirant (2026 patterns).
    Data: ${metricsJson}
    
    Provide:
    1. A sharp SWOT analysis.
    2. Specific topics to master first.
    3. Actionable feedback on Time Management vs Accuracy.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Analysis unavailable. Keep practicing!";
  }
};

export const generateStudyPlan = async (history: ExamAttempt[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const historySummary = history.map(h => ({
    exam: h.examName,
    score: `${h.score}/${h.totalQuestions}`,
    date: new Date(h.timestamp).toLocaleDateString()
  }));

  const prompt = `
    Based on the following historical exam performance, generate a Personalized 7-Day Study Plan.
    The goal is to help the student crack their competitive exams (Banking/SSC) in 2026.
    
    History: ${JSON.stringify(historySummary)}
    
    Output Format (Markdown):
    ### Your Weekly Growth Path
    - **Focus Areas**: [List 2-3 specific topics]
    - **Monday - Wednesday**: [Conceptual tasks]
    - **Thursday - Friday**: [Practice Drills]
    - **Weekend**: [Mock Strategy]
    - **AI Prediction**: [Estimated growth percentage if plan followed]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "I couldn't generate a plan right now. Start with the 'Practice Drills' in the dashboard.";
  }
};

export const askAITutor = async (question: string, context?: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `
    You are an elite tutor for Indian Competitive Exams (Banking/SSC/Regulatory). 
    The student is preparing for 2026 exams. Provide expert help for:
    
    Student Query: ${question}
    ${context ? `Context of current exam: ${context}` : ''}
    
    Guidelines:
    - Use shortcuts and Vedic math tricks.
    - Format output using clear markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "The AI tutor is resting. Please try again later.";
  }
};
