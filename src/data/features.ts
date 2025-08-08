import { Brain, Code2, Zap, Users, Shield, Sparkles } from 'lucide-react';

export const cursorFeatures = [
  {
    icon: Brain,
    title: 'AI 智能编程',
    description: '基于最新的大语言模型，提供智能代码补全、生成和优化建议，让编程变得更加高效和智能。',
    features: [
      '智能代码补全和建议',
      '自然语言转代码',
      '代码解释和文档生成',
      '错误检测和修复建议',
      '代码重构和优化'
    ],
    gradient: 'from-blue-500 to-blue-600'
  },
  {
    icon: Code2,
    title: '多语言支持',
    description: '支持主流编程语言和框架，无论你是前端、后端还是全栈开发者，都能找到适合的开发环境。',
    features: [
      'JavaScript/TypeScript 完整支持',
      'Python、Java、C++ 等后端语言',
      'React、Vue、Angular 框架支持',
      'Node.js、Django、Spring 等',
      '数据库和云服务集成'
    ],
    gradient: 'from-green-500 to-green-600'
  },
  {
    icon: Zap,
    title: '极速性能',
    description: '优化的编辑器性能，即使在大型项目中也能保持流畅的编辑体验，让你专注于代码创作。',
    features: [
      '毫秒级响应速度',
      '大文件快速加载',
      '智能内存管理',
      '并行处理优化',
      '实时同步和保存'
    ],
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Users,
    title: '团队协作',
    description: '内置团队协作功能，支持实时共享、代码审查和项目管理，提升团队开发效率。',
    features: [
      '实时代码共享',
      '在线代码审查',
      '团队项目管理',
      '版本控制集成',
      '协作聊天和评论'
    ],
    gradient: 'from-purple-500 to-purple-600'
  },
  {
    icon: Shield,
    title: '安全可靠',
    description: '企业级安全保障，本地优先的数据处理，确保你的代码和数据安全，符合各种合规要求。',
    features: [
      '本地数据处理',
      '端到端加密',
      '企业级权限管理',
      'SOC 2 合规认证',
      '私有部署支持'
    ],
    gradient: 'from-red-500 to-red-600'
  },
  {
    icon: Sparkles,
    title: '智能工作流',
    description: '自动化的开发工作流，从代码生成到测试部署，AI 助手帮你处理重复性工作。',
    features: [
      '自动化测试生成',
      '智能部署建议',
      '代码质量检查',
      '性能优化建议',
      '文档自动生成'
    ],
    gradient: 'from-indigo-500 to-indigo-600'
  }
];

export const coreCapabilities = [
  {
    title: 'Chat 对话编程',
    description: '通过自然语言与 AI 对话，描述你的需求，AI 会帮你生成相应的代码',
    icon: '💬',
    examples: [
      '"创建一个 React 登录组件"',
      '"优化这个函数的性能"',
      '"解释这段代码的作用"'
    ]
  },
  {
    title: 'Composer 项目生成',
    description: '基于项目描述，AI 可以生成完整的项目结构和代码文件',
    icon: '🎼',
    examples: [
      '生成完整的 Todo 应用',
      '创建 API 服务器',
      '构建数据分析脚本'
    ]
  },
  {
    title: 'Tab 智能补全',
    description: '在编写代码时，按 Tab 键获得 AI 驱动的智能代码补全建议',
    icon: '⚡',
    examples: [
      '函数参数自动补全',
      '变量名智能建议',
      '代码模式识别'
    ]
  },
  {
    title: 'Cmd+K 快速编辑',
    description: '选中代码后使用 Cmd+K，通过自然语言描述对代码进行快速修改',
    icon: '⌘',
    examples: [
      '"添加错误处理"',
      '"转换为 TypeScript"',
      '"添加注释说明"'
    ]
  }
];