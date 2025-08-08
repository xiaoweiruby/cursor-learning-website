import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Trophy, Star } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: '58+ 实战案例',
      description: '从简单项目到复杂应用，涵盖前端、后端、移动端等多个领域的完整案例',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: '18+ 入门教程',
      description: '零基础友好的教学案例，每个案例都有详细步骤和预期学习时间',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Trophy,
      title: 'AI 编程技能',
      description: '掌握 Cursor 的核心功能，学会与 AI 协作编程，提升开发效率',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Star,
      title: '实时更新',
      description: '跟随 Cursor 最新版本更新，确保学习内容始终保持前沿性',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const testimonials = [
    {
      name: '张开发',
      role: '前端工程师',
      company: '某互联网公司',
      content: '通过这个网站学习 Cursor，我的开发效率提升了 3 倍！AI 辅助编程真的太强大了。',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20male%20asian&image_size=square'
    },
    {
      name: '李程序',
      role: '全栈开发者',
      company: '创业公司',
      content: '案例非常实用，从零基础到能独立完成项目，这里的教程质量很高。',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20female%20asian&image_size=square'
    },
    {
      name: '王架构',
      role: '技术总监',
      company: '大型企业',
      content: '推荐给团队使用，Cursor 的学习曲线很平缓，团队整体技能得到了显著提升。',
      avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20developer%20avatar%20male%20asian%20senior&image_size=square'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Features Section */}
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
              为什么选择我们的
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400"> 学习平台</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              专业、系统、实用的 Cursor 学习资源，帮助你快速掌握 AI 编程技能
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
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
              快速开始你的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">AI 编程</span> 之旅
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              三个简单步骤，开启高效的 AI 辅助开发体验
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: '01',
                title: '下载安装 Cursor',
                description: '访问官网下载最新版本的 Cursor 编辑器，支持 Windows、macOS 和 Linux',
                action: '立即下载'
              },
              {
                step: '02',
                title: '选择学习路径',
                description: '根据你的技能水平选择入门教程或实战案例，制定个性化学习计划',
                action: '浏览案例'
              },
              {
                step: '03',
                title: '开始实践编程',
                description: '跟随教程一步步实践，在实际项目中掌握 AI 辅助编程技巧',
                action: '开始学习'
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
                  <div className="text-6xl font-bold text-primary-100 mb-4">{item.step}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{item.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center space-x-2 text-primary-500 hover:text-primary-600 font-semibold group"
                  >
                    <span>{item.action}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-primary-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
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
              用户 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">真实反馈</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自全球开发者的学习体验分享
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role} · {testimonial.company}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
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
              准备好开始你的 AI 编程之旅了吗？
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              加入数万名开发者，一起探索 AI 辅助编程的无限可能
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300 flex items-center space-x-2"
              >
                <BookOpen className="w-5 h-5" />
                <span>开始学习</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                浏览案例
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;