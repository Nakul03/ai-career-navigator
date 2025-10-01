import { db } from '@/db';
import { users } from '@/db/schema';

async function main() {
    const sampleUsers = [
        {
            email: 'emily.chen@university.edu',
            name: 'Emily Chen',
            image: 'https://images.unsplash.com/photo-1494790108755-2616c9de6a11?w=150',
            createdAt: new Date('2024-02-15').toISOString(),
            updatedAt: new Date('2024-02-15').toISOString(),
        },
        {
            email: 'marcus.williams@techcorp.com',
            name: 'Marcus Williams',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
            createdAt: new Date('2024-03-20').toISOString(),
            updatedAt: new Date('2024-03-20').toISOString(),
        },
        {
            email: 'sarah.johnson@gmail.com',
            name: 'Sarah Johnson',
            image: null,
            createdAt: new Date('2024-04-10').toISOString(),
            updatedAt: new Date('2024-04-10').toISOString(),
        },
        {
            email: 'alex.rodriguez@student.edu',
            name: 'Alex Rodriguez',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
            createdAt: new Date('2024-05-05').toISOString(),
            updatedAt: new Date('2024-05-05').toISOString(),
        },
        {
            email: 'priya.patel@consulting.com',
            name: 'Priya Patel',
            image: null,
            createdAt: new Date('2024-06-18').toISOString(),
            updatedAt: new Date('2024-06-18').toISOString(),
        },
        {
            email: 'david.thompson@startup.io',
            name: 'David Thompson',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
            createdAt: new Date('2024-07-25').toISOString(),
            updatedAt: new Date('2024-07-25').toISOString(),
        },
        {
            email: 'jessica.kim@college.edu',
            name: 'Jessica Kim',
            image: null,
            createdAt: new Date('2024-09-12').toISOString(),
            updatedAt: new Date('2024-09-12').toISOString(),
        },
        {
            email: 'robert.davis@finance.com',
            name: 'Robert Davis',
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
            createdAt: new Date('2024-11-08').toISOString(),
            updatedAt: new Date('2024-11-08').toISOString(),
        }
    ];

    await db.insert(users).values(sampleUsers);
    
    console.log('✅ Users seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});