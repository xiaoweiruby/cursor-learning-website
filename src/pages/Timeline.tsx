import React from 'react';
import { motion } from 'framer-motion';
import Timeline from '../components/Timeline';
import FundingChart from '../components/FundingChart';
import { cursorTimeline, milestones } from '../data/timeline';
import { ArrowRight, TrendingUp, Calendar, Users } from 'lucide-react';

const TimelinePage: React.FC = () => {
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
              Cursor 的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">发展历程</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              从创立到成为全球领先的 AI 代码编辑器，见证 Cursor 的创新之路
            </p>
            <div className="flex items-center justify-center space-x-8 text-white">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">2022 - 2024</span>
              </div>
              <div className="w-1 h-6 bg-white/30" />
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span className="font-semibold">100K+ 用户</span>
              </div>
              <div className="w-1 h-6 bg-white/30" />
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span className="font-semibold">持续创新</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Milestones Section */}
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
              重要 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">里程碑</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              数字见证 Cursor 的成长轨迹
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-500 mb-2">
                  {milestone.metric}
                </div>
                <div className="text-xl font-semibold text-gray-900 mb-2">
                  {milestone.label}
                </div>
                <div className="text-gray-600 text-sm">
                  {milestone.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Chart Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-7xl mx-auto"
          >
            <FundingChart />
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              发展 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">时间线</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              从初创到行业领导者，每一步都是创新的足迹
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <Timeline events={cursorTimeline} />
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              未来 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">愿景</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              我们的目标是让每一位开发者都能享受到 AI 带来的编程乐趣，
              <br className="hidden md:block" />
              让创意和技术完美结合，推动整个软件开发行业的进步。
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  title: '技术创新',
                  description: '持续推进 AI 技术在编程领域的应用，探索更多可能性',
                  icon: '🚀'
                },
                {
                  title: '用户体验',
                  description: '不断优化产品体验，让 AI 编程变得更加直观和高效',
                  icon: '✨'
                },
                {
                  title: '生态建设',
                  description: '构建开放的开发者生态，与社区共同推动行业发展',
                  icon: '🌟'
                }
              ].map((vision, index) => (
                <motion.div
                  key={vision.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl mb-4">{vision.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{vision.title}</h3>
                  <p className="text-gray-600">{vision.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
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
              成为 Cursor 发展历程的一部分
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              加入我们，一起书写 AI 编程的未来篇章
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300 flex items-center space-x-2"
              >
                <span>开始使用 Cursor</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                了解更多功能
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TimelinePage;