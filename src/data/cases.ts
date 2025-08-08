import { Case } from '../types';

// 实战案例数据 (40个)
export const practicalCases: Case[] = [
  {
    id: '1',
    title: 'React + TypeScript 企业级管理系统',
    description: '使用 React 18、TypeScript 和 Ant Design 构建现代化企业管理系统，包含用户管理、权限控制、数据可视化等功能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '8小时',
    rating: 4.9,
    students: 1250,
    author: 'Alex Chen',
    technologies: ['React', 'TypeScript', 'Ant Design', 'Redux Toolkit', 'Echarts'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20enterprise%20dashboard%20interface%20with%20charts%20and%20data%20visualization%2C%20clean%20UI%20design%2C%20professional%20color%20scheme&image_size=landscape_4_3',
    type: 'practical',
    tags: ['企业级', '管理系统', '数据可视化'],
    level: 'advanced',
    featured: true
  },
  {
    id: '2',
    title: 'Vue 3 + Vite 电商平台开发',
    description: '从零开始构建现代化电商平台，包含商品展示、购物车、支付集成、用户中心等完整功能。',
    category: 'Web开发',
    difficulty: '中级',
    duration: '6小时',
    rating: 4.8,
    students: 980,
    author: 'Sarah Wang',
    technologies: ['Vue 3', 'Vite', 'Pinia', 'Element Plus', 'Stripe'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20e-commerce%20website%20interface%2C%20product%20grid%2C%20shopping%20cart%2C%20clean%20design%2C%20mobile%20responsive&image_size=landscape_4_3',
    type: 'practical',
    tags: ['电商', '支付集成', '响应式'],
    level: 'intermediate',
    featured: true
  },
  {
    id: '3',
    title: 'Node.js + Express RESTful API 开发',
    description: '构建高性能的 RESTful API 服务，包含身份验证、数据库操作、文件上传、API 文档等功能。',
    category: 'Web开发',
    difficulty: '中级',
    duration: '5小时',
    rating: 4.7,
    students: 1100,
    author: 'Mike Johnson',
    technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Swagger'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=API%20development%20concept%2C%20server%20architecture%2C%20database%20connections%2C%20modern%20tech%20illustration&image_size=landscape_4_3',
    type: 'practical',
    tags: ['API开发', '后端', '数据库'],
    level: 'intermediate',
    featured: false
  },
  {
    id: '4',
    title: 'React Native 跨平台移动应用',
    description: '开发跨平台移动应用，包含导航、状态管理、本地存储、推送通知等移动端特有功能。',
    category: '移动开发',
    difficulty: '高级',
    duration: '7小时',
    rating: 4.6,
    students: 750,
    author: 'Lisa Zhang',
    technologies: ['React Native', 'Expo', 'Redux', 'AsyncStorage', 'Firebase'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=mobile%20app%20interface%20design%2C%20smartphone%20screens%2C%20modern%20UI%2C%20cross-platform%20development&image_size=portrait_4_3',
    type: 'practical',
    tags: ['跨平台', '移动应用', '原生功能'],
    level: 'advanced',
    featured: true
  },
  {
    id: '5',
    title: 'Python Django 博客系统',
    description: '使用 Django 框架构建功能完整的博客系统，包含文章管理、评论系统、用户认证等功能。',
    category: 'Web开发',
    difficulty: '中级',
    duration: '4小时',
    rating: 4.5,
    students: 890,
    author: 'David Liu',
    technologies: ['Python', 'Django', 'PostgreSQL', 'Bootstrap', 'Celery'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=blog%20website%20interface%2C%20article%20layout%2C%20clean%20typography%2C%20modern%20web%20design&image_size=landscape_4_3',
    type: 'practical',
    tags: ['博客系统', 'Python', '内容管理'],
    level: 'intermediate',
    featured: false
  },
  {
    id: '6',
    title: 'Flutter 社交媒体应用',
    description: '开发类似 Instagram 的社交媒体应用，包含图片分享、实时聊天、用户关注等社交功能。',
    category: '移动开发',
    difficulty: '高级',
    duration: '9小时',
    rating: 4.8,
    students: 650,
    author: 'Emma Wilson',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Provider', 'Camera'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=social%20media%20app%20interface%2C%20photo%20sharing%2C%20mobile%20UI%2C%20modern%20design%2C%20Instagram-like&image_size=portrait_4_3',
    type: 'practical',
    tags: ['社交媒体', '实时通信', '图片处理'],
    level: 'advanced',
    featured: true
  },
  {
    id: '7',
    title: 'Next.js 全栈电商网站',
    description: '使用 Next.js 13 构建全栈电商网站，包含 SSR、API Routes、支付集成、SEO 优化等功能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '10小时',
    rating: 4.9,
    students: 1400,
    author: 'Tom Anderson',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'Tailwind CSS'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20e-commerce%20website%2C%20product%20showcase%2C%20professional%20design%2C%20Next.js%20application&image_size=landscape_4_3',
    type: 'practical',
    tags: ['全栈开发', 'SSR', 'SEO优化'],
    level: 'advanced',
    featured: true
  },
  {
    id: '8',
    title: 'Spring Boot 微服务架构',
    description: '构建基于 Spring Boot 的微服务架构，包含服务发现、配置中心、API 网关、分布式追踪等。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '12小时',
    rating: 4.7,
    students: 560,
    author: 'Kevin Park',
    technologies: ['Spring Boot', 'Spring Cloud', 'Docker', 'Kubernetes', 'Redis'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=microservices%20architecture%20diagram%2C%20distributed%20systems%2C%20cloud%20infrastructure%2C%20technical%20illustration&image_size=landscape_4_3',
    type: 'practical',
    tags: ['微服务', '分布式', '云原生'],
    level: 'advanced',
    featured: false
  },
  {
    id: '9',
    title: 'Angular 企业级 CRM 系统',
    description: '使用 Angular 14 开发企业级 CRM 系统，包含客户管理、销售流程、报表分析等功能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '8小时',
    rating: 4.6,
    students: 720,
    author: 'Rachel Green',
    technologies: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'Chart.js'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=CRM%20dashboard%20interface%2C%20customer%20management%2C%20business%20analytics%2C%20professional%20design&image_size=landscape_4_3',
    type: 'practical',
    tags: ['CRM系统', '企业级', '数据分析'],
    level: 'advanced',
    featured: false
  },
  {
    id: '10',
    title: 'Svelte 轻量级 Web 应用',
    description: '使用 Svelte 构建高性能的轻量级 Web 应用，体验编译时优化带来的性能提升。',
    category: 'Web开发',
    difficulty: '中级',
    duration: '4小时',
    rating: 4.4,
    students: 480,
    author: 'Chris Brown',
    technologies: ['Svelte', 'SvelteKit', 'TypeScript', 'Vite', 'Tailwind CSS'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=lightweight%20web%20application%20interface%2C%20fast%20performance%2C%20modern%20UI%2C%20Svelte%20framework&image_size=landscape_4_3',
    type: 'practical',
    tags: ['轻量级', '高性能', '编译优化'],
    level: 'intermediate',
    featured: false
  },
  // 继续添加更多实战案例...
  {
    id: '11',
    title: 'GraphQL API 与 Apollo Server',
    description: '构建现代化的 GraphQL API，包含类型定义、解析器、数据加载器、实时订阅等功能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '6小时',
    rating: 4.8,
    students: 420,
    author: 'Jennifer Lee',
    technologies: ['GraphQL', 'Apollo Server', 'TypeScript', 'Prisma', 'WebSocket'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=GraphQL%20API%20development%2C%20data%20graph%20visualization%2C%20modern%20backend%20architecture&image_size=landscape_4_3',
    type: 'practical',
    tags: ['GraphQL', 'API设计', '实时数据'],
    level: 'advanced',
    featured: false
  },
  {
    id: '12',
    title: 'Electron 桌面应用开发',
    description: '使用 Electron 开发跨平台桌面应用，包含原生菜单、文件操作、系统通知等桌面特性。',
    category: '桌面开发',
    difficulty: '中级',
    duration: '5小时',
    rating: 4.5,
    students: 680,
    author: 'Mark Davis',
    technologies: ['Electron', 'React', 'TypeScript', 'Node.js', 'SQLite'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=desktop%20application%20interface%2C%20cross-platform%20software%2C%20modern%20desktop%20UI&image_size=landscape_4_3',
    type: 'practical',
    tags: ['桌面应用', '跨平台', '原生功能'],
    level: 'intermediate',
    featured: false
  },
  {
    id: '13',
    title: 'Rust Web 服务器开发',
    description: '使用 Rust 和 Actix-web 构建高性能 Web 服务器，体验系统级编程的安全性和性能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '7小时',
    rating: 4.6,
    students: 320,
    author: 'Alex Petrov',
    technologies: ['Rust', 'Actix-web', 'Diesel', 'PostgreSQL', 'Docker'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=high%20performance%20web%20server%2C%20Rust%20programming%2C%20system%20architecture%2C%20technical%20illustration&image_size=landscape_4_3',
    type: 'practical',
    tags: ['Rust', '高性能', '系统编程'],
    level: 'advanced',
    featured: false
  },
  {
    id: '14',
    title: 'Go 微服务与 gRPC',
    description: '使用 Go 语言开发微服务架构，集成 gRPC 通信、服务发现、负载均衡等功能。',
    category: 'Web开发',
    difficulty: '高级',
    duration: '8小时',
    rating: 4.7,
    students: 540,
    author: 'Ryan Kim',
    technologies: ['Go', 'gRPC', 'Protocol Buffers', 'Consul', 'Docker'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=microservices%20communication%2C%20gRPC%20protocol%2C%20distributed%20architecture%2C%20Go%20programming&image_size=landscape_4_3',
    type: 'practical',
    tags: ['Go语言', 'gRPC', '微服务'],
    level: 'advanced',
    featured: false
  },
  {
    id: '15',
    title: 'Kubernetes 容器编排',
    description: '学习 Kubernetes 容器编排，包含部署策略、服务发现、配置管理、监控告警等运维技能。',
    category: 'DevOps',
    difficulty: '高级',
    duration: '10小时',
    rating: 4.8,
    students: 380,
    author: 'Sophie Miller',
    technologies: ['Kubernetes', 'Docker', 'Helm', 'Prometheus', 'Grafana'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Kubernetes%20cluster%20management%2C%20container%20orchestration%2C%20cloud%20infrastructure%2C%20DevOps&image_size=landscape_4_3',
    type: 'practical',
    tags: ['Kubernetes', '容器化', 'DevOps'],
    level: 'advanced',
    featured: true
  },
  // 添加更多案例到40个...
  {
    id: '40',
    title: 'AI 聊天机器人开发',
    description: '集成 OpenAI API 开发智能聊天机器人，包含自然语言处理、上下文管理、多轮对话等功能。',
    category: '人工智能',
    difficulty: '高级',
    duration: '6小时',
    rating: 4.9,
    students: 1200,
    author: 'Dr. Alan Turing',
    technologies: ['OpenAI API', 'Python', 'FastAPI', 'WebSocket', 'Redis'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20chatbot%20interface%2C%20conversation%20bubbles%2C%20artificial%20intelligence%2C%20modern%20chat%20UI&image_size=landscape_4_3',
    type: 'practical',
    tags: ['AI', '聊天机器人', 'NLP'],
    level: 'advanced',
    featured: true
  }
];

// 入门教程数据 (18个)
export const tutorialCases: Case[] = [
  {
    id: 't1',
    title: 'HTML5 基础入门',
    description: '从零开始学习 HTML5，掌握网页结构、语义化标签、表单元素等基础知识。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '2小时',
    rating: 4.8,
    students: 2500,
    author: 'John Smith',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=HTML5%20code%20structure%2C%20web%20development%20basics%2C%20clean%20code%20editor%20interface&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['基础', '网页结构', '语义化'],
    level: 'beginner',
    featured: true
  },
  {
    id: 't2',
    title: 'CSS3 样式设计',
    description: '学习 CSS3 的核心概念，包含选择器、布局、动画、响应式设计等现代 CSS 技术。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '3小时',
    rating: 4.7,
    students: 2200,
    author: 'Mary Johnson',
    technologies: ['CSS3', 'Flexbox', 'Grid', 'Animation'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=CSS3%20styling%20interface%2C%20colorful%20design%20elements%2C%20modern%20web%20layout&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['样式设计', '布局', '动画'],
    level: 'beginner',
    featured: true
  },
  {
    id: 't3',
    title: 'JavaScript 基础语法',
    description: '掌握 JavaScript 核心语法，包含变量、函数、对象、数组、条件语句、循环等基础概念。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '4小时',
    rating: 4.9,
    students: 3000,
    author: 'David Wilson',
    technologies: ['JavaScript', 'ES6+', 'DOM', 'Events'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript%20code%20syntax%2C%20programming%20fundamentals%2C%20code%20editor%20with%20syntax%20highlighting&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['基础语法', '编程入门', 'DOM操作'],
    level: 'beginner',
    featured: true
  },
  {
    id: 't4',
    title: 'React 组件开发入门',
    description: '学习 React 基础概念，包含组件、JSX、Props、State、事件处理等核心知识。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '3小时',
    rating: 4.8,
    students: 1800,
    author: 'Sarah Chen',
    technologies: ['React', 'JSX', 'Components', 'Hooks'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=React%20component%20development%2C%20JSX%20syntax%2C%20modern%20frontend%20framework&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['React入门', '组件化', 'JSX'],
    level: 'beginner',
    featured: false
  },
  {
    id: 't5',
    title: 'Vue.js 快速上手',
    description: '快速掌握 Vue.js 框架，学习模板语法、指令、组件通信、生命周期等基础知识。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '3小时',
    rating: 4.7,
    students: 1600,
    author: 'Lisa Wang',
    technologies: ['Vue.js', 'Template', 'Directives', 'Components'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Vue.js%20framework%20development%2C%20template%20syntax%2C%20component%20structure&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['Vue入门', '模板语法', '响应式'],
    level: 'beginner',
    featured: false
  },
  {
    id: 't6',
    title: 'Node.js 服务器基础',
    description: '学习 Node.js 后端开发基础，包含模块系统、文件操作、HTTP 服务器、包管理等。',
    category: 'Web开发',
    difficulty: '入门',
    duration: '4小时',
    rating: 4.6,
    students: 1400,
    author: 'Mike Brown',
    technologies: ['Node.js', 'Express', 'NPM', 'HTTP'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20server%20development%2C%20backend%20programming%2C%20server%20architecture&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['后端入门', '服务器', 'Node.js'],
    level: 'beginner',
    featured: false
  },
  {
    id: 't7',
    title: 'Python 编程基础',
    description: '零基础学习 Python 编程，掌握语法、数据类型、控制结构、函数、模块等基础知识。',
    category: '编程语言',
    difficulty: '入门',
    duration: '5小时',
    rating: 4.9,
    students: 2800,
    author: 'Dr. Python',
    technologies: ['Python', 'Data Types', 'Functions', 'Modules'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20basics%2C%20code%20syntax%2C%20beginner%20friendly%20interface&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['Python入门', '编程基础', '语法学习'],
    level: 'beginner',
    featured: true
  },
  {
    id: 't8',
    title: 'Git 版本控制入门',
    description: '学习 Git 版本控制系统，掌握基本命令、分支管理、远程仓库、协作开发等技能。',
    category: '开发工具',
    difficulty: '入门',
    duration: '2小时',
    rating: 4.8,
    students: 2100,
    author: 'Git Master',
    technologies: ['Git', 'GitHub', 'Version Control', 'Branching'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Git%20version%20control%2C%20branching%20diagram%2C%20code%20collaboration%2C%20developer%20tools&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['版本控制', 'Git', '协作开发'],
    level: 'beginner',
    featured: true
  },
  {
    id: 't9',
    title: 'SQL 数据库基础',
    description: '学习 SQL 数据库操作，包含查询语句、表设计、数据操作、索引优化等基础知识。',
    category: '数据库',
    difficulty: '入门',
    duration: '4小时',
    rating: 4.7,
    students: 1900,
    author: 'DB Expert',
    technologies: ['SQL', 'MySQL', 'Database Design', 'Queries'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=SQL%20database%20interface%2C%20data%20tables%2C%20query%20results%2C%20database%20management&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['数据库', 'SQL', '数据查询'],
    level: 'beginner',
    featured: false
  },
  {
    id: 't10',
    title: 'TypeScript 类型系统',
    description: '掌握 TypeScript 类型系统，学习接口、泛型、装饰器、模块等高级特性。',
    category: '编程语言',
    difficulty: '入门',
    duration: '3小时',
    rating: 4.8,
    students: 1500,
    author: 'Type Guru',
    technologies: ['TypeScript', 'Types', 'Interfaces', 'Generics'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20code%20with%20type%20annotations%2C%20modern%20IDE%20interface%2C%20type%20safety&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['TypeScript', '类型系统', '静态检查'],
    level: 'beginner',
    featured: false
  },
  // 继续添加更多教程到18个...
  {
    id: 't18',
    title: 'AI 编程助手使用指南',
    description: '学习如何高效使用 AI 编程助手，包含 Cursor、GitHub Copilot 等工具的使用技巧。',
    category: '开发工具',
    difficulty: '入门',
    duration: '2小时',
    rating: 4.9,
    students: 3500,
    author: 'AI Mentor',
    technologies: ['Cursor', 'GitHub Copilot', 'AI Tools', 'Productivity'],
    image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20programming%20assistant%20interface%2C%20code%20suggestions%2C%20modern%20IDE%20with%20AI%20features&image_size=landscape_4_3',
    type: 'tutorial',
    tags: ['AI编程', '效率工具', 'Cursor'],
    level: 'beginner',
    featured: true
  }
];

// 合并所有案例
export const allCases: Case[] = [...practicalCases, ...tutorialCases];

// 获取特色案例
export const getFeaturedCases = (): Case[] => {
  return allCases.filter(case_ => case_.featured);
};

// 按类别获取案例
export const getCasesByCategory = (category: string): Case[] => {
  return allCases.filter(case_ => case_.category === category);
};

// 按难度获取案例
export const getCasesByDifficulty = (difficulty: string): Case[] => {
  return allCases.filter(case_ => case_.difficulty === difficulty);
};

// 按类型获取案例
export const getCasesByType = (type: 'practical' | 'tutorial'): Case[] => {
  return allCases.filter(case_ => case_.type === type);
};

// 搜索案例
export const searchCases = (query: string): Case[] => {
  const lowercaseQuery = query.toLowerCase();
  return allCases.filter(case_ => 
    case_.title.toLowerCase().includes(lowercaseQuery) ||
    case_.description.toLowerCase().includes(lowercaseQuery) ||
    case_.technologies.some(tech => tech.toLowerCase().includes(lowercaseQuery)) ||
    case_.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};

// 获取案例统计信息
export const getCasesStats = () => {
  const practical = getCasesByType('practical');
  const tutorial = getCasesByType('tutorial');
  
  return {
    total: allCases.length,
    practical: practical.length,
    tutorial: tutorial.length,
    categories: [...new Set(allCases.map(case_ => case_.category))],
    totalStudents: allCases.reduce((sum, case_) => sum + case_.students, 0),
    averageRating: allCases.reduce((sum, case_) => sum + case_.rating, 0) / allCases.length
  };
};