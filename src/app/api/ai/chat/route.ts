import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const body = await request.json();
    const { message, history } = body;

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      console.log("OpenAI API key not configured, using mock responses");
      const mockResponse = generateMockChatResponse(message);
      return NextResponse.json({ response: mockResponse });
    }

    // Build conversation history for context
    const messages = [
      {
        role: "system",
        content: `You are a professional career guidance counselor and mentor. You help people with:
- Career path recommendations and transitions
- Skill development and learning strategies
- Job search advice and interview preparation
- Resume and LinkedIn profile optimization
- Salary negotiation and career advancement
- Work-life balance and professional growth

Be supportive, encouraging, and provide actionable advice. Keep responses concise but informative (2-3 paragraphs max). Use a friendly but professional tone.`,
      },
    ];

    // Add conversation history if available
    if (Array.isArray(history) && history.length > 0) {
      history.forEach((msg: any) => {
        messages.push({
          role: msg.role === "user" ? "user" : "assistant",
          content: msg.message,
        });
      });
    }

    // Add current message
    messages.push({
      role: "user",
      content: message,
    });

    console.log("Calling OpenAI API for chat...");
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        temperature: 0.8,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenAI API error:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });
      
      // Fallback to mock response on error
      const mockResponse = generateMockChatResponse(message);
      return NextResponse.json({ 
        response: mockResponse,
        note: `Using fallback response. OpenAI API error: ${errorData.error?.message || response.statusText}`
      });
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return NextResponse.json({ response: aiResponse });
  } catch (error) {
    console.error("Chat error:", error);
    
    // Try to provide a mock response even on error
    try {
      const body = await request.json();
      const mockResponse = generateMockChatResponse(body.message || "");
      return NextResponse.json({ 
        response: mockResponse,
        note: "Using fallback response due to error"
      });
    } catch {
      return NextResponse.json(
        { error: `Failed to process chat message: ${error instanceof Error ? error.message : "Unknown error"}` },
        { status: 500 }
      );
    }
  }
}

function generateMockChatResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes("career") && (lowerMessage.includes("change") || lowerMessage.includes("switch") || lowerMessage.includes("transition"))) {
    return `Career transitions can be challenging but very rewarding! Here's my advice:

First, identify transferable skills from your current role that apply to your target career. Even if the industries are different, skills like communication, problem-solving, and leadership are valuable everywhere.

Start building expertise in your target field through online courses, certifications, or side projects. Network with people in that industry through LinkedIn, meetups, or professional associations. Consider taking on freelance projects or volunteering to gain practical experience. Finally, be patient with yourself - career transitions typically take 6-18 months of focused effort.

What specific career field are you interested in transitioning to? I can provide more targeted advice!`;
  }

  if (lowerMessage.includes("skill") && (lowerMessage.includes("learn") || lowerMessage.includes("develop") || lowerMessage.includes("improve"))) {
    return `Skill development is crucial for career growth! Here's a strategic approach:

Prioritize skills based on: 1) What's in demand in your target role, 2) What you enjoy learning, and 3) What fills gaps in your current expertise. Use the 70-20-10 rule: 70% hands-on practice through projects, 20% learning from others (mentors, colleagues), and 10% formal education (courses, books).

For technical skills, platforms like Coursera, Udemy, or freeCodeCamp are excellent. For soft skills, practice in real situations and seek feedback. Set a realistic pace - mastering a new skill typically takes 3-6 months of consistent practice (30 minutes to 1 hour daily).

What specific skills are you looking to develop? I can recommend specific resources!`;
  }

  if (lowerMessage.includes("salary") || lowerMessage.includes("negotiate") || lowerMessage.includes("pay")) {
    return `Salary negotiations are a critical career skill! Here's how to approach them:

Do your research first - use sites like Glassdoor, levels.fyi, and Payscale to understand market rates for your role and location. Know your value by documenting your achievements, skills, and the impact you've made.

When negotiating, always let them give the first number if possible. If asked about expectations, provide a range based on your research with your target salary at the lower end. Remember to consider the entire package: base salary, bonuses, equity, benefits, vacation time, remote work options, and professional development budget.

Practice your pitch with a friend and stay confident but flexible. Most importantly, be prepared to walk away if the offer doesn't meet your needs. What stage are you at in the negotiation process?`;
  }

  if (lowerMessage.includes("interview") || lowerMessage.includes("prepare")) {
    return `Interview preparation is key to success! Here's a comprehensive approach:

Research the company thoroughly - understand their products, culture, recent news, and challenges. Practice common interview questions, especially behavioral ones using the STAR method (Situation, Task, Action, Result). Prepare 3-5 specific examples that demonstrate your skills and achievements.

For technical interviews, practice coding problems or case studies relevant to the role. Prepare thoughtful questions to ask the interviewer about the role, team, and company culture. This shows genuine interest and helps you evaluate if it's the right fit.

On interview day: dress appropriately, arrive early (or test your tech for virtual interviews), bring copies of your resume, and remember to follow up with a thank-you email within 24 hours. What type of role are you interviewing for?`;
  }

  if (lowerMessage.includes("resume") || lowerMessage.includes("cv")) {
    return `A strong resume is your marketing document! Here are key principles:

Keep it concise (1-2 pages max) and use a clean, ATS-friendly format. Start each bullet point with strong action verbs and quantify your achievements whenever possible (e.g., "Increased sales by 25%" rather than "Responsible for sales").

Tailor your resume for each application - highlight skills and experiences most relevant to the job description. Include a brief summary at the top showcasing your unique value proposition. Focus on impact and results, not just responsibilities.

Common mistakes to avoid: typos, generic content, outdated information, and irrelevant details. Have 2-3 trusted people review it before sending. Also, optimize your LinkedIn profile to match your resume - many recruiters search there first. Would you like specific feedback on any section of your resume?`;
  }

  // Default response
  return `That's a great question! As your career mentor, I'm here to help you navigate your professional journey.

I can assist you with career transitions, skill development, job search strategies, interview preparation, salary negotiations, resume optimization, and much more. Every career path is unique, and I'm here to provide personalized guidance based on your specific situation and goals.

Could you tell me more about your current situation and what specific career challenges you're facing? The more context you provide, the better I can tailor my advice to help you succeed!`;
}