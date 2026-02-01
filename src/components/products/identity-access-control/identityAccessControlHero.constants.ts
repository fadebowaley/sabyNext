export const IDENTITY_ACCESS_CONTROL_HERO = {
  badge: 'Identity & Access Control',
  heading: 'The efficient access management solution to secure your organization',
  description:
    'Give your organization the security it deserves by managing users, roles, permissions, and hierarchies with Saby\'s seamless and secure access control.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: '#',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
};

export const ACCESS_CONTROL_UI = {
  logo: {
    text: 'saby',
    byText: 'By Saby',
  },
  user: {
    email: 'admin@saby.com',
    role: 'Administrator',
  },
  tabs: ['Users', 'Roles', 'Permissions', 'Hierarchy'],
  activeTab: 'Users',
  form: {
    userName: {
      label: 'USER NAME',
      placeholder: 'Enter user name',
    },
    userRole: {
      label: 'USER ROLE',
      placeholder: 'Select role',
    },
  },
  createButton: {
    text: 'Create User',
  },
};

export const CODE_SNIPPET = {
  lines: [
    "const saby = require('saby')",
    "('sk_test_BQ83983yhehjbhdbygdu653Hdbbkjdjkkhs')",
    '',
    "await saby.users.create({",
    "  name: 'John Doe',",
    "  role: 'admin'",
    '})',
  ],
  console: {
    title: 'Console server.js',
    lines: [
      '$ node server.js && saby listen',
      '> Ready! Waiting for requests...',
      '2021-02-02 17:53:05 [200] user.created',
      '2021-02-02 17:53:05 [200] role.assigned',
    ],
  },
};

export const ORGANIZATION_STRUCTURE = {
  orgName: 'Saby Organization',
  departments: [
    {
      name: 'Engineering',
      users: 12,
      image: 'engineering',
    },
    {
      name: 'Sales',
      users: 8,
      image: 'sales',
    },
    {
      name: 'Marketing',
      users: 6,
      image: 'marketing',
    },
    {
      name: 'Support',
      users: 10,
      image: 'support',
    },
  ],
  roles: ['Admin (5)', 'Manager(12)', 'User(15)', 'Guest(4)'],
  accessLevel: 'Full Access',
};

export const ORGANIZATION_CODE_SNIPPET = {
  lines: [
    "const saby = new Saby({",
    "  apiKey: 'pk_test_xxxxxxxxxxxx',",
    "});",
    '',
    "saby.roles.create({",
    "  name: 'admin',",
    "  permissions: ['read', 'write'],",
    "  ...",
    "});",
  ],
  console: {
    title: 'Console',
    lines: [
      '> Role created: {',
      "  roleId: 'ROLE_123456789',",
      "  status: 'success',",
      "  name: 'admin'",
      '}',
    ],
  },
};

export const PERMISSION_UI = {
  title: 'Permission Management',
  role: 'Administrator',
  description: 'Manage access permissions for roles and users',
  shareOptions: ['Assign Role', 'Set Permissions', 'Create Hierarchy'],
};

export const PERMISSION_CODE_SNIPPET = {
  lines: [
    "const permission = await saby.permissions.create({",
    "  role: 'admin',",
    "  resources: ['users', 'reports'],",
    "});",
    '',
    "console.log(permission.id);",
  ],
  console: {
    title: 'Console',
    lines: [
      "> Permission created:",
      "'https://saby.com/permissions/abc123'",
    ],
  },
};
