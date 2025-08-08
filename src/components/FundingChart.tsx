import React from 'react';
import { TrendingUp, DollarSign, Building2, Rocket } from 'lucide-react';

/**
 * 融资数据接口定义
 */
interface FundingRound {
  date: string;
  round: string;
  amount: string;
  valuation: string;
  leadInvestor: string;
  description: string;
  position: number; // 在时间轴上的位置百分比
}

/**
 * 融资时间线数据
 */
const fundingData: FundingRound[] = [
  {
    date: '2023年10月15日',
    round: '种子轮',
    amount: '$8,000,000',
    valuation: '未披露',
    leadInvestor: 'OpenAI Startup Fund',
    description: 'OpenAI 领投，加入加速器项目',
    position: 20
  },
  {
    date: '2024年8月29日',
    round: 'Series A',
    amount: '$60,000,000',
    valuation: '$400,000,000',
    leadInvestor: 'Andreessen Horowitz (a16z)',
    description: 'a16z 领投，Thrive Capital 参投',
    position: 50
  },
  {
    date: '2024年12月18日',
    round: 'Series B',
    amount: '$100,000,000',
    valuation: '$2,500,000,000',
    leadInvestor: 'Thrive Capital',
    description: 'Thrive Capital 领投，ARR 超过 $300,000,000',
    position: 70
  },
  {
    date: '2025年1月22日',
    round: 'Series B 续轮',
    amount: '未披露',
    valuation: '持续上升',
    leadInvestor: 'Thrive Capital & a16z',
    description: '双巨头联合领投，全球扩张',
    position: 80
  },
  {
    date: '2025年6月10日',
    round: '超级轮',
    amount: '$900,000,000',
    valuation: '$9,900,000,000',
    leadInvestor: '多家顶级机构',
    description: '成为超级独角兽，日生成10亿行代码',
    position: 95
  }
];

/**
 * 获取融资轮次对应的图标
 */
const getRoundIcon = (round: string) => {
  if (round.includes('种子')) return DollarSign;
  if (round.includes('Series A')) return TrendingUp;
  if (round.includes('Series B')) return Building2;
  return Rocket;
};

/**
 * 获取融资轮次对应的颜色
 */
const getRoundColor = (round: string) => {
  if (round.includes('种子')) return 'from-green-500 to-green-600';
  if (round.includes('Series A')) return 'from-blue-500 to-blue-600';
  if (round.includes('Series B')) return 'from-purple-500 to-purple-600';
  return 'from-orange-500 to-orange-600';
};

/**
 * 融资时间线图表组件
 */
const FundingChart: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700">
      {/* 标题 */}
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          💰 Cursor 融资历程
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-lg">
          从种子轮到超级独角兽的成长之路
        </p>
      </div>

      {/* 时间轴容器 */}
      <div className="relative">
        {/* 主时间轴线 */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-blue-500 via-purple-500 to-orange-500 rounded-full transform -translate-y-1/2 shadow-lg"></div>
        
        {/* 年份标记 */}
        <div className="flex justify-between mb-8 relative z-10">
          <div className="text-center">
            <div className="w-3 h-3 bg-slate-400 rounded-full mx-auto mb-2"></div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">2022年</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 block">公司成立</span>
          </div>
          <div className="text-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">2023年10月</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 block">种子轮</span>
          </div>
          <div className="text-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-2"></div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">2024年</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 block">A轮 & B轮</span>
          </div>
          <div className="text-center">
            <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-2"></div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">2025年</span>
            <span className="text-xs text-slate-500 dark:text-slate-500 block">超级轮</span>
          </div>
        </div>

        {/* 融资节点 */}
        <div className="relative h-32">
          {fundingData.map((funding, index) => {
            const Icon = getRoundIcon(funding.round);
            const colorClass = getRoundColor(funding.round);
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={index}
                className="absolute transform -translate-x-1/2 group cursor-pointer"
                style={{ left: `${funding.position}%` }}
              >
                {/* 连接线 */}
                <div className={`absolute top-0 left-1/2 w-0.5 bg-slate-300 dark:bg-slate-600 transform -translate-x-1/2 ${
                  isEven ? 'h-8' : 'h-8 top-16'
                }`}></div>
                
                {/* 融资节点 */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 ${
                  isEven ? 'top-8' : 'top-16'
                }`}>
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${colorClass} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                {/* 融资信息卡片 */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 w-64 ${
                  isEven ? 'top-24' : '-top-40'
                } opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20`}>
                  <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 p-4">
                    <div className="text-center">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-1">
                        {funding.round}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        {funding.date}
                      </p>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">融资金额:</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">{funding.amount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 dark:text-slate-400">估值:</span>
                          <span className="font-semibold text-blue-600 dark:text-blue-400">{funding.valuation}</span>
                        </div>
                        <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-600">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            <strong>领投:</strong> {funding.leadInvestor}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {funding.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 关键指标 */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">$1,068,000,000+</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">累计融资</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-1">$9,900,000,000</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">最新估值</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-1">$300,000,000+</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">年经常性收入</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-1">1,000,000,000行</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">日生成代码</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundingChart;