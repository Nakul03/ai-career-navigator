import { db } from '@/db';
import { learningPaths } from '@/db/schema';

async function main() {
    const sampleLearningPaths = [
        {
            userId: 1,
            careerPath: 'Frontend Developer',
            steps: [
                {
                    title: 'Master HTML & CSS Fundamentals',
                    description: 'Build a solid foundation in web markup and styling',
                    duration: '4 weeks',
                    resources: {
                        books: ['HTML and CSS: Design and Build Websites by Jon Duckett'],
                        courses: ['freeCodeCamp HTML/CSS Course', 'MDN Web Docs CSS Tutorial'],
                        practiceProjects: ['Personal Portfolio Website', 'Responsive Landing Page', 'CSS Grid Gallery']
                    }
                },
                {
                    title: 'JavaScript Programming Essentials',
                    description: 'Learn modern JavaScript including ES6+ features',
                    duration: '6 weeks',
                    resources: {
                        books: ['JavaScript: The Definitive Guide by David Flanagan'],
                        courses: ['JavaScript30 by Wes Bos', 'Eloquent JavaScript Online'],
                        practiceProjects: ['Interactive Todo App', 'Weather Dashboard', 'Calculator App']
                    }
                },
                {
                    title: 'React.js Development',
                    description: 'Build modern user interfaces with React',
                    duration: '8 weeks',
                    resources: {
                        books: ['Learning React by Alex Banks'],
                        courses: ['React - The Complete Guide (Udemy)', 'React Official Tutorial'],
                        practiceProjects: ['E-commerce Product Catalog', 'Social Media Dashboard', 'Blog Platform']
                    }
                },
                {
                    title: 'Version Control with Git',
                    description: 'Master Git workflows and collaboration',
                    duration: '2 weeks',
                    resources: {
                        books: ['Pro Git by Scott Chacon'],
                        courses: ['Git & GitHub Crash Course', 'Atlassian Git Tutorials'],
                        practiceProjects: ['Open Source Contribution', 'Collaborative Team Project']
                    }
                },
                {
                    title: 'Build Tools and Deployment',
                    description: 'Learn modern build processes and deployment strategies',
                    duration: '3 weeks',
                    resources: {
                        books: ['Webpack: The Definitive Guide'],
                        courses: ['Webpack Academy', 'Netlify Deployment Guide'],
                        practiceProjects: ['Automated Build Pipeline', 'CI/CD Setup', 'Performance Optimization']
                    }
                },
                {
                    title: 'Testing and Quality Assurance',
                    description: 'Implement testing strategies for reliable code',
                    duration: '4 weeks',
                    resources: {
                        books: ['JavaScript Testing with Jest'],
                        courses: ['Testing JavaScript Applications', 'Cypress End-to-End Testing'],
                        practiceProjects: ['Unit Test Suite', 'Integration Testing', 'Automated E2E Tests']
                    }
                }
            ],
            createdAt: new Date('2024-01-15').toISOString()
        },
        {
            userId: 2,
            careerPath: 'Backend Developer',
            steps: [
                {
                    title: 'Programming Language Mastery',
                    description: 'Choose and master a backend language (Python, Java, or Node.js)',
                    duration: '8 weeks',
                    resources: {
                        books: ['Clean Code by Robert Martin', 'Python Crash Course by Eric Matthes'],
                        courses: ['Python for Everybody Specialization', 'Node.js Complete Guide'],
                        practiceProjects: ['REST API Server', 'CLI Tool', 'Data Processing Script']
                    }
                },
                {
                    title: 'Database Design and Management',
                    description: 'Learn SQL and database architecture',
                    duration: '6 weeks',
                    resources: {
                        books: ['Learning SQL by Alan Beaulieu', 'Database Design for Mere Mortals'],
                        courses: ['SQL Masterclass', 'PostgreSQL Administration'],
                        practiceProjects: ['E-commerce Database Schema', 'User Management System', 'Analytics Dashboard Backend']
                    }
                },
                {
                    title: 'API Development and Design',
                    description: 'Build robust RESTful and GraphQL APIs',
                    duration: '5 weeks',
                    resources: {
                        books: ['RESTful Web APIs by Leonard Richardson'],
                        courses: ['API Design Best Practices', 'GraphQL Fundamentals'],
                        practiceProjects: ['Blog API with Authentication', 'Real-time Chat API', 'Microservices Architecture']
                    }
                },
                {
                    title: 'Authentication and Security',
                    description: 'Implement secure authentication and authorization',
                    duration: '4 weeks',
                    resources: {
                        books: ['Web Application Security by Andrew Hoffman'],
                        courses: ['OAuth 2.0 and JWT Deep Dive', 'OWASP Security Principles'],
                        practiceProjects: ['JWT Authentication System', 'Role-based Access Control', 'OAuth Integration']
                    }
                },
                {
                    title: 'Cloud Services and Deployment',
                    description: 'Deploy applications using cloud platforms',
                    duration: '4 weeks',
                    resources: {
                        books: ['Amazon Web Services in Action'],
                        courses: ['AWS Certified Developer', 'Docker and Kubernetes Tutorial'],
                        practiceProjects: ['AWS Lambda Functions', 'Containerized Application', 'Load Balanced API']
                    }
                }
            ],
            createdAt: new Date('2024-01-18').toISOString()
        },
        {
            userId: 3,
            careerPath: 'Full Stack Developer',
            steps: [
                {
                    title: 'Frontend Foundation',
                    description: 'Master HTML, CSS, and JavaScript fundamentals',
                    duration: '6 weeks',
                    resources: {
                        books: ['HTML and CSS by Jon Duckett', 'JavaScript: The Good Parts'],
                        courses: ['freeCodeCamp Full Stack', 'The Odin Project'],
                        practiceProjects: ['Responsive Portfolio', 'Interactive Web App', 'CSS Animation Showcase']
                    }
                },
                {
                    title: 'Modern Frontend Framework',
                    description: 'Learn React, Vue, or Angular for dynamic UIs',
                    duration: '8 weeks',
                    resources: {
                        books: ['Learning React by Alex Banks', 'Vue.js in Action'],
                        courses: ['React Complete Guide', 'Vue Mastery Course'],
                        practiceProjects: ['Task Management App', 'E-commerce Frontend', 'Real-time Dashboard']
                    }
                },
                {
                    title: 'Backend Development Skills',
                    description: 'Build server-side applications and APIs',
                    duration: '8 weeks',
                    resources: {
                        books: ['Node.js Design Patterns', 'Express.js Guide'],
                        courses: ['Node.js Masterclass', 'Python Django Tutorial'],
                        practiceProjects: ['RESTful API', 'Authentication System', 'Database Integration']
                    }
                },
                {
                    title: 'Database Management',
                    description: 'Work with both SQL and NoSQL databases',
                    duration: '5 weeks',
                    resources: {
                        books: ['MongoDB: The Definitive Guide', 'PostgreSQL Up and Running'],
                        courses: ['Database Design Course', 'MongoDB University'],
                        practiceProjects: ['User Data Management', 'Content Management System', 'Analytics Database']
                    }
                },
                {
                    title: 'DevOps and Deployment',
                    description: 'Learn deployment, monitoring, and scaling',
                    duration: '4 weeks',
                    resources: {
                        books: ['The DevOps Handbook', 'Site Reliability Engineering'],
                        courses: ['Docker and Kubernetes', 'AWS Deployment'],
                        practiceProjects: ['Dockerized Full Stack App', 'CI/CD Pipeline', 'Production Monitoring Setup']
                    }
                },
                {
                    title: 'Testing and Quality Assurance',
                    description: 'Implement comprehensive testing strategies',
                    duration: '3 weeks',
                    resources: {
                        books: ['Test-Driven Development by Kent Beck'],
                        courses: ['Jest and Testing Library', 'Cypress E2E Testing'],
                        practiceProjects: ['Full Stack Test Suite', 'Integration Testing', 'Performance Testing']
                    }
                }
            ],
            createdAt: new Date('2024-01-20').toISOString()
        },
        {
            userId: 1,
            careerPath: 'Data Scientist',
            steps: [
                {
                    title: 'Python Programming for Data Science',
                    description: 'Master Python with focus on data manipulation and analysis',
                    duration: '6 weeks',
                    resources: {
                        books: ['Python for Data Analysis by Wes McKinney', 'Automate the Boring Stuff with Python'],
                        courses: ['Python Data Science Handbook', 'Kaggle Learn Python'],
                        practiceProjects: ['Data Cleaning Pipeline', 'Web Scraping Tool', 'Automated Report Generator']
                    }
                },
                {
                    title: 'Statistics and Mathematics Foundation',
                    description: 'Build strong statistical and mathematical background',
                    duration: '8 weeks',
                    resources: {
                        books: ['Think Stats by Allen Downey', 'The Elements of Statistical Learning'],
                        courses: ['Khan Academy Statistics', 'MIT Introduction to Probability'],
                        practiceProjects: ['Statistical Analysis Report', 'A/B Testing Framework', 'Probability Simulation']
                    }
                },
                {
                    title: 'Data Manipulation and Visualization',
                    description: 'Master pandas, numpy, matplotlib, and seaborn',
                    duration: '5 weeks',
                    resources: {
                        books: ['Python Data Science Handbook by Jake VanderPlas'],
                        courses: ['Pandas Workshop', 'Data Visualization with Python'],
                        practiceProjects: ['Sales Dashboard', 'Customer Segmentation Analysis', 'Time Series Visualization']
                    }
                },
                {
                    title: 'Machine Learning Fundamentals',
                    description: 'Learn supervised and unsupervised learning algorithms',
                    duration: '10 weeks',
                    resources: {
                        books: ['Hands-On Machine Learning by Aurélien Géron', 'Pattern Recognition and Machine Learning'],
                        courses: ['Andrew Ng Machine Learning Course', 'scikit-learn Tutorial'],
                        practiceProjects: ['Predictive Model for House Prices', 'Customer Churn Prediction', 'Recommendation System']
                    }
                },
                {
                    title: 'Deep Learning and Neural Networks',
                    description: 'Explore deep learning with TensorFlow and PyTorch',
                    duration: '8 weeks',
                    resources: {
                        books: ['Deep Learning by Ian Goodfellow', 'Hands-On Machine Learning Part II'],
                        courses: ['Deep Learning Specialization', 'PyTorch Tutorials'],
                        practiceProjects: ['Image Classification Model', 'Natural Language Processing', 'Time Series Forecasting']
                    }
                },
                {
                    title: 'Big Data and Cloud Platforms',
                    description: 'Work with large datasets using cloud services',
                    duration: '6 weeks',
                    resources: {
                        books: ['Learning Spark by Jules Damji', 'Data Engineering with Python'],
                        courses: ['Google Cloud ML Engineer', 'AWS Machine Learning'],
                        practiceProjects: ['Distributed Data Processing', 'ML Model Deployment', 'Real-time Analytics Pipeline']
                    }
                }
            ],
            createdAt: new Date('2024-01-22').toISOString()
        },
        {
            userId: 4,
            careerPath: 'UX/UI Designer',
            steps: [
                {
                    title: 'Design Thinking and User Research',
                    description: 'Understand user-centered design principles and research methods',
                    duration: '4 weeks',
                    resources: {
                        books: ['The Design of Everyday Things by Don Norman', 'About Face by Alan Cooper'],
                        courses: ['Design Thinking Process', 'User Research Methods'],
                        practiceProjects: ['User Interview Study', 'Persona Development', 'Journey Mapping Exercise']
                    }
                },
                {
                    title: 'Visual Design Fundamentals',
                    description: 'Master color theory, typography, and layout principles',
                    duration: '5 weeks',
                    resources: {
                        books: ['The Elements of Typographic Style', 'Interaction of Color by Josef Albers'],
                        courses: ['Graphic Design Fundamentals', 'Typography Masterclass'],
                        practiceProjects: ['Brand Identity Design', 'Poster Series', 'Typography Study']
                    }
                },
                {
                    title: 'Wireframing and Prototyping',
                    description: 'Create low and high-fidelity prototypes',
                    duration: '6 weeks',
                    resources: {
                        books: ['Sketching User Experiences by Bill Buxton'],
                        courses: ['Figma Masterclass', 'Adobe XD Complete Guide'],
                        practiceProjects: ['Mobile App Wireframes', 'Interactive Prototype', 'Design System Creation']
                    }
                },
                {
                    title: 'User Interface Design',
                    description: 'Design compelling and functional user interfaces',
                    duration: '7 weeks',
                    resources: {
                        books: ['Atomic Design by Brad Frost', 'Laws of UX by Jon Yablonski'],
                        courses: ['UI Design Patterns', 'Material Design Guidelines'],
                        practiceProjects: ['E-commerce App Design', 'Dashboard Interface', 'Mobile-First Website']
                    }
                },
                {
                    title: 'Usability Testing and Iteration',
                    description: 'Test designs with users and iterate based on feedback',
                    duration: '4 weeks',
                    resources: {
                        books: ['Rocket Surgery Made Easy by Steve Krug'],
                        courses: ['Usability Testing Fundamentals', 'Analytics for Designers'],
                        practiceProjects: ['Usability Test Plan', 'A/B Test Design', 'Design Iteration Study']
                    }
                },
                {
                    title: 'Design Systems and Collaboration',
                    description: 'Build scalable design systems and work with development teams',
                    duration: '3 weeks',
                    resources: {
                        books: ['Design Systems by Alla Kholmatova'],
                        courses: ['Advanced Figma Techniques', 'Designer-Developer Handoff'],
                        practiceProjects: ['Component Library', 'Style Guide Documentation', 'Cross-team Collaboration Project']
                    }
                }
            ],
            createdAt: new Date('2024-01-25').toISOString()
        },
        {
            userId: 5,
            careerPath: 'Product Manager',
            steps: [
                {
                    title: 'Product Strategy and Vision',
                    description: 'Develop skills in product strategy, vision, and roadmapping',
                    duration: '5 weeks',
                    resources: {
                        books: ['Inspired by Marty Cagan', 'Good Strategy Bad Strategy by Richard Rumelt'],
                        courses: ['Product Management Fundamentals', 'Strategic Thinking for Leaders'],
                        practiceProjects: ['Product Vision Document', 'Competitive Analysis', 'Market Research Study']
                    }
                },
                {
                    title: 'User Research and Customer Development',
                    description: 'Learn to understand customer needs and validate assumptions',
                    duration: '4 weeks',
                    resources: {
                        books: ['The Mom Test by Rob Fitzpatrick', 'Talking to Humans by Giff Constable'],
                        courses: ['Customer Development Process', 'User Interview Techniques'],
                        practiceProjects: ['Customer Interview Series', 'Problem Validation Study', 'Customer Journey Analysis']
                    }
                },
                {
                    title: 'Data Analysis and Metrics',
                    description: 'Master product analytics and data-driven decision making',
                    duration: '6 weeks',
                    resources: {
                        books: ['Lean Analytics by Alistair Croll', 'Data-Driven by DJ Patil'],
                        courses: ['Google Analytics for Product Managers', 'SQL for Product Management'],
                        practiceProjects: ['KPI Dashboard Creation', 'A/B Testing Analysis', 'Cohort Analysis Report']
                    }
                },
                {
                    title: 'Product Development Process',
                    description: 'Understand agile methodology and product development lifecycle',
                    duration: '4 weeks',
                    resources: {
                        books: ['Scrum: The Art of Doing Twice the Work in Half the Time'],
                        courses: ['Agile Product Management', 'Lean Startup Methodology'],
                        practiceProjects: ['Sprint Planning Exercise', 'Product Backlog Management', 'Release Planning']
                    }
                },
                {
                    title: 'Stakeholder Management and Communication',
                    description: 'Develop skills in cross-functional collaboration and communication',
                    duration: '3 weeks',
                    resources: {
                        books: ['Crucial Conversations by Kerry Patterson', 'The Product Manager\'s Handbook'],
                        courses: ['Executive Communication', 'Influence and Persuasion'],
                        practiceProjects: ['Stakeholder Alignment Plan', 'Executive Presentation', 'Cross-team Initiative']
                    }
                }
            ],
            createdAt: new Date('2024-01-28').toISOString()
        },
        {
            userId: 6,
            careerPath: 'DevOps Engineer',
            steps: [
                {
                    title: 'Linux System Administration',
                    description: 'Master Linux command line and system administration',
                    duration: '6 weeks',
                    resources: {
                        books: ['The Linux Command Line by William Shotts', 'Linux Administration Handbook'],
                        courses: ['Linux Academy System Admin', 'Red Hat Enterprise Linux'],
                        practiceProjects: ['Server Setup and Configuration', 'Shell Scripting Automation', 'System Monitoring Setup']
                    }
                },
                {
                    title: 'Version Control and Collaboration',
                    description: 'Advanced Git workflows and collaboration strategies',
                    duration: '3 weeks',
                    resources: {
                        books: ['Pro Git by Scott Chacon', 'Git Workflows and Best Practices'],
                        courses: ['Advanced Git Techniques', 'GitLab CI/CD Pipeline'],
                        practiceProjects: ['Branching Strategy Implementation', 'Code Review Process', 'Git Hooks Automation']
                    }
                },
                {
                    title: 'Containerization and Orchestration',
                    description: 'Master Docker and Kubernetes for container management',
                    duration: '8 weeks',
                    resources: {
                        books: ['Docker Deep Dive by Nigel Poulton', 'Kubernetes in Action'],
                        courses: ['Docker Mastery', 'Certified Kubernetes Administrator'],
                        practiceProjects: ['Multi-container Application', 'Kubernetes Cluster Setup', 'Helm Chart Creation']
                    }
                },
                {
                    title: 'CI/CD Pipeline Development',
                    description: 'Build automated deployment and testing pipelines',
                    duration: '5 weeks',
                    resources: {
                        books: ['Continuous Delivery by Jez Humble', 'The DevOps Handbook'],
                        courses: ['Jenkins Pipeline Masterclass', 'GitHub Actions Workshop'],
                        practiceProjects: ['Automated Testing Pipeline', 'Blue-Green Deployment', 'Multi-environment CD Pipeline']
                    }
                },
                {
                    title: 'Cloud Infrastructure Management',
                    description: 'Deploy and manage infrastructure on cloud platforms',
                    duration: '7 weeks',
                    resources: {
                        books: ['Amazon Web Services in Action', 'Terraform: Infrastructure as Code'],
                        courses: ['AWS Solutions Architect', 'Terraform Associate Certification'],
                        practiceProjects: ['Infrastructure as Code Setup', 'Auto-scaling Architecture', 'Multi-region Deployment']
                    }
                },
                {
                    title: 'Monitoring and Observability',
                    description: 'Implement comprehensive monitoring and logging solutions',
                    duration: '4 weeks',
                    resources: {
                        books: ['Site Reliability Engineering by Google', 'Observability Engineering'],
                        courses: ['Prometheus and Grafana Course', 'ELK Stack Tutorial'],
                        practiceProjects: ['Application Monitoring Setup', 'Log Aggregation System', 'Alert Management Framework']
                    }
                }
            ],
            createdAt: new Date('2024-02-01').toISOString()
        },
        {
            userId: 7,
            careerPath: 'Mobile Developer',
            steps: [
                {
                    title: 'Mobile Development Fundamentals',
                    description: 'Choose platform and learn mobile-specific concepts',
                    duration: '4 weeks',
                    resources: {
                        books: ['iOS Programming by Big Nerd Ranch', 'Android Development with Kotlin'],
                        courses: ['iOS App Development with Swift', 'Android Developer Fundamentals'],
                        practiceProjects: ['Hello World App', 'Calculator App', 'Basic Navigation App']
                    }
                },
                {
                    title: 'Native Platform Development',
                    description: 'Master Swift/iOS or Kotlin/Android development',
                    duration: '10 weeks',
                    resources: {
                        books: ['Swift Programming by Big Nerd Ranch', 'Kotlin in Action'],
                        courses: ['Complete iOS Developer Course', 'Android Kotlin Developer Course'],
                        practiceProjects: ['Weather App', 'Social Media Clone', 'E-commerce App']
                    }
                },
                {
                    title: 'Cross-Platform Development',
                    description: 'Learn React Native or Flutter for multi-platform apps',
                    duration: '8 weeks',
                    resources: {
                        books: ['Learning React Native by Bonnie Eisenman', 'Flutter in Action'],
                        courses: ['React Native Complete Guide', 'Flutter Development Bootcamp'],
                        practiceProjects: ['Cross-platform Chat App', 'News Reader App', 'Fitness Tracking App']
                    }
                },
                {
                    title: 'Mobile UI/UX Design',
                    description: 'Design mobile-first user interfaces and experiences',
                    duration: '5 weeks',
                    resources: {
                        books: ['Mobile Design Pattern Gallery', 'Designing Mobile Interfaces'],
                        courses: ['Mobile UI Design Course', 'iOS Human Interface Guidelines'],
                        practiceProjects: ['Mobile Prototype Design', 'Responsive Mobile Layout', 'Touch Interaction Design']
                    }
                },
                {
                    title: 'Mobile Backend Integration',
                    description: 'Connect mobile apps to APIs and cloud services',
                    duration: '6 weeks',
                    resources: {
                        books: ['RESTful Web APIs', 'Firebase Essentials'],
                        courses: ['Mobile Backend as a Service', 'GraphQL for Mobile'],
                        practiceProjects: ['API Integration App', 'Real-time Chat Backend', 'Cloud Storage Integration']
                    }
                },
                {
                    title: 'App Store Optimization and Deployment',
                    description: 'Prepare apps for production and app store submission',
                    duration: '3 weeks',
                    resources: {
                        books: ['App Store Optimization Guide', 'Mobile App Marketing'],
                        courses: ['iOS App Store Connect', 'Google Play Console Management'],
                        practiceProjects: ['Production App Deployment', 'App Store Listing Optimization', 'Analytics Integration']
                    }
                }
            ],
            createdAt: new Date('2024-02-03').toISOString()
        },
        {
            userId: 2,
            careerPath: 'AI/ML Engineer',
            steps: [
                {
                    title: 'Mathematical Foundation',
                    description: 'Build strong foundation in linear algebra, calculus, and statistics',
                    duration: '8 weeks',
                    resources: {
                        books: ['Mathematics for Machine Learning', 'Linear Algebra and Its Applications'],
                        courses: ['Khan Academy Linear Algebra', 'MIT Calculus Course'],
                        practiceProjects: ['Matrix Operations Implementation', 'Statistical Analysis Tool', 'Probability Simulation']
                    }
                },
                {
                    title: 'Programming for AI/ML',
                    description: 'Master Python and essential libraries for machine learning',
                    duration: '6 weeks',
                    resources: {
                        books: ['Python Machine Learning by Sebastian Raschka', 'Hands-On Machine Learning'],
                        courses: ['Python for AI and ML', 'NumPy and Pandas Masterclass'],
                        practiceProjects: ['Data Preprocessing Pipeline', 'Feature Engineering Tool', 'Model Evaluation Framework']
                    }
                },
                {
                    title: 'Machine Learning Algorithms',
                    description: 'Implement and understand core ML algorithms',
                    duration: '10 weeks',
                    resources: {
                        books: ['The Elements of Statistical Learning', 'Pattern Recognition and Machine Learning'],
                        courses: ['Machine Learning Specialization', 'scikit-learn Course'],
                        practiceProjects: ['Classification Model', 'Regression Analysis', 'Clustering Algorithm Implementation']
                    }
                },
                {
                    title: 'Deep Learning and Neural Networks',
                    description: 'Master deep learning frameworks and architectures',
                    duration: '12 weeks',
                    resources: {
                        books: ['Deep Learning by Ian Goodfellow', 'Neural Networks and Deep Learning'],
                        courses: ['Deep Learning Specialization', 'PyTorch Deep Learning'],
                        practiceProjects: ['CNN for Image Recognition', 'RNN for Text Processing', 'GAN Implementation']
                    }
                },
                {
                    title: 'MLOps and Production Systems',
                    description: 'Deploy and maintain ML models in production',
                    duration: '6 weeks',
                    resources: {
                        books: ['Building Machine Learning Pipelines', 'ML Engineering in Production'],
                        courses: ['MLOps Specialization', 'Model Deployment with Docker'],
                        practiceProjects: ['ML Pipeline Automation', 'Model Monitoring System', 'A/B Testing for ML']
                    }
                },
                {
                    title: 'Specialized AI Applications',
                    description: 'Focus on specific AI domains like NLP, Computer Vision, or Robotics',
                    duration: '8 weeks',
                    resources: {
                        books: ['Natural Language Processing with Python', 'Computer Vision: Algorithms and Applications'],
                        courses: ['NLP Specialization', 'Computer Vision Nanodegree'],
                        practiceProjects: ['Chatbot Development', 'Object Detection System', 'Recommendation Engine']
                    }
                }
            ],
            createdAt: new Date('2024-02-05').toISOString()
        },
        {
            userId: 8,
            careerPath: 'Cybersecurity Analyst',
            steps: [
                {
                    title: 'Information Security Fundamentals',
                    description: 'Learn core security principles and threat landscape',
                    duration: '5 weeks',
                    resources: {
                        books: ['Computer Security: Principles and Practice', 'The Web Application Hacker\'s Handbook'],
                        courses: ['CompTIA Security+ Training', 'Cybersecurity Fundamentals'],
                        practiceProjects: ['Security Assessment Report', 'Threat Modeling Exercise', 'Risk Analysis Framework']
                    }
                },
                {
                    title: 'Network Security and Protocols',
                    description: 'Understand network architecture and security protocols',
                    duration: '6 weeks',
                    resources: {
                        books: ['Network Security Essentials', 'TCP/IP Illustrated'],
                        courses: ['Wireshark Network Analysis', 'Cisco Network Security'],
                        practiceProjects: ['Network Traffic Analysis', 'Firewall Configuration', 'VPN Setup and Testing']
                    }
                },
                {
                    title: 'Ethical Hacking and Penetration Testing',
                    description: 'Learn offensive security techniques for defensive purposes',
                    duration: '8 weeks',
                    resources: {
                        books: ['The Hacker Playbook 3', 'Penetration Testing: A Hands-On Introduction'],
                        courses: ['Certified Ethical Hacker Course', 'OSCP Preparation'],
                        practiceProjects: ['Vulnerability Assessment', 'Web Application Pentest', 'Network Penetration Test']
                    }
                },
                {
                    title: 'Incident Response and Forensics',
                    description: 'Develop skills in incident handling and digital forensics',
                    duration: '6 weeks',
                    resources: {
                        books: ['Incident Response & Computer Forensics', 'The Art of Memory Forensics'],
                        courses: ['Digital Forensics Essentials', 'Incident Response Training'],
                        practiceProjects: ['Incident Response Plan', 'Forensic Analysis Case Study', 'Malware Analysis Lab']
                    }
                },
                {
                    title: 'Security Operations and Monitoring',
                    description: 'Learn to operate security tools and analyze threats',
                    duration: '5 weeks',
                    resources: {
                        books: ['Security Operations Center: Building, Operating, and Maintaining'],
                        courses: ['SIEM Administration', 'Threat Hunting Fundamentals'],
                        practiceProjects: ['SOC Dashboard Setup', 'Threat Detection Rules', 'Security Automation Scripts']
                    }
                }
            ],
            createdAt: new Date('2024-02-08').toISOString()
        },
        {
            userId: 3,
            careerPath: 'Digital Marketing',
            steps: [
                {
                    title: 'Digital Marketing Fundamentals',
                    description: 'Understand core digital marketing concepts and channels',
                    duration: '4 weeks',
                    resources: {
                        books: ['Digital Marketing For Dummies', 'The Art of Digital Marketing'],
                        courses: ['Google Digital Marketing Course', 'HubSpot Content Marketing'],
                        practiceProjects: ['Marketing Strategy Document', 'Competitor Analysis', 'Customer Persona Development']
                    }
                },
                {
                    title: 'Search Engine Optimization (SEO)',
                    description: 'Master organic search optimization techniques',
                    duration: '6 weeks',
                    resources: {
                        books: ['SEO 2024 by Adam Clarke', 'The Art of SEO'],
                        courses: ['Moz SEO Essentials', 'Advanced SEO Strategies'],
                        practiceProjects: ['Website SEO Audit', 'Keyword Research Study', 'Content Optimization Plan']
                    }
                },
                {
                    title: 'Pay-Per-Click (PPC) Advertising',
                    description: 'Learn Google Ads, Facebook Ads, and paid advertising',
                    duration: '5 weeks',
                    resources: {
                        books: ['Ultimate Guide to Google AdWords', 'Facebook Advertising Playbook'],
                        courses: ['Google Ads Certification', 'Facebook Blueprint Training'],
                        practiceProjects: ['Google Ads Campaign', 'Facebook Ad Campaign', 'PPC Performance Analysis']
                    }
                },
                {
                    title: 'Content Marketing and Social Media',
                    description: 'Create engaging content and manage social media presence',
                    duration: '6 weeks',
                    resources: {
                        books: ['Content Inc. by Joe Pulizzi', 'The Content Code'],
                        courses: ['Content Marketing Institute', 'Social Media Marketing Specialization'],
                        practiceProjects: ['Content Calendar Creation', 'Blog Content Series', 'Social Media Campaign']
                    }
                },
                {
                    title: 'Email Marketing and Automation',
                    description: 'Build effective email campaigns and marketing automation',
                    duration: '4 weeks',
                    resources: {
                        books: ['Email Marketing Rules', 'Marketing Automation For Dummies'],
                        courses: ['Mailchimp Email Marketing', 'HubSpot Email Marketing'],
                        practiceProjects: ['Email Newsletter Campaign', 'Drip Campaign Setup', 'Lead Nurturing Sequence']
                    }
                },
                {
                    title: 'Analytics and Data-Driven Marketing',
                    description: 'Measure and optimize marketing performance with data',
                    duration: '5 weeks',
                    resources: {
                        books: ['Web Analytics 2.0', 'Marketing Metrics'],
                        courses: ['Google Analytics Certification', 'Data Studio Training'],
                        practiceProjects: ['Marketing Dashboard Creation', 'ROI Analysis Report', 'A/B Testing Campaign']
                    }
                }
            ],
            createdAt: new Date('2024-02-10').toISOString()
        },
        {
            userId: 4,
            careerPath: 'Business Analyst',
            steps: [
                {
                    title: 'Business Analysis Fundamentals',
                    description: 'Learn core BA principles, techniques, and methodologies',
                    duration: '5 weeks',
                    resources: {
                        books: ['A Guide to the Business Analysis Body of Knowledge (BABOK)', 'Business Analysis Techniques'],
                        courses: ['IIBA Business Analysis Certification', 'Business Analysis Fundamentals'],
                        practiceProjects: ['Requirements Gathering Exercise', 'Stakeholder Analysis', 'Business Process Documentation']
                    }
                },
                {
                    title: 'Requirements Engineering',
                    description: 'Master requirements elicitation, analysis, and documentation',
                    duration: '6 weeks',
                    resources: {
                        books: ['Writing Effective Use Cases', 'Requirements Engineering Fundamentals'],
                        courses: ['Requirements Management Course', 'User Story Writing Workshop'],
                        practiceProjects: ['Requirements Specification Document', 'Use Case Modeling', 'User Story Backlog']
                    }
                },
                {
                    title: 'Data Analysis and Visualization',
                    description: 'Analyze business data and create meaningful insights',
                    duration: '7 weeks',
                    resources: {
                        books: ['Data Analysis with Excel', 'Storytelling with Data'],
                        courses: ['Advanced Excel for Business', 'Tableau for Business Intelligence'],
                        practiceProjects: ['Sales Performance Dashboard', 'Customer Analysis Report', 'Market Trend Analysis']
                    }
                },
                {
                    title: 'Process Improvement and Modeling',
                    description: 'Identify and design improved business processes',
                    duration: '5 weeks',
                    resources: {
                        books: ['Business Process Improvement Workbook', 'Lean Six Sigma For Dummies'],
                        courses: ['Process Mapping and Analysis', 'Lean Six Sigma Yellow Belt'],
                        practiceProjects: ['Current State Process Map', 'Future State Design', 'Process Improvement Plan']
                    }
                },
                {
                    title: 'Stakeholder Management and Communication',
                    description: 'Effectively communicate with diverse stakeholders',
                    duration: '4 weeks',
                    resources: {
                        books: ['Crucial Conversations', 'The Pyramid Principle'],
                        courses: ['Executive Communication Skills', 'Stakeholder Engagement Strategies'],
                        practiceProjects: ['Stakeholder Communication Plan', 'Executive Presentation', 'Change Management Strategy']
                    }
                }
            ],
            createdAt: new Date('2024-02-12').toISOString()
        }
    ];

    await db.insert(learningPaths).values(sampleLearningPaths);
    
    console.log('✅ Learning paths seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});