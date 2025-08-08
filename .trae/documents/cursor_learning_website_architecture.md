# Cursor学习网站技术架构文档 💻

## 1. Architecture design

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[静态资源CDN]
  B --> D[本地JSON数据]
  
  subgraph "前端层"
    B
    D
  end
  
  subgraph "资源层"
    C
  end
```

## 2. Technology Description

* **前端**: React\@18 + TypeScript + Tailwind CSS + Vite + Framer Motion

* **后端**: 无需后端，纯静态网站

* **数据存储**: 本地JSON文件存储案例和内容数据

* **部署**: Vercel/Netlify 静态部署

## 3. Route definitions

| Route      | Purpose                  |
| ---------- | ------------------------ |
| /          | 首页，展示Cursor概览和核心价值主张     |
| /timeline  | 发展历程页，展示Cursor的发展时间线和里程碑 |
| /features  | 核心功能页，详细介绍Cursor的AI编程功能  |
| /cases     | 案例展示页，展示网页开发和移动端开发的实际案例  |
| /resources | 学习资源页，提供教程、文档和下载链接       |
| /cases/:id | 案例详情页，展示具体案例的详细信息        |

## 4. 数据结构定义

### 4.1 案例数据结构

```typescript
interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'mobile';
  technology: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  images: string[];
  features_used: string[];
  development_time: string;
  code_snippets: {
    language: string;
    code: string;
    description: string;
  }[];
  results: {
    before: string;
    after: string;
    improvement: string;
  };
  author: {
    name: string;
    company: string;
    avatar: string;
  };
  created_at: string;
}
```

### 4.2 功能数据结构

```typescript
interface Feature {
  id: string;
  name: string;
  description: string;
  category: 'ai-completion' | 'code-understanding' | 'natural-editing' | 'collaboration';
  icon: string;
  demo_gif: string;
  benefits: string[];
  use_cases: string[];
}
```

### 4.3 时间线数据结构

```typescript
interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'launch' | 'update' | 'milestone' | 'partnership';
  image?: string;
  link?: string;
}
```

## 5. 组件架构

### 5.1 核心组件

* **Layout组件**: 页面布局、导航栏、页脚

* **Hero组件**: 首页英雄区块，包含动画效果

* **Timeline组件**: 时间线展示组件

* **FeatureCard组件**: 功能特性卡片

* **CaseCard组件**: 案例展示卡片

* **CodeBlock组件**: 代码高亮显示

* **Modal组件**: 模态框，用于案例详情展示

### 5.2 页面组件

* **HomePage**: 首页组件

* **TimelinePage**: 发展历程页面

* **FeaturesPage**: 功能介绍页面

* **CasesPage**: 案例展示页面

* **ResourcesPage**: 学习资源页面

* **CaseDetailPage**: 案例详情页面

## 6. 样式和动画

### 6.1 Tailwind CSS配置

```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f5f5',
          500: '#1a1a1a',
          900: '#000000'
        },
        accent: {
          400: '#007acc',
          500: '#005a99'
        },
        gray: {
          50: '#ffffff',
          100: '#f5f5f5',
          900: '#1a1a1a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'geometric': 'geometric 2s ease-in-out infinite'
      },
      backgroundImage: {
        'gradient-cursor': 'linear-gradient(135deg, #1a1a1a 0%, #007acc 100%)'
      }
    }
  },
  plugins: []
}
```

### 6.2 Framer Motion动画

* 页面切换动画

* 卡片悬停效果

* 滚动触发动画

* 时间线节点动画

* 代码块打字机效果

## 7. 性能优化

### 7.1 代码分割

* 路由级别的代码分割

* 组件懒加载

* 图片懒加载

### 7.2 资源优化

* 图片压缩和WebP格式

* SVG图标优化

* 字体子集化

* CSS和JS压缩

### 7.3 缓存策略

* 静态资源长期缓存

* Service Worker缓存

* CDN加速

## 8. 部署配置

### 8.1 Vercel部署

```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### 8.2 环境变量

* `VITE_APP_TITLE`: 应用标题

* `VITE_API_BASE_URL`: API基础URL（如需要）

* `VITE_GA_TRACKING_ID`: Google Analytics跟踪ID

