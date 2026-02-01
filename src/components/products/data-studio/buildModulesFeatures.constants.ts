export const BUILD_MODULES_SECTION = {
  title: 'Build Modules Anytime, Anywhere',
};

export const CREATE_MODULE_CARD = {
  title: 'Create Module',
  description: 'Create custom modules for forms, reports, submissions, and analytics directly from your Saby account.',
  modules: [
    { name: 'Forms', color: 'bg-red-600' },
    { name: 'Reports', color: 'bg-green-600' },
    { name: 'Submissions', color: 'bg-yellow-400' },
    { name: 'Analytics', color: 'bg-green-500' },
  ],
  successCard: {
    status: 'Module created successfully',
    amount: '10 Modules',
    cashbackNote: 'Module creation was successful and you can now start collecting data with this module.',
  },
};

export const CREATE_FORM_CARD = {
  title: 'Create Form',
  description: 'Build powerful forms with drag-and-drop builders and customize them to fit your data collection needs easily on Saby.',
  selectedModule: 'forms',
  modules: [
    { name: 'forms', color: 'bg-green-500', selected: true },
    { name: 'reports', color: 'bg-red-600', selected: false },
    { name: 'submissions', color: 'bg-green-600', selected: false },
    { name: 'analytics', color: 'bg-yellow-400', selected: false },
  ],
  fieldPlaceholder: 'Add field name',
  formTypePlaceholder: 'Select---',
};

export const ENJOY_AUTOMATION_CARD = {
  title: 'Enjoy Automation',
  description: 'Enjoy automated data processing when you create modules and forms on Saby.',
  transaction: {
    moduleType: 'Form',
    moduleName: 'Customer Survey',
    formType: 'Survey Form - 15 Fields',
    amount: 'NGN 2000.00',
  },
  automationMessage: 'You have been given automated processing for this module',
};
