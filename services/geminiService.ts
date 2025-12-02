import { GoogleGenAI, Type } from "@google/genai";
import { UserIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION_BASE = `
You are a world-class startup accelerator partner, combining the wisdom of Y Combinator, the technical depth of a CTO, and the strategic insight of a top-tier VC. 
Your goal is to be brutally honest yet constructive. 
`;

export const analyzeStartupIdea = async (idea: UserIdea): Promise<string> => {
  const prompt = `
    Analyze the following startup idea:
    **Title:** ${idea.title}
    **Industry:** ${idea.industry}
    **Description:** ${idea.description}

    Provide a response in Markdown format covering:
    1. **The Brutal Truth:** What are the biggest flaws?
    2. **The Pivot/Improvement:** How to fix it and make it a unicorn.
    3. **Growth Hacking:** Specific, non-obvious strategies to grow faster than competitors in this specific niche.
    4. **Market Gap:** Why now? What is the secret sauce?
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + " Focus on actionable, high-level strategy.",
        temperature: 0.7,
      }
    });
    return response.text || "No analysis could be generated.";
  } catch (error) {
    console.error("Gemini Idea Analysis Error:", error);
    return "Error analyzing idea. Please try again.";
  }
};

export const getFailedStartups = async (industry: string): Promise<string> => {
  const prompt = `
    List 3 real or realistic example startups in the "${industry}" industry that failed. 
    For each, explain specifically:
    1. Why they drowned (small reasons that became big problems).
    2. How they *could* have boosted their success if they did things differently.
    3. What a new founder can learn from this.
    
    Format as structured Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + " Focus on historical patterns of failure.",
      }
    });
    return response.text || "No data found.";
  } catch (error) {
    console.error("Gemini Graveyard Error:", error);
    return "Error retrieving startup data.";
  }
};

export const findStudentTalent = async (ideaDescription: string): Promise<string> => {
  const prompt = `
    Based on this idea: "${ideaDescription}", suggest 3 types of student profiles (Roles) that would be critical for this startup to hire immediately.
    
    For each role, provide:
    1. The ideal major/background.
    2. A pitch template to send to university groups to attract them.
    3. Specific skills to look for.
    
    Also, list 3 effective platforms or methods to connect with these students specifically (e.g., specific hackathons, university job boards).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + " Act as a refined HR Talent Scout for early stage startups.",
      }
    });
    return response.text || "No talent strategies found.";
  } catch (error) {
    console.error("Gemini Talent Error:", error);
    return "Error generating talent strategy.";
  }
};

export const getInvestorStrategy = async (idea: UserIdea): Promise<string> => {
  const prompt = `
    Create an investor outreach strategy for a startup in ${idea.industry} doing: ${idea.description}.

    Provide:
    1. A "Elevator Pitch" (2 sentences).
    2. A list of 3 types of investors (e.g., "Angel investors focused on EdTech") who would be interested.
    3. A draft cold email to send to an investor that is highly convincing.
    4. List 3 reputable online platforms (like AngelList, Crunchbase, etc.) where they should list their startup immediately.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + " Act as an Investment Banker preparing a client for a roadshow.",
      }
    });
    return response.text || "No investor strategy found.";
  } catch (error) {
    console.error("Gemini Investor Error:", error);
    return "Error generating investor strategy.";
  }
};

export const getSecurityConsultation = async (techStack: string): Promise<string> => {
  const prompt = `
    The user is building a startup with the following tech context or concerns: "${techStack}".
    
    1. Act as a Chief Information Security Officer (CISO). Outline the top 3 critical vulnerabilities often found in early-stage startups of this type.
    2. Provide a list of 3 reputable types of "Ethical Hacker" or "Forensic Security" profiles they need to hire or contract (e.g., "Penetration Tester specializing in API security"). 
    3. For each profile, explain what they will specifically do (e.g., "Breech firewalls", "Fix SQL injection loopholes").
    4. Suggest 3 trusted platforms (e.g., HackerOne, Bugcrowd, Cobalt) where they can find these verified professionals.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_BASE + " You are an expert in Cyber Security and Ethical Hacking.",
      }
    });
    return response.text || "No security advice found.";
  } catch (error) {
    console.error("Gemini Security Error:", error);
    return "Error generating security advice.";
  }
};
