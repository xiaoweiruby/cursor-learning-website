import React from 'react';
import { motion } from 'framer-motion';
import FeatureCard from '../components/FeatureCard';
import { cursorFeatures, coreCapabilities } from '../data/features';
import { ArrowRight, Play, Download } from 'lucide-react';

const Features: React.FC = () => {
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
              强大的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-300">AI 功能</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              探索 Cursor 的核心功能，了解 AI 如何革命性地改变你的编程体验
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>免费试用</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>观看演示</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities */}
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
              四大核心 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">AI 能力</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cursor 的四个核心 AI 功能，让你的编程效率提升 300%
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {coreCapabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="text-4xl mb-4">{capability.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{capability.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{capability.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-800 mb-3">使用示例：</h4>
                  {capability.examples.map((example, exampleIndex) => (
                    <div key={exampleIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 rounded-full bg-primary-400 mr-3 flex-shrink-0" />
                      <span>{example}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features */}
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
              全面的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">功能特性</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              从 AI 智能编程到团队协作，Cursor 为现代开发者提供完整的解决方案
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cursorFeatures.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                features={feature.features}
                gradient={feature.gradient}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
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
              为什么选择 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">Cursor</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              与传统编辑器相比，Cursor 在 AI 辅助编程方面具有显著优势
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500 mb-2">传统编辑器</div>
                  <ul className="space-y-2 text-gray-600">
                    <li>手动编写所有代码</li>
                    <li>依赖插件和扩展</li>
                    <li>需要查阅大量文档</li>
                    <li>调试耗时较长</li>
                    <li>重复性工作较多</li>
                  </ul>
                </div>
                
                <div className="flex items-center justify-center">
                  <div className="text-4xl">→</div>
                </div>
                
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-500 mb-2">Cursor AI</div>
                  <ul className="space-y-2 text-gray-600">
                    <li>AI 智能代码生成</li>
                    <li>内置 AI 助手</li>
                    <li>自动文档和解释</li>
                    <li>智能错误检测</li>
                    <li>自动化工作流</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 text-center">
                <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl font-semibold">
                  <span>效率提升</span>
                  <span className="text-2xl font-bold">300%</span>
                </div>
              </div>
            </div>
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
              准备体验 AI 编程的强大功能？
            </h2>
            <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">
              立即下载 Cursor，开始你的 AI 辅助编程之旅
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent-400 hover:bg-accent-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-cursor-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>免费下载</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                查看案例
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Features;