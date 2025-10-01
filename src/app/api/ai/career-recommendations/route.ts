import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/db";
import { profiles, careerRecommendations, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    // Get user from our users table
    const dbUsers = await db.select().from(users).where(eq(users.email, user.email));
    if (dbUsers.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const dbUser = dbUsers[0];

    // Fetch user profile
    const userProfiles = await db
      .select()
      .from(profiles)
      .where(eq(profiles.userId, dbUser.id));

    if (userProfiles.length === 0) {
      return NextResponse.json(
        { error: "Please complete your profile first" },
        { status: 400 }
      );
    }

    const profile = userProfiles[0];

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      console.log("OpenAI API key not configured, using mock data");
      const mockRecommendations = generateMockRecommendations(profile);
      
      // Save to database
      for (const rec of mockRecommendations) {
        await db.insert(careerRecommendations).values({
          userId: dbUser.id,
          careerPath: rec.careerPath,
          description: rec.description,
          skillGaps: JSON.stringify(rec.skillGaps),
          salaryRange: rec.salaryRange,
          demandLevel: rec.demandLevel,
          resources: JSON.stringify(rec.resources),
          createdAt: new Date().toISOString(),
        });
      }

      return NextResponse.json({
        success: true,
        recommendations: mockRecommendations,
      });
    }

    // Use OpenAI to generate recommendations
    const prompt = `Based on the following user profile, provide 5 personalized career path recommendations:

Education: ${profile.education || "Not specified"}
Skills: ${Array.isArray(profile.skills) ? profile.skills.join(", ") : "Not specified"}
Interests: ${Array.isArray(profile.interests) ? profile.interests.join(", ") : "Not specified"}
Experience: ${profile.experience || "Not specified"}

For each career path, provide:
1. Career Path Name
2. Brief Description (2-3 sentences)
3. Skill Gaps (3-5 skills to develop)
4. Salary Range (in format "$XX,000-$XX,000")
5. Demand Level (High/Medium/Low)
6. 3 recommended courses
7. 2 recommended books
8. 2 learning resource links

Format the response as a JSON array.`;

    console.log("Calling OpenAI API...");
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are a career guidance expert. Provide detailed, personalized career recommendations in JSON format.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenAI API error:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });
      
      // Use mock data as fallback
      console.log("Using mock data as fallback due to OpenAI error");
      const mockRecommendations = generateMockRecommendations(profile);
      
      // Save to database
      for (const rec of mockRecommendations) {
        await db.insert(careerRecommendations).values({
          userId: dbUser.id,
          careerPath: rec.careerPath,
          description: rec.description,
          skillGaps: JSON.stringify(rec.skillGaps),
          salaryRange: rec.salaryRange,
          demandLevel: rec.demandLevel,
          resources: JSON.stringify(rec.resources),
          createdAt: new Date().toISOString(),
        });
      }

      return NextResponse.json({
        success: true,
        recommendations: mockRecommendations,
        note: "Using fallback data due to OpenAI API issues"
      });
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    // Parse AI response
    let recommendations;
    try {
      recommendations = JSON.parse(aiResponse);
    } catch (parseError) {
      console.error("Failed to parse AI response, using mock data:", parseError);
      recommendations = generateMockRecommendations(profile);
    }

    // Save recommendations to database
    for (const rec of recommendations) {
      await db.insert(careerRecommendations).values({
        userId: dbUser.id,
        careerPath: rec.careerPath,
        description: rec.description,
        skillGaps: JSON.stringify(rec.skillGaps),
        salaryRange: rec.salaryRange,
        demandLevel: rec.demandLevel,
        resources: JSON.stringify(rec.resources),
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      recommendations,
    });
  } catch (error) {
    console.error("Career recommendations error:", error);
    return NextResponse.json(
      { error: `Failed to generate recommendations: ${error instanceof Error ? error.message : "Unknown error"}` },
      { status: 500 }
    );
  }
}

function generateMockRecommendations(profile: any) {
  const skills = Array.isArray(profile.skills) ? profile.skills : [];
  const interests = Array.isArray(profile.interests) ? profile.interests : [];

  return [
    {
      careerPath: "Full Stack Developer",
      description:
        "Build end-to-end web applications using modern frameworks and technologies. Work on both frontend user interfaces and backend server logic to create complete digital products.",
      skillGaps: ["System Design", "Docker", "CI/CD", "Testing"],
      salaryRange: "$90,000-$130,000",
      demandLevel: "High",
      resources: {
        courses: ["The Complete Web Developer Bootcamp", "Node.js Masterclass", "React Advanced Patterns"],
        books: ["Clean Code", "You Don't Know JS"],
        links: ["https://fullstackopen.com", "https://javascript.info"],
      },
    },
    {
      careerPath: "Data Analyst",
      description:
        "Transform raw data into actionable insights using statistical analysis and visualization tools. Help organizations make data-driven decisions by identifying trends and patterns.",
      skillGaps: ["SQL", "Python", "Tableau", "Statistics"],
      salaryRange: "$70,000-$100,000",
      demandLevel: "High",
      resources: {
        courses: ["Data Analysis with Python", "SQL for Data Science", "Tableau Fundamentals"],
        books: ["Python for Data Analysis", "Storytelling with Data"],
        links: ["https://kaggle.com/learn", "https://mode.com/sql-tutorial"],
      },
    },
    {
      careerPath: "UX/UI Designer",
      description:
        "Create intuitive and engaging user experiences for digital products. Conduct user research, design wireframes and prototypes, and collaborate with developers to bring designs to life.",
      skillGaps: ["Figma", "User Research", "Prototyping", "Design Systems"],
      salaryRange: "$75,000-$110,000",
      demandLevel: "Medium",
      resources: {
        courses: ["Google UX Design Certificate", "Figma Masterclass", "Design Thinking"],
        books: ["Don't Make Me Think", "The Design of Everyday Things"],
        links: ["https://uxdesign.cc", "https://figma.com/resources"],
      },
    },
    {
      careerPath: "Product Manager",
      description:
        "Define product strategy and roadmap by understanding customer needs and market trends. Work cross-functionally with engineering, design, and business teams to deliver successful products.",
      skillGaps: ["Product Analytics", "Agile", "User Research", "Roadmapping"],
      salaryRange: "$95,000-$140,000",
      demandLevel: "Medium",
      resources: {
        courses: ["Product Management Fundamentals", "Agile Product Management", "Data-Driven Product Management"],
        books: ["Inspired", "The Lean Startup"],
        links: ["https://productschool.com/blog", "https://www.productplan.com/learn"],
      },
    },
    {
      careerPath: "DevOps Engineer",
      description:
        "Automate and optimize software development and deployment processes. Manage cloud infrastructure, implement CI/CD pipelines, and ensure system reliability and performance.",
      skillGaps: ["Kubernetes", "Terraform", "AWS", "Monitoring"],
      salaryRange: "$100,000-$145,000",
      demandLevel: "High",
      resources: {
        courses: ["Kubernetes Administrator", "AWS Solutions Architect", "DevOps Bootcamp"],
        books: ["The DevOps Handbook", "Site Reliability Engineering"],
        links: ["https://kubernetes.io/docs", "https://aws.amazon.com/training"],
      },
    },
  ];
}