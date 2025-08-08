import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import CaseCard from '../components/CaseCard';
import { allCases, getCasesStats, searchCases, getCasesByCategory, getCasesByDifficulty, getCasesByType } from '../data/cases';
import { Search, Filter, Grid, List, TrendingUp, Users, Star, BookOpen } from 'lucide-react';

const Cases: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedDifficulty, setSelectedDifficulty] = useState('全部');
  const [selectedType, setSelectedType] = useState('全部');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');

  const stats = getCasesStats();

  // 筛选和搜索逻辑
  const filteredCases = useMemo(() => {
    let cases = allCases;

    // 搜索过滤
    if (searchQuery) {
      cases = searchCases(searchQuery);
    }

    // 类别过滤
    if (selectedCategory !== '全部') {
      cases = cases.filter(case_ => case_.category === selectedCategory);
    }

    // 难度过滤
    if (selectedDifficulty !== '全部') {
      cases = cases.filter(case_ => case_.difficulty === selectedDifficulty);
    }

    // 类型过滤
    if (selectedType !== '全部') {
      const type = selectedType === '实战案例' ? 'practical' : 'tutorial';
      cases = cases.filter(case_ => case_.type === type);
    }

    // 排序
    switch (sortBy) {
      case 'rating':
        return cases.sort((a, b) => b.rating - a.rating);
      case 'students':
        return cases.sort((a, b) => b.students - a.students);
      case 'duration':
        return cases.sort((a, b) => {
          const getDuration = (duration: string) => parseInt(duration.replace('小时', ''));
          return getDuration(a.duration) - getDuration(b.duration);
        });
      case 'featured':
      default:
        return cases.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.rating - a.rating;
        });
    }
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedType, sortBy]);

  const categories = ['全部', ...stats.categories];
  const difficulties = ['全部', '入门', '中级', '高级'];
  const types = ['全部', '实战案例', '入门教程'];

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
              学习 <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">案例库</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              {stats.practical} 个实战案例 + {stats.tutorial} 个入门教程，助你掌握 AI 编程技能
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.total}</div>
                <div className="text-gray-200">总案例数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.totalStudents.toLocaleString()}+</div>
                <div className="text-gray-200">学习人数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.averageRating.toFixed(1)}</div>
                <div className="text-gray-200">平均评分</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-300 mb-2">{stats.categories.length}</div>
                <div className="text-gray-200">技术领域</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索案例、技术栈或关键词..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap items-center gap-4">
                {/* Category Filter */}
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Difficulty Filter */}
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {difficulties.map(difficulty => (
                    <option key={difficulty} value={difficulty}>{difficulty}</option>
                  ))}
                </select>

                {/* Type Filter */}
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {types.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="featured">推荐排序</option>
                  <option value="rating">评分最高</option>
                  <option value="students">学习人数</option>
                  <option value="duration">时长最短</option>
                </select>
              </div>

              {/* View Mode */}
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                找到 <span className="font-semibold text-gray-900">{filteredCases.length}</span> 个案例
              </p>
              
              {/* Quick Stats */}
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{filteredCases.filter(c => c.type === 'practical').length} 实战</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4" />
                  <span>{filteredCases.filter(c => c.type === 'tutorial').length} 教程</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{filteredCases.filter(c => c.featured).length} 推荐</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {filteredCases.length > 0 ? (
              <div className={`grid gap-8 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredCases.map((caseItem, index) => (
                  <CaseCard
                    key={caseItem.id}
                    case={caseItem}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">未找到相关案例</h3>
                <p className="text-gray-600 mb-8">尝试调整搜索条件或筛选器</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('全部');
                    setSelectedDifficulty('全部');
                    setSelectedType('全部');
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
              开始你的 AI 编程学习之旅
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              选择适合你的案例，跟随专业导师，掌握前沿技术
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300"
              >
                开始学习
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                了解更多
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Cases;