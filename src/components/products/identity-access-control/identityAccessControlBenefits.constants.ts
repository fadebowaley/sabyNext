export const BENEFITS_SECTION = {
  heading: 'Here is why thousands of organizations trust Saby identity & access control',
};

export interface BenefitCardData {
  id: string;
  title: string;
  description: string;
  background: 'pink' | 'blue' | 'white' | 'gray';
  size: 'large' | 'tall' | 'small';
  visualType: 'chart' | 'access-control' | 'roles' | 'bar-chart' | 'security';
  visualData?: any;
}

export const BENEFITS: BenefitCardData[] = [
  {
    id: 'robust-reporting',
    title: 'Robust Reporting',
    description: "Use Saby's robust reporting to access user activity data and insights.",
    background: 'pink',
    size: 'large',
    visualType: 'chart',
    visualData: {
      title: 'Total Users +0.0% vs last 30 days',
      value: '400 users in total',
      tabs: ['Today', 'Last 7 days', 'Custom'],
      activeTab: 'Last 7 days',
      chartData: [
        { day: 'Mon', value: 50 },
        { day: 'Tue', value: 150 },
        { day: 'Wed', value: 200 },
        { day: 'Thu', value: 300 },
        { day: 'Fri', value: 250 },
        { day: 'Sat', value: 400 },
        { day: 'Sun', value: 500 },
      ],
    },
  },
  {
    id: 'multiple-access-options',
    title: 'Multiple access options',
    description: 'Give your users several ways to access resources- roles, permissions, hierarchies and groups.',
    background: 'blue',
    size: 'tall',
    visualType: 'access-control',
    visualData: {
      email: 'admin@saby.com',
      role: 'Administrator',
      tabs: ['Users', 'Roles', 'Permissions', 'Hierarchy'],
      activeTab: 'Users',
      accessLevel: 'Full Access',
    },
  },
  {
    id: 'manage-role-types',
    title: 'Manage different role types',
    description: 'Manage various types of roles on Saby access control both standard and custom.',
    background: 'white',
    size: 'small',
    visualType: 'roles',
    visualData: {
      roles: ['Admin', 'Manager', 'User', 'Guest', 'Custom', 'Viewer'],
    },
  },
  {
    id: 'more-security',
    title: 'More security, less risk',
    description: 'Increase security by managing access permissions for your organization.',
    background: 'white',
    size: 'small',
    visualType: 'bar-chart',
    visualData: {
      values: [96, 98.2, 99.2, 100],
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
  },
  {
    id: 'protect-organization',
    title: 'Protect your organization',
    description: 'Safeguard your organization with the highest security standards.',
    background: 'white',
    size: 'small',
    visualType: 'security',
    visualData: {
      title: '2 Factor authentication',
      description: '2FA Is an extra layer of protection used to ensure the security of your account.',
      checked: true,
      securityQuestion: 'Set security question',
      placeholder: 'Select---',
    },
  },
];
