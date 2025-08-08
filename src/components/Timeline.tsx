import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, MessageSquare, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { CursorTimelineEvent } from '../types';

interface TimelineProps {
  events: CursorTimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const getSentimentIcon = (sentiment: 'positive' | 'mixed' | 'negative') => {
    switch (sentiment) {
      case 'positive':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'mixed':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'negative':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <MessageSquare className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="relative max-w-7xl mx-auto">
      {/* Central Timeline Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-400 via-accent-400 to-primary-400 rounded-full" />
      
      {/* Timeline Events */}
      <div className="space-y-16">
        {events.map((event, index) => (
          <motion.div
            key={event.year}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
          >
            {/* Timeline Node */}
            <div className="absolute left-1/2 top-8 transform -translate-x-1/2 z-20">
              <motion.div
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.3 }}
                className={`w-16 h-16 rounded-full bg-gradient-to-r ${event.color} flex items-center justify-center shadow-lg border-4 border-white`}
              >
                <event.icon className="w-8 h-8 text-white" />
              </motion.div>
            </div>
            
            {/* Left Side - Development History */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
              className="lg:pr-12"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                {/* Year Badge */}
                <div className={`inline-flex items-center space-x-2 bg-gradient-to-r ${event.color} text-white px-4 py-2 rounded-full text-sm font-semibold mb-4`}>
                  <Calendar className="w-4 h-4" />
                  <span>{event.year}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h3>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed mb-6">{event.description}</p>
                
                {/* Achievements */}
                {event.achievements && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      主要成就
                    </h4>
                    {event.achievements.map((achievement, achievementIndex) => (
                      <motion.div
                        key={achievementIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 + achievementIndex * 0.05 }}
                        className="flex items-center text-sm text-gray-700"
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${event.color} mr-3 flex-shrink-0`} />
                        <span>{achievement}</span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
            
            {/* Right Side - Product Changes & User Feedback */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
              className="lg:pl-12 space-y-6"
            >
              {/* Product Changes */}
              {event.productChanges && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                    产品改变
                  </h4>
                  
                  {/* Features */}
                  {event.productChanges.features && (
                    <div className="mb-4">
                      <h5 className="text-sm font-medium text-gray-700 mb-2">新功能：</h5>
                      <div className="space-y-1">
                        {event.productChanges.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Improvements */}
                  {event.productChanges.improvements && (
                    <div className="mb-4">
                      <h5 className="text-sm font-medium text-gray-700 mb-2">改进：</h5>
                      <div className="space-y-1">
                        {event.productChanges.improvements.map((improvement, idx) => (
                          <div key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 flex-shrink-0" />
                            <span>{improvement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Metrics */}
                  {event.productChanges.metrics && (
                    <div className="grid grid-cols-2 gap-3">
                      {event.productChanges.metrics.map((metric, idx) => (
                        <div key={idx} className="bg-white rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-blue-600">{metric.value}</div>
                          <div className="text-xs text-gray-500">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              {/* User Feedback */}
              {event.userFeedback && (
                <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-gray-600" />
                    用户评价
                  </h4>
                  
                  {/* Overall Sentiment */}
                  <div className="mb-4 p-3 bg-white rounded-lg border">
                    <div className="flex items-center mb-2">
                      {getSentimentIcon(event.userFeedback.overall.sentiment)}
                      <span className="ml-2 text-sm font-medium text-gray-700">整体评价</span>
                    </div>
                    <p className="text-sm text-gray-600">{event.userFeedback.overall.summary}</p>
                  </div>
                  
                  {/* Positive Feedback */}
                  {event.userFeedback.positive && event.userFeedback.positive.length > 0 && (
                    <div className="mb-3">
                      <h5 className="text-sm font-medium text-green-700 mb-2 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        正面反馈
                      </h5>
                      <div className="space-y-1">
                        {event.userFeedback.positive.slice(0, 2).map((feedback, idx) => (
                          <div key={idx} className="text-xs text-gray-600 pl-2 border-l-2 border-green-200">
                            "{feedback}"
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Negative Feedback */}
                  {event.userFeedback.negative && event.userFeedback.negative.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-red-700 mb-2 flex items-center">
                        <XCircle className="w-4 h-4 mr-1" />
                        负面反馈
                      </h5>
                      <div className="space-y-1">
                        {event.userFeedback.negative.slice(0, 2).map((feedback, idx) => (
                          <div key={idx} className="text-xs text-gray-600 pl-2 border-l-2 border-red-200">
                            "{feedback}"
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>
      
      {/* Timeline End */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: events.length * 0.1 }}
        className="relative flex justify-center mt-16"
      >
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent-400 to-accent-500 flex items-center justify-center shadow-lg border-2 border-white">
            <Calendar className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="text-center mt-12">
          <p className="text-gray-500 font-medium">持续创新中...</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Timeline;