function readTemplate(...segments) {
  return fs.readFileSync(path.join(__dirname, 'templates', 'files', ...segments), 'utf8');
}

function generate(config, context) {
  const files = [];
  const { projectName, entities = [] } = context;

  // Core Next.js files
  files.push(generateNextConfig(config));
  files.push(generateTailwindConfig());
  files.push(generatePostCSSConfig());
  files.push(generateTSConfig());
  files.push(generateGlobalCSS());
  files.push(generateLayout(projectName));
  files.push(generateProviders());
  files.push(generateHomePage(projectName, entities));

  // UI Components
  files.push(...generateUIComponents());

  // Lib utilities
  files.push(generateUtils());
  files.push(generateAPIClient());

  // Generate entity pages and components
  for (const entity of entities) {
    files.push(...generateEntityFiles(entity, config));
  }

  // Generate API routes for entities
  for (const entity of entities) {
    files.push(...generateEntityAPIRoutes(entity));
  }

  return files;
}

function generateNextConfig(config) {
  return {
    path: 'next.config.js',
    content: readTemplate('extracted', 'generateNextConfig.tpl')
  };
}

function generateTailwindConfig() {
  return {
    path: 'tailwind.config.js',
    content: readTemplate('extracted', 'generateTailwindConfig.tpl')
  };
}

function generatePostCSSConfig() {
  return {
    path: 'postcss.config.js',
    content: readTemplate('extracted', 'generatePostCSSConfig.tpl')
  };
}

function generateGlobalCSS() {
  return {
    path: 'app/globals.css',
    content: readTemplate('extracted', 'generateGlobalCSS.tpl')
  };
}

function generateLayout(projectName) {
  const title = projectName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return {
    path: 'app/layout.tsx',
    content: readTemplate('extracted', 'generateLayout.tpl')
  };
}

function generateProviders() {
  return {
    path: 'app/providers.tsx',
    content: readTemplate('extracted', 'generateProviders.tpl')
  };
}

function generateUIComponents() {
  return [
    {
      path: 'components/ui/button.tsx',
      content: readTemplate('extracted', 'generateUIComponents.tpl')
    },
    {
      path: 'components/ui/input.tsx',
      content: readTemplate('extracted', 'generateUIComponents-2.tpl')
    },
    {
      path: 'components/ui/card.tsx',
      content: readTemplate('extracted', 'generateUIComponents-3.tpl')
    },
    {
      path: 'components/ui/table.tsx',
      content: readTemplate('extracted', 'generateUIComponents-4.tpl')
    }
  ];
}

function generateUtils() {
  return {
    path: 'lib/utils.ts',
    content: readTemplate('extracted', 'generateUtils.tpl')
  };
}

function generateAPIClient() {
  return {
    path: 'lib/api.ts',
    content: readTemplate('extracted', 'generateAPIClient.tpl')
  };
}

export function __adbSimilarityVariantMarker(){ return 'candidate-submit'; }
