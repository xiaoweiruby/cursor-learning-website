import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Heart, 
  Zap, 
  Globe, 
  Award,
  Mail,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  skills: string[];
  social: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
}

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: '张明',
    role: '创始人 & CEO',
    avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20chinese%20male%20tech%20entrepreneur%20with%20glasses%2C%20confident%20smile%2C%20modern%20office%20background%2C%20high%20quality%20headshot&image_size=square',
    bio: '前Google工程师，专注于AI编程工具开发，拥有10年软件开发经验。致力于让编程变得更加智能和高效。',
    skills: ['AI/ML', 'Full Stack', 'Product Strategy', 'Team Leadership'],
    social: {
      github: 'https://github.com/zhangming',
      twitter: 'https://twitter.com/zhangming',
      linkedin: 'https://linkedin.com/in/zhangming',
      email: 'zhang@cursor.com'
    }
  },
  {
    id: '2',
    name: '李雪',
    role: 'CTO & 技术负责人',
    avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20chinese%20female%20tech%20leader%2C%20confident%20expression%2C%20modern%20tech%20office%20background%2C%20high%20quality%20headshot&image_size=square',
    bio: '前微软资深工程师，AI领域专家，主导了Cursor核心AI引擎的设计与开发。在机器学习和自然语言处理方面有深厚造诣。',
    skills: ['AI Engineering', 'System Architecture', 'Machine Learning', 'NLP'],
    social: {
      github: 'https://github.com/lixue',
      linkedin: 'https://linkedin.com/in/lixue',
      email: 'li@cursor.com'
    }
  },
  {
    id: '3',
    name: '王浩',
    role: '产品总监',
    avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20chinese%20male%20product%20manager%2C%20friendly%20smile%2C%20modern%20office%20background%2C%20high%20quality%20headshot&image_size=square',
    bio: '前阿里巴巴产品经理，专注于开发者工具产品设计。深度理解开发者需求，致力于打造最佳用户体验。',
    skills: ['Product Design', 'User Research', 'Data Analysis', 'Agile'],
    social: {
      twitter: 'https://twitter.com/wanghao',
      linkedin: 'https://linkedin.com/in/wanghao',
      email: 'wang@cursor.com'
    }
  },
  {
    id: '4',
    name: '陈佳',
    role: '设计总监',
    avatar: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20a%20young%20chinese%20female%20designer%2C%20creative%20expression%2C%20modern%20design%20studio%20background%2C%20high%20quality%20headshot&image_size=square',
    bio: '前腾讯资深设计师，专注于界面设计和用户体验。擅长将复杂的技术概念转化为直观易用的界面设计。',
    skills: ['UI/UX Design', 'Visual Design', 'Prototyping', 'Design Systems'],
    social: {
      github: 'https://github.com/chenjia',
      twitter: 'https://twitter.com/chenjia',
      email: 'chen@cursor.com'
    }
  }
];

const values: Value[] = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: '创新驱动',
    description: '我们相信技术创新能够改变世界，致力于推动AI编程工具的前沿发展。',
    color: 'from-yellow-400 to-orange-500'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: '用户至上',
    description: '始终以开发者需求为中心，打造真正解决问题的产品和服务。',
    color: 'from-blue-400 to-purple-500'
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: '开放协作',
    description: '拥抱开源精神，与全球开发者社区共同构建更好的编程未来。',
    color: 'from-pink-400 to-red-500'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: '追求卓越',
    description: '对产品质量和用户体验的极致追求，永不妥协的工匠精神。',
    color: 'from-green-400 to-teal-500'
  }
];

const stats = [
  { label: '全球用户', value: '100万+', icon: <Globe className="w-6 h-6" /> },
  { label: '代码生成', value: '10亿行+', icon: <Zap className="w-6 h-6" /> },
  { label: '支持语言', value: '50+', icon: <Award className="w-6 h-6" /> },
  { label: '团队成员', value: '50+', icon: <Users className="w-6 h-6" /> }
];

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
              关于我们
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              我们是一群充满激情的技术人员，致力于通过AI技术革新编程体验，
              让每一位开发者都能享受到智能编程带来的效率提升。
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="flex justify-center mb-3 text-blue-600">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">我们的使命</h3>
              <p className="text-gray-600 leading-relaxed">
                通过AI技术赋能每一位开发者，让编程变得更加智能、高效和有趣。
                我们相信，当技术门槛降低时，创新的可能性就会无限放大。
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">我们的愿景</h3>
              <p className="text-gray-600 leading-relaxed">
                成为全球领先的AI编程工具提供商，构建一个智能、协作、开放的编程生态系统，
                让每个人都能轻松实现自己的创意和想法。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">我们的价值观</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              这些核心价值观指导着我们的每一个决策和行动
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">核心团队</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自全球顶尖科技公司的精英团队，共同打造下一代编程工具
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-center mb-6">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium">{member.role}</p>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{member.bio}</p>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex justify-center space-x-3">
                  {member.social.github && (
                    <a
                      href={member.social.github}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      className="text-gray-400 hover:text-blue-500 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.social.email && (
                    <a
                      href={`mailto:${member.social.email}`}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              想要了解更多？
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              如果您对我们的产品、团队或合作机会感兴趣，欢迎随时与我们联系。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                联系我们
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-blue-600 transition-colors"
              >
                加入团队
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;