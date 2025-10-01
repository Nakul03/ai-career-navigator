import { db } from '@/db';
import { chatHistory } from '@/db/schema';

async function main() {
    const sampleChatHistory = [
        // User 1 - Data Science Career Transition
        {
            userId: 1,
            message: "I'm currently working in marketing but want to transition to data science. What skills do I need to develop?",
            role: "user",
            createdAt: new Date('2024-01-15T09:30:00Z').toISOString(),
        },
        {
            userId: 1,
            message: "Great question! For a successful transition to data science, you'll need to develop several key skills: 1) Programming languages like Python and R, 2) Statistics and mathematics fundamentals, 3) Data visualization tools like Tableau or Power BI, 4) Machine learning concepts, and 5) SQL for database management. I'd recommend starting with Python and statistics, then gradually building up your portfolio with real projects.",
            role: "assistant",
            createdAt: new Date('2024-01-15T09:31:00Z').toISOString(),
        },
        {
            userId: 1,
            message: "How long does it typically take to make this transition? I'm willing to study part-time while working.",
            role: "user",
            createdAt: new Date('2024-01-15T09:35:00Z').toISOString(),
        },
        {
            userId: 1,
            message: "With consistent part-time study (10-15 hours per week), most people can transition in 12-18 months. Your marketing background is actually valuable - you understand business problems and communication, which are crucial in data science. Consider focusing on projects that combine your marketing expertise with data analysis to build a compelling portfolio.",
            role: "assistant",
            createdAt: new Date('2024-01-15T09:36:00Z').toISOString(),
        },

        // User 2 - Salary Negotiation
        {
            userId: 2,
            message: "I got a job offer for a software developer position. The salary is $85k but I was hoping for $95k. How should I negotiate?",
            role: "user",
            createdAt: new Date('2024-01-18T14:20:00Z').toISOString(),
        },
        {
            userId: 2,
            message: "Congratulations on the offer! Here's how to approach the negotiation: 1) Research market rates for your role and location using sites like Glassdoor and levels.fyi, 2) Prepare your value proposition - highlight specific skills and achievements, 3) Express enthusiasm for the role first, then present your research professionally, 4) Consider the entire package (benefits, PTO, remote work options), and 5) Be prepared to justify the $10k difference with concrete examples of your value.",
            role: "assistant",
            createdAt: new Date('2024-01-18T14:22:00Z').toISOString(),
        },
        {
            userId: 2,
            message: "What if they say the salary is non-negotiable? Should I accept or decline?",
            role: "user",
            createdAt: new Date('2024-01-18T14:25:00Z').toISOString(),
        },
        {
            userId: 2,
            message: "If salary is truly fixed, explore other negotiable elements: signing bonus, earlier salary review (6 months vs 12), additional PTO, professional development budget, or remote work flexibility. If the total package and growth opportunities align with your goals, it might still be worth accepting. However, if the gap significantly impacts your financial needs, it's okay to politely decline and continue your search.",
            role: "assistant",
            createdAt: new Date('2024-01-18T14:27:00Z').toISOString(),
        },

        // User 3 - UX Design Skills
        {
            userId: 3,
            message: "I want to become a UX designer but have no design background. What's the best way to get started?",
            role: "user",
            createdAt: new Date('2024-01-22T11:15:00Z').toISOString(),
        },
        {
            userId: 3,
            message: "UX design is very accessible to career changers! Start with these steps: 1) Learn design thinking principles through free courses (Google UX Design Certificate, Coursera), 2) Master design tools like Figma (free and industry-standard), 3) Study user research methods and usability principles, 4) Build a portfolio with 2-3 case studies showing your design process, and 5) Practice redesigning existing apps or websites. Focus on problem-solving and user empathy rather than just visual design.",
            role: "assistant",
            createdAt: new Date('2024-01-22T11:17:00Z').toISOString(),
        },

        // User 4 - Career Growth in Current Role
        {
            userId: 4,
            message: "I've been a junior developer for 2 years. How do I get promoted to senior developer?",
            role: "user",
            createdAt: new Date('2024-01-25T16:45:00Z').toISOString(),
        },
        {
            userId: 4,
            message: "To advance to senior developer, focus on: 1) Technical leadership - mentor junior teammates, lead code reviews, architect solutions, 2) Expand your impact beyond just coding - contribute to planning, identify process improvements, 3) Develop domain expertise in your company's tech stack and business, 4) Improve communication skills - explain technical concepts clearly to non-technical stakeholders, and 5) Have a direct conversation with your manager about promotion criteria and timeline. Document your achievements and growing responsibilities.",
            role: "assistant",
            createdAt: new Date('2024-01-25T16:47:00Z').toISOString(),
        },
        {
            userId: 4,
            message: "Should I ask for more responsibilities or wait for them to be assigned to me?",
            role: "user",
            createdAt: new Date('2024-01-25T16:50:00Z').toISOString(),
        },
        {
            userId: 4,
            message: "Definitely ask! Proactively seeking responsibility shows initiative and leadership potential. Approach your manager with specific areas where you'd like to contribute more - like leading a small feature, mentoring a new hire, or improving team processes. This demonstrates you're ready for senior-level impact and helps your manager see you in that role.",
            role: "assistant",
            createdAt: new Date('2024-01-25T16:52:00Z').toISOString(),
        },

        // User 5 - Remote Work Job Search
        {
            userId: 5,
            message: "I'm looking for remote work opportunities in project management. What are the best job boards and strategies?",
            role: "user",
            createdAt: new Date('2024-01-28T10:30:00Z').toISOString(),
        },
        {
            userId: 5,
            message: "For remote PM roles, try these specialized platforms: 1) Remote-specific sites like Remote.co, We Work Remotely, and AngelList, 2) Use LinkedIn with 'remote' filters and location set to 'United States' or globally, 3) Company career pages of remote-first organizations (GitLab, Buffer, Zapier), 4) Highlight your remote work skills in applications - async communication, time management, virtual team leadership, and 5) Network in remote work communities and PM-specific groups on LinkedIn and Slack.",
            role: "assistant",
            createdAt: new Date('2024-01-28T10:33:00Z').toISOString(),
        },

        // User 6 - Career Change at 40
        {
            userId: 6,
            message: "I'm 40 and want to change careers from finance to cybersecurity. Am I too old to start over?",
            role: "user",
            createdAt: new Date('2024-02-01T13:20:00Z').toISOString(),
        },
        {
            userId: 6,
            message: "Absolutely not! 40 is a great age for a career change - you bring valuable experience and maturity. Cybersecurity actually values diverse backgrounds, and your finance experience is highly relevant for roles in financial security, compliance, and risk management. Your advantages: 1) Strong analytical skills from finance, 2) Understanding of business operations and regulations, 3) Professional network and communication skills, and 4) Financial stability to invest in training. Consider starting with Security+ certification and leverage your finance expertise for specialized security roles.",
            role: "assistant",
            createdAt: new Date('2024-02-01T13:23:00Z').toISOString(),
        },

        // User 7 - Networking Advice
        {
            userId: 7,
            message: "I'm an introvert and struggle with networking. How can I build professional relationships without feeling uncomfortable?",
            role: "user",
            createdAt: new Date('2024-02-05T09:10:00Z').toISOString(),
        },
        {
            userId: 7,
            message: "Networking doesn't have to mean working a room! Try these introvert-friendly approaches: 1) Online networking through LinkedIn comments and industry forums, 2) One-on-one coffee chats instead of large events, 3) Attend smaller, skill-focused meetups rather than big conferences, 4) Volunteer for industry organizations where you have a defined role, 5) Join professional associations and participate in their online communities, and 6) Focus on helping others first - sharing resources, making introductions. Quality relationships matter more than quantity.",
            role: "assistant",
            createdAt: new Date('2024-02-05T09:13:00Z').toISOString(),
        },

        // User 8 - Skills Assessment
        {
            userId: 8,
            message: "How do I know if my technical skills are up to date? I've been at the same company for 5 years.",
            role: "user",
            createdAt: new Date('2024-02-08T15:40:00Z').toISOString(),
        },
        {
            userId: 8,
            message: "Great self-awareness question! Here's how to assess and update your skills: 1) Review job postings for your target roles and note commonly requested skills you lack, 2) Take online skill assessments on platforms like HackerRank or Coursera, 3) Attend industry conferences or webinars to see emerging trends, 4) Connect with peers at other companies through LinkedIn or professional groups, 5) Consider consulting or side projects to expose yourself to new technologies, and 6) Ask for honest feedback from colleagues who've switched companies recently. Set aside time monthly for skill development.",
            role: "assistant",
            createdAt: new Date('2024-02-08T15:43:00Z').toISOString(),
        },

        // Additional diverse conversations
        {
            userId: 2,
            message: "I accepted the job offer we discussed earlier. Any tips for succeeding in my first 90 days?",
            role: "user",
            createdAt: new Date('2024-02-10T11:15:00Z').toISOString(),
        },
        {
            userId: 2,
            message: "Congratulations! Here's your 90-day success plan: 1) Week 1-2: Focus on relationships - meet key teammates, understand team dynamics, and learn company culture, 2) Week 3-4: Understand systems and processes before suggesting changes, 3) Month 2: Identify quick wins where you can add immediate value, 4) Month 3: Start contributing to longer-term projects and strategic discussions. Schedule regular check-ins with your manager, ask lots of questions, and document everything you learn. Your fresh perspective is valuable, but balance it with respect for existing processes.",
            role: "assistant",
            createdAt: new Date('2024-02-10T11:18:00Z').toISOString(),
        },

        {
            userId: 3,
            message: "I'm working on my UX portfolio. Should I redesign real apps or create fictional projects?",
            role: "user",
            createdAt: new Date('2024-02-12T14:30:00Z').toISOString(),
        },
        {
            userId: 3,
            message: "Mix both for a strong portfolio! Redesigning existing apps shows critical thinking and problem identification skills, but create original concepts to show creativity and end-to-end process thinking. For redesigns, choose apps with clear UX issues and document your research and reasoning. For original projects, tackle real problems you've experienced - this makes your case studies more authentic. Include 1-2 redesigns and 1-2 original concepts, and always show your complete design process from research to final mockups.",
            role: "assistant",
            createdAt: new Date('2024-02-12T14:33:00Z').toISOString(),
        },

        {
            userId: 1,
            message: "I've been learning Python for 3 months now. What data science projects should I build for my portfolio?",
            role: "user",
            createdAt: new Date('2024-02-15T16:20:00Z').toISOString(),
        },
        {
            userId: 1,
            message: "Excellent progress! Build projects that showcase different skills: 1) Data cleaning and EDA project using messy real-world data (try government datasets), 2) Predictive modeling project (customer churn, sales forecasting), 3) Web scraping and analysis project, and 4) A dashboard or visualization story. Since you're from marketing, consider projects like analyzing social media engagement, A/B testing results, or customer segmentation. Deploy at least one project using Streamlit or GitHub Pages, and always include clear documentation of your process and business insights.",
            role: "assistant",
            createdAt: new Date('2024-02-15T16:23:00Z').toISOString(),
        }
    ];

    await db.insert(chatHistory).values(sampleChatHistory);
    
    console.log('✅ Chat history seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});