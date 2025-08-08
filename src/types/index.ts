// 案例数据结构
export interface Case {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: '入门' | '中级' | '高级';
  duration: string;
  rating: number;
  students: number;
  author: string;
  technologies: string[];
  image: string;
  type: 'case' | 'tutorial' | 'practical';
  tags: string[];
  level: string;
  featured: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'mobile' | 'beginner';
  technology: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  images: string[];
  features_used: string[];
  development_time: string;
  code_snippets: CodeSnippet[];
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
  tags?: string[];
  demo_url?: string;
  github_url?: string;
}

// 代码片段结构
export interface CodeSnippet {
  language: string;
  code: string;
  description: string;
  filename?: string;
}

// 功能特性数据结构
export interface Feature {
  id: string;
  name: string;
  description: string;
  category: 'ai-completion' | 'code-understanding' | 'natural-editing' | 'collaboration' | 'privacy';
  icon: string;
  demo_gif?: string;
  benefits: string[];
  use_cases: string[];
  details?: string;
}

// 时间线事件数据结构
export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'launch' | 'update' | 'milestone' | 'partnership';
  image?: string;
  link?: string;
  impact?: string;
}

// Cursor 发展时间线事件数据结构
export interface CursorTimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  achievements?: string[];
  productChanges?: {
    features: string[];
    improvements: string[];
    metrics?: {
      label: string;
      value: string;
    }[];
  };
  userFeedback?: {
    positive: string[];
    negative: string[];
    overall: {
      sentiment: 'positive' | 'mixed' | 'negative';
      summary: string;
    };
  };
}

// 学习资源数据结构
export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: 'tutorial' | 'documentation' | 'video' | 'article' | 'tool';
  category: 'beginner' | 'intermediate' | 'advanced';
  url: string;
  thumbnail?: string;
  duration?: string;
  author?: string;
  tags: string[];
  created_at: string;
}

// 用户评价数据结构
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  featured: boolean;
}

// 导航菜单项结构
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

// 筛选选项结构
export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}

// 搜索结果结构
export interface SearchResult {
  type: 'case' | 'feature' | 'resource';
  id: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
}

// 统计数据结构
export interface Stats {
  total_cases: number;
  web_cases: number;
  mobile_cases: number;
  beginner_cases: number;
  total_users: number;
  efficiency_improvement: string;
}

// API响应结构
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 分页数据结构
export interface PaginatedData<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// 组件Props类型
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// 动画配置类型
export interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string;
  repeat?: number;
}

// 主题配置类型
export interface ThemeConfig {
  mode: 'light' | 'dark';
  primaryColor: string;
  accentColor: string;
}

// 表单数据类型
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  details?: any;
}

// 加载状态类型
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// 排序选项类型
export type SortOption = 'newest' | 'oldest' | 'popular' | 'difficulty';

// 视图模式类型
export type ViewMode = 'grid' | 'list' | 'card';

// 设备类型
export type DeviceType = 'mobile' | 'tablet' | 'desktop';

// 导出所有类型的联合类型
export type ContentType = CaseStudy | Feature | TimelineEvent | LearningResource;