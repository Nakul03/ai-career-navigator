import { db } from '@/db';
import { careerRecommendations } from '@/db/schema';

async function main() {
    const sampleRecommendations = [
        {
            userId: 1,
            careerPath: 'Software Engineer',
            description: 'Design, develop, and maintain software applications and systems. Work with programming languages like JavaScript, Python, or Java to build scalable solutions. Collaborate with cross-functional teams to deliver high-quality software products.',
            skillGaps: ['System Design', 'Advanced Algorithms', 'Cloud Architecture', 'Microservices'],
            salaryRange: '$90,000-$120,000',
            demandLevel: 'High',
            resources: {
                courses: ['LeetCode Premium', 'System Design Interview Course', 'AWS Certified Developer'],
                books: ['Designing Data-Intensive Applications', 'Clean Code'],
                links: ['https://github.com/donnemartin/system-design-primer', 'https://leetcode.com/explore/']
            },
            createdAt: new Date('2024-01-15').toISOString()
        },
        {
            userId: 1,
            careerPath: 'DevOps Engineer',
            description: 'Bridge the gap between development and operations teams by automating deployment processes. Manage cloud infrastructure, CI/CD pipelines, and monitoring systems. Focus on improving software delivery speed and reliability.',
            skillGaps: ['Kubernetes', 'Infrastructure as Code', 'Monitoring Tools'],
            salaryRange: '$95,000-$130,000',
            demandLevel: 'High',
            resources: {
                courses: ['Kubernetes Certified Administrator', 'AWS Solutions Architect', 'Docker Mastery'],
                books: ['The DevOps Handbook', 'Site Reliability Engineering'],
                links: ['https://kubernetes.io/docs/', 'https://aws.amazon.com/training/']
            },
            createdAt: new Date('2024-01-16').toISOString()
        },
        {
            userId: 2,
            careerPath: 'Data Scientist',
            description: 'Extract insights from complex datasets using statistical analysis and machine learning. Build predictive models to solve business problems and drive data-driven decision making. Communicate findings through visualizations and reports.',
            skillGaps: ['Deep Learning', 'Statistical Modeling', 'Big Data Technologies', 'MLOps'],
            salaryRange: '$100,000-$140,000',
            demandLevel: 'High',
            resources: {
                courses: ['Machine Learning Specialization', 'Deep Learning Specialization', 'Kaggle Learn'],
                books: ['Hands-On Machine Learning', 'The Elements of Statistical Learning'],
                links: ['https://kaggle.com/learn', 'https://tensorflow.org/tutorials']
            },
            createdAt: new Date('2024-01-17').toISOString()
        },
        {
            userId: 2,
            careerPath: 'AI Engineer',
            description: 'Develop and deploy artificial intelligence systems and machine learning models in production. Focus on building scalable AI solutions, optimizing model performance, and integrating AI capabilities into existing systems.',
            skillGaps: ['MLOps', 'Model Deployment', 'Natural Language Processing'],
            salaryRange: '$120,000-$160,000',
            demandLevel: 'High',
            resources: {
                courses: ['MLOps Specialization', 'Natural Language Processing', 'Computer Vision'],
                books: ['Building Machine Learning Powered Applications', 'Natural Language Processing with Python'],
                links: ['https://mlops.org/', 'https://huggingface.co/course']
            },
            createdAt: new Date('2024-01-18').toISOString()
        },
        {
            userId: 3,
            careerPath: 'Product Manager',
            description: 'Define product strategy and roadmap by analyzing market needs and user requirements. Collaborate with engineering, design, and marketing teams to deliver successful products. Manage product lifecycle from conception to launch and beyond.',
            skillGaps: ['Product Analytics', 'User Research', 'Agile Methodologies', 'Strategic Planning'],
            salaryRange: '$85,000-$120,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Product Management Fundamentals', 'Google Analytics', 'Agile and Scrum'],
                books: ['Inspired: How to Create Tech Products', 'Lean Startup'],
                links: ['https://productschool.com/', 'https://mixpanel.com/blog/']
            },
            createdAt: new Date('2024-01-19').toISOString()
        },
        {
            userId: 3,
            careerPath: 'Business Analyst',
            description: 'Analyze business processes and requirements to identify improvement opportunities. Bridge communication between business stakeholders and technical teams. Create documentation, workflows, and recommendations for process optimization.',
            skillGaps: ['Data Analysis', 'Process Modeling', 'SQL'],
            salaryRange: '$60,000-$85,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Business Analysis Fundamentals', 'SQL for Data Analysis', 'Tableau Training'],
                books: ['Business Analysis Techniques', 'The Lean Startup'],
                links: ['https://www.iiba.org/', 'https://www.sqlteaching.com/']
            },
            createdAt: new Date('2024-01-20').toISOString()
        },
        {
            userId: 4,
            careerPath: 'UX Designer',
            description: 'Design intuitive and engaging user experiences for digital products. Conduct user research, create wireframes and prototypes, and test usability. Focus on solving user problems through thoughtful design solutions.',
            skillGaps: ['User Research Methods', 'Interaction Design', 'Design Systems', 'Prototyping'],
            salaryRange: '$70,000-$95,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Google UX Design Certificate', 'Interaction Design Foundation', 'Figma Masterclass'],
                books: ['Dont Make Me Think', 'The Design of Everyday Things'],
                links: ['https://uxdesign.cc/', 'https://www.figma.com/resources/']
            },
            createdAt: new Date('2024-01-21').toISOString()
        },
        {
            userId: 4,
            careerPath: 'Marketing Manager',
            description: 'Develop and execute marketing strategies to promote products and services. Manage digital marketing campaigns, analyze performance metrics, and optimize marketing channels. Lead marketing teams to achieve business growth objectives.',
            skillGaps: ['Digital Marketing', 'Marketing Analytics', 'Content Strategy'],
            salaryRange: '$65,000-$90,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Digital Marketing Specialization', 'Google Ads Certification', 'Content Marketing'],
                books: ['Made to Stick', 'Building a StoryBrand'],
                links: ['https://marketingland.com/', 'https://blog.hubspot.com/marketing']
            },
            createdAt: new Date('2024-01-22').toISOString()
        },
        {
            userId: 5,
            careerPath: 'Software Engineer',
            description: 'Build robust web applications using modern frameworks and technologies. Write clean, maintainable code and participate in code reviews. Work in agile environments to deliver features that meet user needs and business requirements.',
            skillGaps: ['React Advanced Patterns', 'Database Optimization', 'Testing Strategies'],
            salaryRange: '$85,000-$115,000',
            demandLevel: 'High',
            resources: {
                courses: ['Advanced React Patterns', 'Database Performance Tuning', 'Test-Driven Development'],
                books: ['Clean Architecture', 'Refactoring: Improving the Design of Existing Code'],
                links: ['https://reactjs.org/docs/', 'https://jestjs.io/docs/getting-started']
            },
            createdAt: new Date('2024-01-23').toISOString()
        },
        {
            userId: 5,
            careerPath: 'Data Scientist',
            description: 'Apply statistical methods and machine learning to analyze business data and generate actionable insights. Develop predictive models and create data visualizations to communicate findings to stakeholders.',
            skillGaps: ['Advanced Statistics', 'Feature Engineering', 'Data Visualization'],
            salaryRange: '$95,000-$125,000',
            demandLevel: 'High',
            resources: {
                courses: ['Statistics for Data Science', 'Feature Engineering', 'Advanced Data Visualization'],
                books: ['Python for Data Analysis', 'Storytelling with Data'],
                links: ['https://pandas.pydata.org/docs/', 'https://seaborn.pydata.org/tutorial.html']
            },
            createdAt: new Date('2024-01-24').toISOString()
        },
        {
            userId: 6,
            careerPath: 'Product Manager',
            description: 'Lead cross-functional teams to build products that solve customer problems and drive business value. Define product requirements, prioritize features, and manage stakeholder expectations throughout the development process.',
            skillGaps: ['Market Research', 'Product Metrics', 'Competitive Analysis'],
            salaryRange: '$90,000-$125,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Product Strategy', 'Product Metrics and Analytics', 'Customer Development'],
                books: ['Crossing the Chasm', 'The Mom Test'],
                links: ['https://www.productcoalition.com/', 'https://amplitude.com/blog']
            },
            createdAt: new Date('2024-01-25').toISOString()
        },
        {
            userId: 6,
            careerPath: 'DevOps Engineer',
            description: 'Implement and maintain continuous integration and deployment pipelines. Manage cloud infrastructure and ensure system reliability through monitoring and automation. Optimize development workflows for faster delivery.',
            skillGaps: ['Container Orchestration', 'Infrastructure Automation', 'Security Best Practices'],
            salaryRange: '$100,000-$135,000',
            demandLevel: 'High',
            resources: {
                courses: ['Docker and Kubernetes', 'Terraform Certification', 'DevSecOps Fundamentals'],
                books: ['Infrastructure as Code', 'Continuous Delivery'],
                links: ['https://12factor.net/', 'https://terraform.io/docs']
            },
            createdAt: new Date('2024-01-26').toISOString()
        },
        {
            userId: 7,
            careerPath: 'UX Designer',
            description: 'Create user-centered design solutions through research, ideation, and prototyping. Collaborate with product managers and developers to ensure designs are feasible and meet user needs. Conduct usability testing and iterate based on feedback.',
            skillGaps: ['Advanced Prototyping', 'Design Research', 'Accessibility Design'],
            salaryRange: '$75,000-$100,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Advanced Prototyping', 'UX Research Methods', 'Accessibility in Design'],
                books: ['About Face: Interface and Interaction Design', 'Universal Principles of Design'],
                links: ['https://www.nngroup.com/articles/', 'https://a11yproject.com/']
            },
            createdAt: new Date('2024-01-27').toISOString()
        },
        {
            userId: 7,
            careerPath: 'Business Analyst',
            description: 'Gather and analyze business requirements to improve organizational processes and systems. Create detailed documentation and work with stakeholders to implement solutions that drive efficiency and growth.',
            skillGaps: ['Requirements Gathering', 'Process Improvement', 'Stakeholder Management'],
            salaryRange: '$65,000-$90,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Business Process Analysis', 'Requirements Engineering', 'Stakeholder Management'],
                books: ['Business Analysis Body of Knowledge', 'Getting It Right: Business Requirement Analysis Tools'],
                links: ['https://www.modernanalyst.com/', 'https://businessanalystlearnings.com/']
            },
            createdAt: new Date('2024-01-28').toISOString()
        },
        {
            userId: 8,
            careerPath: 'Marketing Manager',
            description: 'Drive brand awareness and customer acquisition through integrated marketing campaigns. Analyze market trends and customer behavior to develop effective marketing strategies across digital and traditional channels.',
            skillGaps: ['Performance Marketing', 'Brand Strategy', 'Customer Segmentation', 'Marketing Automation'],
            salaryRange: '$70,000-$95,000',
            demandLevel: 'Medium',
            resources: {
                courses: ['Performance Marketing', 'Brand Management', 'Marketing Automation', 'Customer Analytics'],
                books: ['Positioning: The Battle for Your Mind', 'The 22 Immutable Laws of Marketing'],
                links: ['https://blog.marketo.com/', 'https://searchengineland.com/']
            },
            createdAt: new Date('2024-01-29').toISOString()
        }
    ];

    await db.insert(careerRecommendations).values(sampleRecommendations);
    
    console.log('✅ Career recommendations seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});