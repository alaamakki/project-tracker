import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// Realistic discussion items with varied data
const discussionItems = [
  {
    projectId: 1,
    discussionItem: 'Complete API Integration for Payment Gateway',
    category: 'Backend Development',
    previousStatus: 'In Progress',
    currentStatus: 'In Progress',
    progressPercentage: 65,
    progressIndicator: 'improved',
    team: 'Engineering',
    owner: JSON.stringify({
      id: 1,
      name: 'Sarah Chen',
      initials: 'SC',
      department: 'Engineering'
    }),
    startDate: new Date('2026-01-01'),
    targetDate: new Date('2026-01-31'),
    followUpDate: new Date('2026-01-20'),
    scope: 'Integrate Stripe payment gateway with full error handling and webhook support'
  },
  {
    projectId: 1,
    discussionItem: 'Database Migration to PostgreSQL',
    category: 'Infrastructure',
    previousStatus: 'Not Started',
    currentStatus: 'In Progress',
    progressPercentage: 25,
    progressIndicator: 'improved',
    team: 'DevOps',
    owner: JSON.stringify({
      id: 2,
      name: 'Mike Johnson',
      initials: 'MJ',
      department: 'DevOps'
    }),
    startDate: new Date('2026-01-10'),
    targetDate: new Date('2026-02-15'),
    followUpDate: new Date('2026-01-25'),
    scope: 'Migrate from MySQL to PostgreSQL with zero downtime'
  },
  {
    projectId: 1,
    discussionItem: 'Security Audit and Penetration Testing',
    category: 'Security',
    previousStatus: 'In Progress',
    currentStatus: 'Blocked',
    progressPercentage: 40,
    progressIndicator: 'worsened',
    team: 'Security',
    owner: JSON.stringify({
      id: 3,
      name: 'Alex Kim',
      initials: 'AK',
      department: 'Security'
    }),
    startDate: new Date('2025-12-15'),
    targetDate: new Date('2026-01-20'),
    followUpDate: new Date('2026-01-18'),
    scope: 'Third-party security audit with remediation plan'
  },
  {
    projectId: 1,
    discussionItem: 'Mobile App UI Redesign',
    category: 'Design',
    previousStatus: 'In Progress',
    currentStatus: 'Done',
    progressPercentage: 100,
    progressIndicator: 'complete',
    team: 'Design',
    owner: JSON.stringify({
      id: 4,
      name: 'Emma Davis',
      initials: 'ED',
      department: 'Design'
    }),
    startDate: new Date('2025-12-01'),
    targetDate: new Date('2026-01-10'),
    followUpDate: null,
    scope: 'Complete redesign of mobile app following new brand guidelines'
  },
  {
    projectId: 1,
    discussionItem: 'Vendor Contract Negotiation',
    category: 'Procurement',
    previousStatus: 'In Progress',
    currentStatus: 'In Progress',
    progressPercentage: 30,
    progressIndicator: 'no_change',
    team: 'Procurement',
    owner: JSON.stringify({
      id: 5,
      name: 'David Wilson',
      initials: 'DW',
      department: 'Procurement'
    }),
    startDate: new Date('2026-01-05'),
    targetDate: new Date('2026-02-28'),
    followUpDate: new Date('2026-01-22'),
    scope: 'Negotiate cloud infrastructure contract with AWS'
  },
  {
    projectId: 1,
    discussionItem: 'Customer Feedback Analysis Dashboard',
    category: 'Analytics',
    previousStatus: 'Not Started',
    currentStatus: 'In Progress',
    progressPercentage: 80,
    progressIndicator: 'improved',
    team: 'Engineering',
    owner: JSON.stringify({
      id: 6,
      name: 'Lisa Park',
      initials: 'LP',
      department: 'Engineering'
    }),
    startDate: new Date('2025-12-20'),
    targetDate: new Date('2026-01-25'),
    followUpDate: new Date('2026-01-19'),
    scope: 'Build real-time dashboard for customer feedback metrics'
  },
  {
    projectId: 1,
    discussionItem: 'Legal Compliance Review for GDPR',
    category: 'Legal',
    previousStatus: 'In Progress',
    currentStatus: 'In Progress',
    progressPercentage: 15,
    progressIndicator: 'worsened',
    team: 'Legal',
    owner: JSON.stringify({
      id: 7,
      name: 'Robert Taylor',
      initials: 'RT',
      department: 'Legal'
    }),
    startDate: new Date('2026-01-08'),
    targetDate: new Date('2026-03-15'),
    followUpDate: new Date('2026-01-30'),
    scope: 'Full GDPR compliance audit and documentation update'
  },
  {
    projectId: 1,
    discussionItem: 'Quarterly Financial Report Automation',
    category: 'Finance',
    previousStatus: 'Not Started',
    currentStatus: 'In Progress',
    progressPercentage: 90,
    progressIndicator: 'improved',
    team: 'Finance',
    owner: JSON.stringify({
      id: 8,
      name: 'Jennifer Martinez',
      initials: 'JM',
      department: 'Finance'
    }),
    startDate: new Date('2025-12-10'),
    targetDate: new Date('2026-01-15'),
    followUpDate: new Date('2026-01-17'),
    scope: 'Automate quarterly financial reporting with Power BI integration'
  },
  {
    projectId: 1,
    discussionItem: 'Employee Onboarding Portal Enhancement',
    category: 'HR',
    previousStatus: 'In Progress',
    currentStatus: 'In Progress',
    progressPercentage: 50,
    progressIndicator: 'no_change',
    team: 'Operations',
    owner: JSON.stringify({
      id: 9,
      name: 'Kevin Brown',
      initials: 'KB',
      department: 'Operations'
    }),
    startDate: new Date('2026-01-01'),
    targetDate: new Date('2026-02-01'),
    followUpDate: new Date('2026-01-21'),
    scope: 'Add video tutorials and interactive checklists to onboarding portal'
  },
  {
    projectId: 1,
    discussionItem: 'Marketing Campaign Analytics Integration',
    category: 'Marketing',
    previousStatus: 'Not Started',
    currentStatus: 'In Progress',
    progressPercentage: 95,
    progressIndicator: 'improved',
    team: 'Marketing',
    owner: JSON.stringify({
      id: 10,
      name: 'Amanda White',
      initials: 'AW',
      department: 'Marketing'
    }),
    startDate: new Date('2025-12-01'),
    targetDate: new Date('2026-01-12'),
    followUpDate: new Date('2026-01-18'),
    scope: 'Integrate Google Analytics and Facebook Ads with internal CRM'
  }
];

console.log('🌱 Starting database seeding...');

try {
  // Insert discussion items using raw SQL
  for (const item of discussionItems) {
    await connection.execute(
      `INSERT INTO discussion_items 
       (project_id, discussion_item, category, previous_status, current_status, 
        progress_percentage, progress_indicator, team, owner, start_date, target_date, 
        follow_up_date, scope) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.projectId,
        item.discussionItem,
        item.category,
        item.previousStatus,
        item.currentStatus,
        item.progressPercentage,
        item.progressIndicator,
        item.team,
        item.owner,
        item.startDate,
        item.targetDate,
        item.followUpDate,
        item.scope
      ]
    );
  }

  console.log(`✅ Successfully seeded ${discussionItems.length} discussion items!`);
  console.log('📊 Items include:');
  console.log('   - Varied teams: Engineering, DevOps, Security, Design, Procurement, Legal, Finance, Operations, Marketing');
  console.log('   - Different schedule statuses: On Track, At Risk, Delayed, Ahead');
  console.log('   - Progress indicators: Improved, Worsened, Complete, No Change');
  console.log('   - Date ranges spanning Dec 2025 - Mar 2026');
  
} catch (error) {
  console.error('❌ Error seeding database:', error);
  process.exit(1);
} finally {
  await connection.end();
  console.log('🔌 Database connection closed');
}
