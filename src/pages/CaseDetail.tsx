import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { allCases } from '../data/cases';
import { ArrowLeft, Clock, Star, Users, Download, Play, Code, BookOpen, CheckCircle, ExternalLink } from 'lucide-react';

const CaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const caseItem = allCases.find(c => c.id === id);

  if (!caseItem) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">案例未找到</h1>
          <p className="text-xl text-gray-600 mb-8">抱歉，您访问的案例不存在</p>
          <button
            onClick={() => navigate('/cases')}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            返回案例列表
          </button>
        </div>
      </div>
    );
  }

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

  const tabs = [
    { id: 'overview', label: '概览', icon: BookOpen },
    { id: 'curriculum', label: '课程大纲', icon: CheckCircle },
    { id: 'code', label: '代码示例', icon: Code },
    { id: 'resources', label: '学习资源', icon: Download }
  ];

  const mockCurriculum = [
    {
      title: '项目环境搭建',
      duration: '30分钟',
      lessons: [
        '开发环境配置',
        '项目初始化',
        '依赖包安装',
        '基础配置文件设置'
      ]
    },
    {
      title: '核心功能开发',
      duration: '3小时',
      lessons: [
        '用户界面设计',
        '数据模型定义',
        '业务逻辑实现',
        '状态管理集成'
      ]
    },
    {
      title: '高级特性实现',
      duration: '2小时',
      lessons: [
        '性能优化技巧',
        '错误处理机制',
        '测试用例编写',
        '部署配置'
      ]
    },
    {
      title: '项目完善与部署',
      duration: '1.5小时',
      lessons: [
        '代码重构优化',
        '文档编写',
        '生产环境部署',
        '监控与维护'
      ]
    }
  ];

  const mockCodeExample = `// React + TypeScript 组件示例
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface UserData {
  id: string;
  name: string;
  email: string;
}

const UserDashboard: React.FC = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('获取用户数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="dashboard-container"
    >
      <h1>用户管理面板</h1>
      <div className="user-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </motion.div>
  );
};

export default UserDashboard;`;

  const mockResources = [
    {
      title: '项目源代码',
      description: '完整的项目源代码，包含所有功能实现',
      type: 'code',
      size: '2.5 MB'
    },
    {
      title: '设计资源包',
      description: 'UI 设计稿、图标、配色方案等设计资源',
      type: 'design',
      size: '15.8 MB'
    },
    {
      title: '开发文档',
      description: '详细的开发文档和 API 说明',
      type: 'docs',
      size: '1.2 MB'
    },
    {
      title: '视频教程',
      description: '配套的视频讲解，深入解析关键技术点',
      type: 'video',
      size: '850 MB'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/cases')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回案例列表</span>
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(caseItem.difficulty)}`}>
                  {caseItem.difficulty}
                </div>
                <div className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                  {caseItem.category}
                </div>
                {caseItem.featured && (
                  <div className="px-3 py-1 bg-accent-100 text-accent-800 rounded-full text-sm font-medium">
                    推荐
                  </div>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {caseItem.title}
              </h1>
              
              <p className="text-xl text-gray-600 mb-6 max-w-3xl">
                {caseItem.description}
              </p>
              
              <div className="flex items-center space-x-6 text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{caseItem.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{caseItem.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{caseItem.students}+ 学员</span>
                </div>
                <div className="text-sm">
                  作者: <span className="font-medium text-gray-700">{caseItem.author}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 lg:mt-0 lg:ml-8">
              <div className="flex flex-col space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 flex items-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>开始学习</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-2"
                >
                  <Download className="w-5 h-5" />
                  <span>下载资源</span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="flex-1">
              {/* Tabs */}
              <div className="border-b border-gray-200 mb-8">
                <nav className="flex space-x-8">
                  {tabs.map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                          activeTab === tab.id
                            ? 'border-primary-500 text-primary-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="bg-white rounded-xl shadow-sm p-8">
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">案例介绍</h3>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {caseItem.description}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        本案例将带你从零开始构建一个完整的项目，涵盖前端开发、后端 API、数据库设计、部署上线等全栈开发流程。
                        通过实际动手操作，你将深入理解现代 Web 开发的最佳实践，掌握行业标准的开发工具和技术栈。
                      </p>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">技术栈</h3>
                      <div className="flex flex-wrap gap-3">
                        {caseItem.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">学习目标</h3>
                      <ul className="space-y-3">
                        {[
                          '掌握现代前端开发框架的核心概念和最佳实践',
                          '学会构建可扩展、可维护的代码架构',
                          '理解前后端分离的开发模式和 API 设计',
                          '掌握数据库设计和优化技巧',
                          '学会使用现代化的开发工具和部署流程'
                        ].map((goal, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600">{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'curriculum' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">课程大纲</h3>
                    {mockCurriculum.map((section, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-xl font-semibold text-gray-900">{section.title}</h4>
                          <span className="text-sm text-gray-500">{section.duration}</span>
                        </div>
                        <ul className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center space-x-3">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-gray-600">{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'code' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">代码示例</h3>
                    <div className="bg-gray-900 rounded-lg p-6 overflow-x-auto">
                      <pre className="text-sm text-gray-300">
                        <code>{mockCodeExample}</code>
                      </pre>
                    </div>
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-blue-800">
                        <strong>提示：</strong> 这只是一个代码片段示例。完整的项目代码包含更多功能模块和最佳实践，
                        请下载完整资源包获取全部代码。
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">学习资源</h3>
                    {mockResources.map((resource, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h4>
                            <p className="text-gray-600 mb-3">{resource.description}</p>
                            <span className="text-sm text-gray-500">文件大小: {resource.size}</span>
                          </div>
                          <button className="ml-4 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2">
                            <Download className="w-4 h-4" />
                            <span>下载</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-80">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">相关案例</h3>
                <div className="space-y-4">
                  {allCases
                    .filter(c => c.id !== caseItem.id && c.category === caseItem.category)
                    .slice(0, 3)
                    .map(relatedCase => (
                      <div key={relatedCase.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                           onClick={() => navigate(`/cases/${relatedCase.id}`)}>
                        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{relatedCase.title}</h4>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>{relatedCase.difficulty}</span>
                          <span>{relatedCase.duration}</span>
                        </div>
                      </div>
                    ))}
                </div>
                
                <div className="mt-8 p-4 bg-gradient-cursor rounded-lg text-center">
                  <h4 className="text-white font-semibold mb-2">需要帮助？</h4>
                  <p className="text-gray-200 text-sm mb-4">加入我们的学习社区</p>
                  <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2 mx-auto">
                    <ExternalLink className="w-4 h-4" />
                    <span>加入社区</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetail;