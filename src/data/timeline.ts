import { Calendar, Users, Zap, Trophy, Rocket, Star, Brain, Code2, Shield, Sparkles } from 'lucide-react';
import { CursorTimelineEvent } from '../types';

export const cursorTimeline: CursorTimelineEvent[] = [
  {
    year: '2022',
    title: 'Anysphere 公司成立',
    description: '四位 MIT 校友 Michael Truell、Sualeh Asif、Arvid Lunnemark 和 Aman Sanger 共同创立 Anysphere，开始构想 AI 驱动的代码编辑器。',
    icon: Rocket,
    color: 'from-blue-500 to-blue-600',
    achievements: [
      '四位 MIT 校友联合创业',
      '确定 AI 编程助手愿景',
      '组建核心技术团队',
      '开始产品原型研发'
    ],
    productChanges: {
      features: [
        '确立 AI 编程助手产品方向',
        '基于 VS Code 的架构设计',
        '初步 AI 模型集成方案'
      ],
      improvements: [
        '团队组建完成',
        '技术栈确定',
        '产品愿景明确'
      ]
    },
    userFeedback: {
      positive: [
        '创始团队技术背景强',
        '产品方向有前瞻性',
        'MIT 校友创业备受关注'
      ],
      negative: [
        '产品尚未发布，市场反应未知',
        '竞争对手众多，差异化待验证'
      ],
      overall: {
        sentiment: 'positive',
        summary: '创始团队背景优秀，产品方向获得初步认可，但市场表现有待验证。'
      }
    }
  },
  {
    year: '2023 年初',
    title: 'Cursor 产品发布',
    description: '正式发布 Cursor AI 代码编辑器，基于 VS Code 架构，集成先进的 AI 代码生成和补全功能。',
    icon: Code2,
    color: 'from-green-500 to-green-600',
    achievements: [
      '发布 Cursor 1.0 版本',
      '基于 VS Code 架构优化',
      '集成 GPT 模型',
      '获得开发者社区关注'
    ],
    productChanges: {
      features: [
        'AI 代码自动补全',
        '基于 GPT 的代码生成',
        'VS Code 兼容性',
        '智能代码建议'
      ],
      improvements: [
        '用户界面优化',
        'AI 响应速度提升',
        '代码准确性改进'
      ],
      metrics: [
        { label: '初始用户', value: '数千名' },
        { label: '支持语言', value: '20+' }
      ]
    },
    userFeedback: {
      positive: [
        'AI 代码补全功能令人印象深刻',
        'VS Code 兼容性很好，迁移成本低',
        '代码生成质量超出预期',
        '界面简洁易用'
      ],
      negative: [
        'AI 有时会生成不准确的代码',
        '响应速度偶尔较慢',
        '某些编程语言支持不够完善',
        '功能相对基础，缺乏高级特性'
      ],
      overall: {
        sentiment: 'positive',
        summary: '产品发布获得积极反响，AI 功能受到好评，但在准确性和性能方面仍有改进空间。'
      }
    }
  },
  {
    year: '2023年10月',
    title: '种子轮融资 $8M',
    description: '完成 800 万美元种子轮融资，由 OpenAI Startup Fund 领投，标志着 AI 编程工具获得行业认可。',
    icon: Brain,
    color: 'from-purple-500 to-purple-600',
    achievements: [
      '获得 OpenAI Startup Fund 领投',
      '融资金额：$8M',
      '加入 OpenAI 加速器项目',
      '产品快速迭代优化'
    ],
    productChanges: {
      features: [
        '增强 AI 模型集成',
        '改进代码理解能力',
        '新增多语言支持',
        '优化用户体验'
      ],
      improvements: [
        'AI 响应速度显著提升',
        '代码生成准确性改进',
        '界面交互优化',
        '稳定性增强'
      ],
      metrics: [
        { label: '用户增长', value: '300%' },
        { label: '代码准确率', value: '85%' }
      ]
    },
    userFeedback: {
      positive: [
        'OpenAI 投资增强了产品可信度',
        'AI 功能明显改进，更加智能',
        '代码生成速度和质量都有提升',
        '产品稳定性大幅改善'
      ],
      negative: [
        '仍然存在 AI 生成错误代码的情况',
        '大型项目中性能有待优化',
        '某些复杂场景下 AI 理解不准确',
        '功能相比竞品仍有差距'
      ],
      overall: {
        sentiment: 'positive',
        summary: 'OpenAI 投资提升了市场信心，产品功能持续改进，但在复杂场景处理上仍需完善。'
      }
    }
  },
  {
    year: '2024年4月',
    title: '用户增长里程碑',
    description: '年化经常性收入达到 400 万美元，用户数量快速增长，成为最快达到 $100M ARR 的 SaaS 公司。',
    icon: Sparkles,
    color: 'from-orange-500 to-orange-600',
    achievements: [
      'ARR 达到 $4M',
      '付费用户超过 36 万',
      '月订阅费 $20-40',
      '免费用户数百万'
    ],
    productChanges: {
      features: [
        '推出 Copilot++ 功能',
        '增强代码库理解能力',
        '改进多文件编辑',
        '新增团队协作功能'
      ],
      improvements: [
        '大文件处理性能优化',
        'AI 上下文理解增强',
        '用户界面重新设计',
        '订阅计划优化'
      ],
      metrics: [
        { label: 'ARR', value: '$4M' },
        { label: '付费用户', value: '36万+' },
        { label: '免费用户', value: '数百万' }
      ]
    },
    userFeedback: {
      positive: [
        'Copilot++ 功能非常实用，提升编码效率',
        '代码库理解能力显著改善',
        '多文件编辑体验更流畅',
        '团队协作功能很有价值'
      ],
      negative: [
        '大文件仍然存在性能问题和卡顿',
        'AI 有时会忽略用户设置的编码规则',
        '订阅价格对个人开发者偏高',
        '某些高级功能需要付费才能使用'
      ],
      overall: {
        sentiment: 'mixed',
        summary: '产品功能持续改进获得好评，但性能问题和定价策略引起部分用户不满。'
      }
    }
  },
  {
    year: '2024年8月',
    title: 'Series A 融资 $60M',
    description: '完成 6000 万美元 A 轮融资，由 Andreessen Horowitz (a16z) 领投，公司估值达到 4 亿美元。',
    icon: Shield,
    color: 'from-red-500 to-red-600',
    achievements: [
      'a16z 领投 Series A',
      '融资金额：$60M',
      '公司估值：$400M',
      'Thrive Capital 参投'
    ],
    productChanges: {
      features: [
        '推出 Agent 模式',
        '增强企业级功能',
        '改进代码审查工具',
        '新增安全和隐私保护'
      ],
      improvements: [
        '大型项目性能优化',
        'AI 模型准确性提升',
        '企业级部署支持',
        '多平台兼容性改进'
      ],
      metrics: [
        { label: '企业客户', value: '100+' },
        { label: 'ARR', value: '$20M+' },
        { label: '代码生成准确率', value: '90%' }
      ]
    },
    userFeedback: {
      positive: [
        'Agent 模式在复杂项目中表现出色',
        '企业级功能满足团队需求',
        '代码审查工具提升开发质量',
        '安全性和隐私保护得到改善'
      ],
      negative: [
        'Agent 模式在某些复杂项目中表现不稳定',
        '多标签操作时容易出现混乱',
        '大文件处理仍有性能瓶颈',
        '定价策略调整引起用户争议'
      ],
      overall: {
        sentiment: 'positive',
        summary: '企业级功能获得认可，但在复杂场景处理和性能优化方面仍需改进。'
      }
    }
  },
  {
    year: '2024年10月',
    title: '收入快速增长',
    description: '月收入达到 400 万美元，年化经常性收入突破 4800 万美元，用户增长势头强劲。',
    icon: Zap,
    color: 'from-yellow-500 to-yellow-600',
    achievements: [
      '月收入：$4M',
      'ARR：$48M',
      '企业客户快速增长',
      '产品功能持续优化'
    ],
    productChanges: {
      features: [
        '推出 Bugbot 功能',
        '增强错误检测能力',
        '改进提交信息生成',
        '优化代码重构工具'
      ],
      improvements: [
        '响应速度进一步提升',
        'AI 理解上下文能力增强',
        '用户体验持续优化',
        '企业级集成改进'
      ],
      metrics: [
        { label: '月收入', value: '$4M' },
        { label: 'ARR', value: '$48M' },
        { label: '企业客户', value: '500+' }
      ]
    },
    userFeedback: {
      positive: [
        'Bugbot 功能帮助快速识别和修复错误',
        '提交信息生成质量很高',
        '代码重构工具非常实用',
        '整体产品成熟度显著提升'
      ],
      negative: [
        '在处理大型代码库时仍有性能问题',
        'AI 偶尔会引入新的错误',
        '查询限制对重度用户不够友好',
        '某些功能的学习曲线较陡'
      ],
      overall: {
        sentiment: 'positive',
        summary: '新功能获得好评，产品成熟度提升，但性能和使用限制仍是用户关注点。'
      }
    }
  },
  {
    year: '2024年11月',
    title: '收购 Supermaven',
    description: '宣布收购 AI 编程助手 Supermaven，进一步增强产品技术实力和市场竞争力。',
    icon: Star,
    color: 'from-indigo-500 to-indigo-600',
    achievements: [
      '收购 Supermaven',
      '技术团队扩充',
      '产品能力增强',
      '市场地位巩固'
    ],
    productChanges: {
      features: [
        '集成 Supermaven 的快速补全技术',
        '增强代码预测能力',
        '改进多语言支持',
        '优化编辑器性能'
      ],
      improvements: [
        '代码补全速度显著提升',
        'AI 预测准确性改进',
        '内存使用优化',
        '技术团队能力增强'
      ],
      metrics: [
        { label: '补全速度', value: '提升50%' },
        { label: '团队规模', value: '扩大30%' },
        { label: '技术专利', value: '新增15项' }
      ]
    },
    userFeedback: {
      positive: [
        '代码补全速度明显提升',
        'Supermaven 技术集成效果很好',
        '多语言支持更加完善',
        '编辑器整体性能改善'
      ],
      negative: [
        '收购后产品整合仍需时间',
        '某些 Supermaven 功能尚未完全集成',
        '用户界面变化需要适应',
        '担心产品方向可能发生变化'
      ],
      overall: {
        sentiment: 'positive',
        summary: '收购 Supermaven 获得积极反响，技术整合效果良好，但完全融合仍需时间。'
      }
    }
  },
  {
    year: '2024年12月',
    title: 'Series B 融资 $100M',
    description: '仅在 A 轮融资 4 个月后，完成 1 亿美元 B 轮融资，由 Thrive Capital 领投，估值达到 25 亿美元。',
    icon: Users,
    color: 'from-pink-500 to-pink-600',
    achievements: [
      'Thrive Capital 领投',
      '融资金额：$100M',
      '公司估值：$2.5B',
      'ARR 超过 $300M'
    ],
    productChanges: {
      features: [
        '推出企业级管理控制台',
        '增强团队协作功能',
        '改进安全和合规性',
        '新增高级分析功能'
      ],
      improvements: [
        '大规模部署支持',
        '企业级安全增强',
        '性能监控优化',
        '用户管理功能完善'
      ],
      metrics: [
        { label: 'ARR', value: '$300M+' },
        { label: '企业客户', value: '1000+' },
        { label: '日活用户', value: '100万+' }
      ]
    },
    userFeedback: {
      positive: [
        '企业级功能满足大型团队需求',
        '管理控制台界面友好易用',
        '安全和合规性得到显著改善',
        '分析功能帮助优化开发流程'
      ],
      negative: [
        '定价更新引起部分用户不满',
        '某些高级功能学习成本较高',
        '大型项目中仍偶有性能问题',
        '免费版功能限制增加'
      ],
      overall: {
        sentiment: 'mixed',
        summary: '企业级功能获得认可，但定价策略调整和功能限制引起争议。'
      }
    }
  },
  {
    year: '2025年1月',
    title: 'Series B 续轮融资',
    description: 'Thrive Capital 和 Andreessen Horowitz 联合领投新一轮融资，继续支持公司快速发展。',
    icon: Trophy,
    color: 'from-emerald-500 to-emerald-600',
    achievements: [
      '双巨头联合领投',
      '估值持续上升',
      '全球扩张加速',
      '技术创新突破'
    ],
    productChanges: {
      features: [
        '推出多设备同步功能',
        '增强 AI 模型定制化',
        '改进代码搜索能力',
        '新增语音编程功能'
      ],
      improvements: [
        '全球服务器部署',
        '多语言本地化支持',
        '企业级集成优化',
        '用户体验国际化'
      ],
      metrics: [
        { label: '全球用户', value: '500万+' },
        { label: '支持语言', value: '50+' },
        { label: '企业客户', value: '2000+' }
      ]
    },
    userFeedback: {
      positive: [
        '多设备同步功能非常实用',
        'AI 模型定制化满足特殊需求',
        '代码搜索功能大幅提升效率',
        '语音编程功能创新性强'
      ],
      negative: [
        '多设备使用时偶有同步问题',
        '语音编程在嘈杂环境下识别率低',
        '定制化功能配置复杂',
        '国际化版本功能不够完善'
      ],
      overall: {
        sentiment: 'positive',
        summary: '创新功能获得好评，全球化进展顺利，但新功能稳定性有待提升。'
      }
    }
  },
  {
    year: '2025年3月',
    title: '估值谈判 $10B',
    description: '据报道正在进行新一轮融资谈判，目标估值接近 100 亿美元，有望成为 AI 编程工具独角兽。',
    icon: Rocket,
    color: 'from-violet-500 to-violet-600',
    achievements: [
      '目标估值：$10B',
      '融资数亿美元',
      '行业领导地位',
      'AI 编程工具标杆'
    ],
    productChanges: {
      features: [
        '推出 AI 代码审查助手',
        '增强自动化测试生成',
        '改进项目管理集成',
        '新增智能重构建议'
      ],
      improvements: [
        '代码质量检测增强',
        '测试覆盖率提升',
        '项目协作优化',
        '重构安全性改进'
      ],
      metrics: [
        { label: '代码审查准确率', value: '95%' },
        { label: '测试生成效率', value: '提升80%' },
        { label: '重构成功率', value: '98%' }
      ]
    },
    userFeedback: {
      positive: [
        'AI 代码审查助手发现了很多潜在问题',
        '自动化测试生成节省大量时间',
        '项目管理集成提升团队效率',
        '智能重构建议非常准确'
      ],
      negative: [
        'AI 审查有时过于严格，误报较多',
        '自动生成的测试质量参差不齐',
        '项目管理集成配置复杂',
        '重构建议在复杂项目中不够智能'
      ],
      overall: {
        sentiment: 'positive',
        summary: '高级功能获得认可，但在准确性和智能化方面仍有改进空间。'
      }
    }
  },
  {
    year: '2025年6月',
    title: '超级独角兽诞生',
    description: '完成 9 亿美元融资，估值达到 99 亿美元，成为 AI 编程工具领域的超级独角兽，每日生成近 10 亿行代码。',
    icon: Star,
    color: 'from-amber-500 to-amber-600',
    achievements: [
      '融资金额：$900M',
      '公司估值：$9.9B',
      '每日生成 10 亿行代码',
      'Stripe、OpenAI、Spotify 等企业客户'
    ],
    productChanges: {
      features: [
        '推出 AI 架构师助手',
        '增强跨平台开发支持',
        '改进云端协作功能',
        '新增智能文档生成'
      ],
      improvements: [
        '系统架构设计优化',
        '跨平台兼容性增强',
        '实时协作性能提升',
        '文档质量显著改善'
      ],
      metrics: [
        { label: '日生成代码', value: '10亿行' },
        { label: '企业客户', value: '5000+' },
        { label: '开发者', value: '1000万+' }
      ]
    },
    userFeedback: {
      positive: [
        'AI 架构师助手帮助设计更好的系统架构',
        '跨平台开发支持非常全面',
        '云端协作功能流畅稳定',
        '智能文档生成质量很高'
      ],
      negative: [
        '架构建议在超大型项目中不够准确',
        '跨平台功能在某些环境下不稳定',
        '云端协作时网络要求较高',
        '文档生成有时过于冗长'
      ],
      overall: {
        sentiment: 'positive',
        summary: 'Cursor 已成为 AI 编程工具领域的标杆，功能全面但在超大规模应用中仍需优化。'
      }
    }
  }
];

export const milestones = [
  {
    metric: '100K+',
    label: '活跃用户',
    description: '全球开发者的信赖选择'
  },
  {
    metric: '50+',
    label: '编程语言',
    description: '全面的技术栈支持'
  },
  {
    metric: '300%',
    label: '效率提升',
    description: '显著的开发效率改善'
  },
  {
    metric: '99.9%',
    label: '可用性',
    description: '企业级稳定性保障'
  }
];