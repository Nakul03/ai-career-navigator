import { db } from '@/db';
import { profiles } from '@/db/schema';

async function main() {
    const sampleProfiles = [
        {
            userId: 1,
            education: "Bachelor's Degree in Computer Science",
            skills: ["JavaScript", "React", "Node.js", "Python", "SQL", "Git", "Problem Solving", "Team Collaboration"],
            interests: ["Web Development", "Machine Learning", "Open Source", "Tech Startups"],
            experience: "2 years as Junior Software Developer",
            resumeUrl: "https://linkedin.com/in/johndoe",
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-01-15').toISOString(),
        },
        {
            userId: 2,
            education: "Master's Degree in Data Science",
            skills: ["Python", "R", "Machine Learning", "SQL", "Tableau", "Statistics", "Data Visualization", "Critical Thinking"],
            interests: ["Artificial Intelligence", "Big Data Analytics", "Research", "Business Intelligence", "Healthcare Technology"],
            experience: "4 years as Data Analyst, 1 year as Senior Data Scientist",
            resumeUrl: "https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9/view",
            createdAt: new Date('2024-01-20').toISOString(),
            updatedAt: new Date('2024-01-20').toISOString(),
        },
        {
            userId: 3,
            education: "PhD in Computer Engineering",
            skills: ["C++", "Java", "System Design", "Algorithms", "Research", "Technical Writing", "Leadership", "Mentoring"],
            interests: ["Systems Architecture", "Performance Optimization", "Academic Research", "Technology Innovation"],
            experience: "8 years in software engineering, 3 years as Tech Lead",
            resumeUrl: "https://mikejohnson.dev",
            createdAt: new Date('2024-02-01').toISOString(),
            updatedAt: new Date('2024-02-01').toISOString(),
        },
        {
            userId: 4,
            education: "Full-Stack Web Development Bootcamp",
            skills: ["HTML", "CSS", "JavaScript", "React", "Express.js", "MongoDB", "Communication", "Quick Learning"],
            interests: ["Frontend Development", "User Experience", "Startup Culture", "Remote Work"],
            experience: "Entry-level, 6 months internship experience",
            resumeUrl: "https://linkedin.com/in/sarahwilson",
            createdAt: new Date('2024-02-05').toISOString(),
            updatedAt: new Date('2024-02-05').toISOString(),
        },
        {
            userId: 5,
            education: "Bachelor's Degree in Marketing, Self-taught Programming",
            skills: ["Digital Marketing", "Python", "Data Analysis", "SEO", "Content Strategy", "Adaptability", "Cross-functional Collaboration"],
            interests: ["Marketing Technology", "Growth Hacking", "E-commerce", "Data-Driven Marketing", "Career Transition"],
            experience: "5 years in marketing, transitioning to tech",
            resumeUrl: "https://drive.google.com/file/d/9h8g7f6e5d4c3b2a1/view",
            createdAt: new Date('2024-02-10').toISOString(),
            updatedAt: new Date('2024-02-10').toISOString(),
        },
        {
            userId: 6,
            education: "Master's Degree in Software Engineering",
            skills: ["Java", "Spring Framework", "Microservices", "Docker", "Kubernetes", "AWS", "Project Management", "Agile Methodologies"],
            interests: ["Cloud Computing", "DevOps", "Enterprise Architecture", "Team Leadership", "Continuous Learning"],
            experience: "6 years as Software Engineer, 2 years as Senior Engineer",
            resumeUrl: "https://alexchen.portfolio.com",
            createdAt: new Date('2024-02-15').toISOString(),
            updatedAt: new Date('2024-02-15').toISOString(),
        },
        {
            userId: 7,
            education: "Bachelor's Degree in Information Systems",
            skills: ["C#", ".NET", "Azure", "SQL Server", "API Development", "Testing", "Documentation", "Client Relations"],
            interests: ["Enterprise Software", "Cloud Migration", "Business Process Automation", "Technical Consulting"],
            experience: "3 years as .NET Developer",
            resumeUrl: "https://linkedin.com/in/emilydavis",
            createdAt: new Date('2024-02-20').toISOString(),
            updatedAt: new Date('2024-02-20').toISOString(),
        },
        {
            userId: 8,
            education: "Self-taught Developer with Online Certifications",
            skills: ["JavaScript", "Vue.js", "PHP", "MySQL", "WordPress", "Freelancing", "Time Management", "Self-motivation"],
            interests: ["Freelance Development", "Small Business Solutions", "E-commerce", "Remote Work", "Entrepreneurship"],
            experience: "2 years freelance web development",
            resumeUrl: "https://drive.google.com/file/d/5f4e3d2c1b0a9h8g7/view",
            createdAt: new Date('2024-02-25').toISOString(),
            updatedAt: new Date('2024-02-25').toISOString(),
        }
    ];

    await db.insert(profiles).values(sampleProfiles);
    
    console.log('✅ Profiles seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});