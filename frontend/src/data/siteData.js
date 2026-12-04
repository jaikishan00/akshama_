export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About AI' },
  { to: '/tools', label: 'AI Tools' },
  { to: '/apps', label: 'Applications' },
  { to: '/ml', label: 'Machine Learning' },
  { to: '/future', label: 'Future' },
  { to: '/contact', label: 'Contact' },
];

export const HERO_STATS = [
  { id: 'c1', value: 7, label: 'sections to learn' },
  { id: 'c2', value: 10, label: 'AI tools covered' },
  { id: 'c3', value: 6, label: 'industries explored' },
];

export const HOME_HIGHLIGHTS = [
  {
    to: '/about',
    icon: '🧠',
    title: 'About AI',
    description: 'History timeline, how AI models work, and the core types of intelligence.',
  },
  {
    to: '/tools',
    icon: '🛠️',
    title: 'AI Tools',
    description: 'Filterable directory of popular AI tools across chat, design, and productivity.',
  },
  {
    to: '/apps',
    icon: '🌐',
    title: 'Applications',
    description: 'Interactive breakdown of how AI transforms six major global industries.',
  },
  {
    to: '/ml',
    icon: '⚡',
    title: 'Machine Learning',
    description: 'Explore ML, deep learning, real-world examples, and a live neural weight demo.',
  },
  {
    to: '/future',
    icon: '🚀',
    title: 'Future of AI',
    description: 'Emerging innovations, career opportunities, everyday AI, and ethics.',
  },
  {
    to: '/contact',
    icon: '✉️',
    title: 'Contact Us',
    description: 'Reach out with questions or connect with the AI World community.',
  },
];

export const ABOUT_DATA = {
  lead: 'Artificial Intelligence is the ability of a computer to do tasks that normally need human thinking, such as understanding language, recognising pictures, making decisions and learning from experience.',
  timeline: [
    { year: '1950', text: 'Alan Turing asks, "Can machines think?" and proposes the Turing Test.' },
    { year: '1956', text: 'The term "Artificial Intelligence" is coined at the Dartmouth workshop.' },
    { year: '1997', text: "IBM's Deep Blue beats chess champion Garry Kasparov." },
    { year: '2012', text: 'Deep learning wins image-recognition contests by a big margin.' },
    { year: '2016', text: 'AlphaGo defeats a world champion at Go.' },
    { year: '2022 onward', text: 'Generative AI chatbots and image tools reach millions of people.' },
  ],
  howItWorks: [
    { step: 1, title: 'Collect data', text: 'Text, images, numbers or sounds.' },
    { step: 2, title: 'Train a model', text: 'The computer finds patterns in the data.' },
    { step: 3, title: 'Test it', text: 'We check answers on data it has not seen.' },
    { step: 4, title: 'Use it', text: 'The model predicts, recommends or creates.' },
  ],
  types: [
    {
      id: 'type-narrow',
      title: 'Narrow AI',
      description: 'Built for one job, like voice assistants or spam filters. All AI today is of this kind.',
      keywords: 'narrow ai weak ai',
    },
    {
      id: 'type-general',
      title: 'General AI',
      description: 'A future system that could learn any task a human can. It does not exist yet.',
      keywords: 'general ai agi',
    },
    {
      id: 'type-super',
      title: 'Super AI',
      description: 'A theoretical AI smarter than people in every area. Still only an idea.',
      keywords: 'super ai superintelligence',
    },
    {
      id: 'type-ability',
      title: 'By ability',
      description: 'Reactive machines, limited-memory systems (like self-driving cars) and theory-of-mind AI.',
      keywords: 'reactive limited memory theory of mind',
    },
  ],
};

export const TOOL_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'chat', label: 'Chat' },
  { id: 'image', label: 'Design & Image' },
  { id: 'work', label: 'Writing & Productivity' },
];

export const TOOLS_DATA = [
  {
    id: 'tool-chatgpt',
    icon: '💬',
    name: 'ChatGPT',
    description: "OpenAI's chatbot for answering questions, writing, coding help and brainstorming.",
    categories: ['chat'],
    keywords: 'chatgpt openai chatbot',
  },
  {
    id: 'tool-gemini',
    icon: '✨',
    name: 'Google Gemini',
    description: "Google's assistant that works with text, images and Google apps.",
    categories: ['chat'],
    keywords: 'gemini google',
  },
  {
    id: 'tool-copilot',
    icon: '🧭',
    name: 'Microsoft Copilot',
    description: 'Adds AI help to Word, Excel, PowerPoint and Windows.',
    categories: ['chat', 'work'],
    keywords: 'microsoft copilot office',
  },
  {
    id: 'tool-canva',
    icon: '🎨',
    name: 'Canva AI',
    description: 'Create posters, slides and social posts with AI-assisted design tools.',
    categories: ['image'],
    keywords: 'canva design',
  },
  {
    id: 'tool-midjourney',
    icon: '🖼️',
    name: 'Midjourney',
    description: 'Turns written prompts into detailed, artistic images.',
    categories: ['image'],
    keywords: 'midjourney image art',
  },
  {
    id: 'tool-grammarly',
    icon: '✍️',
    name: 'Grammarly',
    description: 'Checks grammar, clarity and tone as you write.',
    categories: ['work'],
    keywords: 'grammarly writing',
  },
  {
    id: 'tool-notion',
    icon: '🗂️',
    name: 'Notion AI',
    description: 'Summarises notes, drafts pages and organises your work.',
    categories: ['work'],
    keywords: 'notion ai notes productivity',
  },
  {
    id: 'tool-otter',
    icon: '🎙️',
    name: 'Otter.ai',
    description: 'Turns meetings and lectures into searchable written notes.',
    categories: ['work'],
    keywords: 'otter transcription meeting',
  },
  {
    id: 'tool-perplexity',
    icon: '🔎',
    name: 'Perplexity',
    description: 'An AI search tool that answers with sources you can check.',
    categories: ['work'],
    keywords: 'perplexity research search',
  },
];

export const APPLICATIONS_DATA = [
  {
    id: 'app-healthcare',
    icon: '🩺',
    title: 'Healthcare',
    description: 'AI reads X-rays and scans, spots disease early, speeds up drug discovery and helps doctors plan treatment.',
    keywords: 'healthcare medical doctor disease',
  },
  {
    id: 'app-education',
    icon: '🎓',
    title: 'Education',
    description: "Personal tutors adapt to each student's pace, grade quizzes quickly and explain hard ideas in simple words.",
    keywords: 'education school student learning',
  },
  {
    id: 'app-business',
    icon: '📈',
    title: 'Business',
    description: 'Companies use AI for customer support, sales forecasts, fraud detection and personalised marketing.',
    keywords: 'business marketing finance customer',
  },
  {
    id: 'app-robotics',
    icon: '🤖',
    title: 'Robotics',
    description: 'Robots with AI vision assemble products, deliver items, explore dangerous places and assist in surgery.',
    keywords: 'robotics robot factory',
  },
  {
    id: 'app-transportation',
    icon: '🚗',
    title: 'Transportation',
    description: 'AI powers navigation, traffic prediction, driver-assist features and self-driving research.',
    keywords: 'transportation self driving car traffic',
  },
  {
    id: 'app-entertainment',
    icon: '🎬',
    title: 'Entertainment',
    description: 'Streaming apps recommend shows, games create smarter characters and artists use AI to make music and visuals.',
    keywords: 'entertainment games music movies',
  },
];

export const ML_TABS = [
  {
    id: 'p1',
    label: 'Machine Learning',
    title: 'Introduction to Machine Learning',
    keywords: 'machine learning supervised unsupervised reinforcement',
    type: 'ml-intro',
  },
  {
    id: 'p2',
    label: 'Deep Learning',
    title: 'Deep Learning',
    description:
      'Deep learning is a part of ML that uses neural networks with many layers. More layers let the system learn simple features first, such as edges in a photo, and then complex ones, such as faces. It powers speech recognition, translation and image generation.',
    keywords: 'deep learning layers',
    type: 'text',
  },
  {
    id: 'p3',
    label: 'Neural Networks',
    title: 'Neural Networks',
    description:
      'A neural network is made of connected nodes called neurons, loosely inspired by the brain. Each connection has a weight. During training the weights are adjusted little by little until the output becomes accurate.',
    keywords: 'neural networks neurons',
    type: 'neural-demo',
  },
  {
    id: 'p4',
    label: 'Real-world examples',
    title: 'Real-world examples',
    items: [
      'Streaming apps suggesting what to watch next.',
      'Email filters catching spam.',
      'Phones unlocking with your face.',
      'Maps predicting travel time from live traffic.',
      'Banks flagging unusual card payments.',
    ],
    keywords: 'examples netflix maps spam face unlock',
    type: 'list',
  },
];

export const FUTURE_DATA = {
  cards: [
    {
      id: 'future-innovations',
      title: 'Latest innovations',
      items: [
        'Multimodal models that understand text, images and audio together.',
        'AI agents that carry out multi-step tasks.',
        'AI that runs privately on phones and laptops.',
      ],
      keywords: 'latest innovations multimodal agents generative',
    },
    {
      id: 'future-opportunities',
      title: 'Future opportunities',
      items: [
        'New careers: prompt designer, data analyst, AI ethicist.',
        'Faster science, from climate models to new medicines.',
        'Learning tools that reach every student.',
      ],
      keywords: 'opportunities careers jobs skills',
    },
    {
      id: 'future-everyday',
      title: 'AI in everyday life',
      items: [
        'Smart assistants that plan your day.',
        'Photo apps that fix and organise pictures.',
        'Translators that let you talk across languages.',
      ],
      keywords: 'everyday life daily home smart assistant',
    },
  ],
  callout: {
    title: 'Using AI responsibly',
    description:
      'AI can make mistakes and can reflect bias in its data. Always check important facts, protect your private information and use AI to support your learning, not replace it.',
  },
};

export const CONTACT_INFO = {
  email: 'hello@aiworld.example',
  socials: [
    { label: 'X', href: 'https://x.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'YouTube', href: 'https://www.youtube.com' },
  ],
};

export const SEARCH_INDEX = [
  {
    id: 'about-lead',
    section: 'About AI',
    route: '/about',
    title: 'About AI',
    text: `${ABOUT_DATA.lead} what is artificial intelligence definition`.toLowerCase(),
  },
  {
    id: 'about-history',
    section: 'About AI',
    route: '/about',
    title: 'A short history of AI',
    text: `${ABOUT_DATA.timeline.map((t) => `${t.year} ${t.text}`).join(' ')} history timeline turing dartmouth deep blue alphago`.toLowerCase(),
  },
  {
    id: 'about-how',
    section: 'About AI',
    route: '/about',
    title: 'How AI works',
    text: `${ABOUT_DATA.howItWorks.map((s) => `${s.title} ${s.text}`).join(' ')} how ai works data model training prediction`.toLowerCase(),
  },
  ...ABOUT_DATA.types.map((t) => ({
    id: t.id,
    section: 'About AI',
    route: '/about',
    title: t.title,
    text: `${t.title} ${t.description} ${t.keywords}`.toLowerCase(),
  })),
  ...TOOLS_DATA.map((tool) => ({
    id: tool.id,
    section: 'AI Tools',
    route: '/tools',
    title: tool.name,
    text: `${tool.name} ${tool.description} ${tool.keywords}`.toLowerCase(),
  })),
  ...APPLICATIONS_DATA.map((app) => ({
    id: app.id,
    section: 'Applications of AI',
    route: '/apps',
    title: app.title,
    text: `${app.title} ${app.description} ${app.keywords}`.toLowerCase(),
  })),
  ...ML_TABS.map((tab) => ({
    id: tab.id,
    section: 'Machine Learning',
    route: '/ml',
    panelId: tab.id,
    title: tab.title,
    text: `${tab.title} ${tab.description || ''} ${(tab.items || []).join(' ')} ${tab.keywords}`.toLowerCase(),
  })),
  ...FUTURE_DATA.cards.map((card) => ({
    id: card.id,
    section: 'Future of AI',
    route: '/future',
    title: card.title,
    text: `${card.title} ${card.items.join(' ')} ${card.keywords}`.toLowerCase(),
  })),
];
