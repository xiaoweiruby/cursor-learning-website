import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Video, Download, ExternalLink, Search, Filter, Star, Clock, Users, FileText, Code, Zap, Lightbulb } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'tutorial' | 'documentation' | 'tool' | 'video' | 'article';
  category: string;
  difficulty: '入门' | '中级' | '高级';
  duration?: string;
  rating: number;
  downloads: number;
  author: string;
  image: string;
  url: string;
  featured: boolean;
  tags: string[];
}

const Resources: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('全部');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState('全部');

  const resources: Resource[] = [
    {
      id: '1',
      title: 'Cursor 完整使用指南',
      description: '从安装到高级功能，全面掌握 Cursor AI 编程助手的使用技巧和最佳实践。',
      type: 'tutorial',
      category: '工具使用',
      difficulty: '入门',
      duration: '45分钟',
      rating: 4.9,
      downloads: 15420,
      author: 'Cursor Team',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Cursor%20IDE%20interface%20tutorial%2C%20AI%20coding%20assistant%2C%20modern%20code%20editor&image_size=landscape_4_3',
      url: '#',
      featured: true,
      tags: ['Cursor', 'AI编程', '入门指南']
    },
    {
      id: '2',
      title: 'AI 编程最佳实践',
      description: '学习如何高效利用 AI 工具提升编程效率，包含实际案例和经验分享。',
      type: 'article',
      category: 'AI编程',
      difficulty: '中级',
      duration: '30分钟',
      rating: 4.8,
      downloads: 12350,
      author: 'AI Expert',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20programming%20best%20practices%2C%20code%20optimization%2C%20artificial%20intelligence&image_size=landscape_4_3',
      url: '#',
      featured: true,
      tags: ['AI', '最佳实践', '效率提升']
    },
    {
      id: '3',
      title: 'React 18 新特性详解',
      description: '深入了解 React 18 的并发特性、Suspense、自动批处理等新功能。',
      type: 'video',
      category: '前端开发',
      difficulty: '中级',
      duration: '2小时',
      rating: 4.7,
      downloads: 8920,
      author: 'React Master',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=React%2018%20features%20tutorial%2C%20modern%20frontend%20development%2C%20JavaScript%20framework&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['React', '前端', '新特性']
    },
    {
      id: '4',
      title: 'TypeScript 高级类型系统',
      description: '掌握 TypeScript 的高级类型特性，包含泛型、条件类型、映射类型等。',
      type: 'documentation',
      category: '编程语言',
      difficulty: '高级',
      duration: '1.5小时',
      rating: 4.6,
      downloads: 6780,
      author: 'TS Guru',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20advanced%20types%2C%20programming%20language%2C%20type%20system&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['TypeScript', '类型系统', '高级']
    },
    {
      id: '5',
      title: 'Node.js 性能优化指南',
      description: '学习 Node.js 应用的性能优化技巧，包含内存管理、异步优化等。',
      type: 'tutorial',
      category: '后端开发',
      difficulty: '高级',
      duration: '3小时',
      rating: 4.8,
      downloads: 9540,
      author: 'Node Expert',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20performance%20optimization%2C%20backend%20development%2C%20server%20architecture&image_size=landscape_4_3',
      url: '#',
      featured: true,
      tags: ['Node.js', '性能优化', '后端']
    },
    {
      id: '6',
      title: 'Git 协作开发工作流',
      description: '掌握团队协作中的 Git 工作流，包含分支策略、代码审查等。',
      type: 'tutorial',
      category: '开发工具',
      difficulty: '中级',
      duration: '1小时',
      rating: 4.5,
      downloads: 11200,
      author: 'Git Master',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Git%20workflow%20collaboration%2C%20version%20control%2C%20team%20development&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['Git', '协作', '工作流']
    },
    {
      id: '7',
      title: 'Docker 容器化部署',
      description: '学习使用 Docker 进行应用容器化，包含镜像构建、编排等。',
      type: 'video',
      category: 'DevOps',
      difficulty: '中级',
      duration: '2.5小时',
      rating: 4.7,
      downloads: 7890,
      author: 'DevOps Pro',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Docker%20containerization%2C%20deployment%2C%20DevOps%20workflow&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['Docker', '容器化', 'DevOps']
    },
    {
      id: '8',
      title: 'VS Code 插件开发',
      description: '学习开发 VS Code 插件，扩展编辑器功能，提升开发体验。',
      type: 'tutorial',
      category: '工具开发',
      difficulty: '高级',
      duration: '4小时',
      rating: 4.6,
      downloads: 5670,
      author: 'Extension Dev',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=VS%20Code%20extension%20development%2C%20IDE%20customization%2C%20developer%20tools&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['VS Code', '插件开发', '工具']
    },
    {
      id: '9',
      title: 'Web 性能优化实战',
      description: '全面的 Web 性能优化指南，包含加载优化、渲染优化、缓存策略等。',
      type: 'article',
      category: '性能优化',
      difficulty: '高级',
      duration: '2小时',
      rating: 4.9,
      downloads: 13450,
      author: 'Perf Expert',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=web%20performance%20optimization%2C%20speed%20improvement%2C%20website%20analytics&image_size=landscape_4_3',
      url: '#',
      featured: true,
      tags: ['性能优化', 'Web', '实战']
    },
    {
      id: '10',
      title: 'GraphQL API 设计',
      description: '学习 GraphQL API 的设计原则和最佳实践，构建高效的数据查询接口。',
      type: 'documentation',
      category: 'API设计',
      difficulty: '中级',
      duration: '1.5小时',
      rating: 4.4,
      downloads: 6230,
      author: 'API Designer',
      image: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=GraphQL%20API%20design%2C%20data%20query%20interface%2C%20backend%20architecture&image_size=landscape_4_3',
      url: '#',
      featured: false,
      tags: ['GraphQL', 'API', '设计']
    }
  ];

  const types = ['全部', '教程', '文档', '工具', '视频', '文章'];
  const categories = ['全部', ...Array.from(new Set(resources.map(r => r.category)))];
  const difficulties = ['全部', '入门', '中级', '高级'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tutorial':
        return <BookOpen className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'documentation':
        return <FileText className="w-4 h-4" />;
      case 'tool':
        return <Code className="w-4 h-4" />;
      case 'article':
        return <Lightbulb className="w-4 h-4" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tutorial':
        return '教程';
      case 'video':
        return '视频';
      case 'documentation':
        return '文档';
      case 'tool':
        return '工具';
      case 'article':
        return '文章';
      default:
        return type;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '入门':
        return 'bg-green-100 text-green-800 border-green-200';
      case '中级':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case '高级':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = !searchQuery || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = selectedType === '全部' || getTypeLabel(resource.type) === selectedType;
    const matchesCategory = selectedCategory === '全部' || resource.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === '全部' || resource.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesType && matchesCategory && matchesDifficulty;
  });

  const featuredResources = resources.filter(r => r.featured);
  const stats = {
    total: resources.length,
    totalDownloads: resources.reduce((sum, r) => sum + r.downloads, 0),
    averageRating: resources.reduce((sum, r) => sum + r.rating, 0) / resources.length,
    categories: categories.length - 1
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-cursor">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              学习 <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">资源库</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              精选的教程、文档、工具和视频资源，助你快速掌握现代开发技能
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.total}</div>
                <div className="text-gray-200">总资源数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.totalDownloads.toLocaleString()}+</div>
                <div className="text-gray-200">下载次数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.averageRating.toFixed(1)}</div>
                <div className="text-gray-200">平均评分</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.categories}</div>
                <div className="text-gray-200">技术领域</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Resources */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              精选 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">资源</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              编辑精选的高质量学习资源
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                      {getTypeIcon(resource.type)}
                      <span>{getTypeLabel(resource.type)}</span>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(resource.difficulty)}`}>
                      {resource.difficulty}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                    {resource.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      {resource.duration && (
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{resource.duration}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>{resource.downloads}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      作者: <span className="font-medium text-gray-700">{resource.author}</span>
                    </div>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-1 text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-300"
                    >
                      <span>查看</span>
                      <ExternalLink className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索资源、技术栈或关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                找到 <span className="font-semibold text-gray-900">{filteredResources.length}</span> 个资源
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Resources */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {filteredResources.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: (index % 9) * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={resource.image}
                        alt={resource.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      
                      <div className="absolute top-4 left-4">
                        <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                          {getTypeIcon(resource.type)}
                          <span>{getTypeLabel(resource.type)}</span>
                        </div>
                      </div>

                      <div className="absolute top-4 right-4">
                        <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(resource.difficulty)}`}>
                          {resource.difficulty}
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                        {resource.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                        {resource.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {resource.tags.slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-4">
                          {resource.duration && (
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{resource.duration}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span>{resource.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Download className="w-4 h-4" />
                            <span>{resource.downloads}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          作者: <span className="font-medium text-gray-700">{resource.author}</span>
                        </div>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center space-x-1 text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-300"
                        >
                          <span>查看</span>
                          <ExternalLink className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">未找到相关资源</h3>
                <p className="text-gray-600 mb-8">尝试调整搜索条件或筛选器</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedType('全部');
                    setSelectedCategory('全部');
                    setSelectedDifficulty('全部');
                  }}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  清除所有筛选
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-cursor">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              持续学习，不断进步
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              订阅我们的资源更新，第一时间获取最新的学习资料
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300"
              >
                订阅更新
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                加入社区
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Resources;