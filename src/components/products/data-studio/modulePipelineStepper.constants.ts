export const MODULE_PIPELINE_STEPPER = {
  title: 'Create Modules and Pipelines with Few Easy Steps',
  subtitle:
    'Easily build data collection systems with drag-and-drop form builders and automated ingestion pipelines—perfect for forms, reports, submissions, and more.',
};

export interface ModulePipelineStep {
  id: number;
  title: string;
  description: string;
  uiCard: {
    type: 'template' | 'module-list' | 'pipeline';
    data: any;
  };
}

export const MODULE_PIPELINE_STEPS: ModulePipelineStep[] = [
  {
    id: 1,
    title: 'Create Module Template',
    description:
      'Save time and maintain consistency by creating reusable module templates for your data collection. Once created, these templates can be quickly selected and used whenever you\'re building a new module—making data collection faster, more efficient, and always on-brand.',
    uiCard: {
      type: 'template',
      data: {
        fields: [
          { label: 'Module Name', placeholder: 'Enter module name.' },
          { label: 'Module Description', placeholder: 'Enter a brief description of this module.' },
          { label: 'Module Schema', placeholder: 'Enter a brief description of this module schema' },
        ],
        previewMessage:
          'Welcome to Data Studio. Create powerful modules for data collection. Build forms with drag-and-drop builders, set up ingestion pipelines, and automate your data workflows. Design custom modules that fit your business needs. Data Studio.',
      },
    },
  },
  {
    id: 2,
    title: 'Create Module List',
    description:
      'Organize your data modules and run targeted collections effortlessly by setting up module lists. With Saby, you can group modules based on categories like data types, departments, or collection types. Simply add a module name, description and upload your schema.',
    uiCard: {
      type: 'module-list',
      data: {
        fields: [
          { label: 'Module list name', placeholder: 'Enter name.' },
          { label: 'Description', placeholder: 'Enter module description.' },
        ],
        uploadLabel: 'Upload Schema',
        uploadFormat: 'Accepted format .json',
        downloadLink: 'Download sample json template.',
      },
    },
  },
  {
    id: 3,
    title: 'Create Pipeline',
    description:
      'Easily create and execute powerful data pipelines with Saby by combining saved modules and templates. Process data instantly for real-time insights or schedule for later to match your workflow needs. Plan, configure, and execute pipelines that drive results—effortlessly.',
    uiCard: {
      type: 'pipeline',
      data: {
        estimatedCost: 'N12,831',
        totalModules: '750',
        pages: '2',
        pipelineMessage:
          'Welcome to Data Studio. Create powerful modules for data collection. Build forms with drag-and-drop builders, set up ingestion pipelines, and automate your data workflows. Design custom modules that fit your business needs. Data Studio.',
        deliveryTiming: 'Instant Processing',
      },
    },
  },
];
