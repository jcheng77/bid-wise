/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  Target, 
  TrendingUp, 
  Scale, 
  Zap,
  HelpCircle,
  MessageSquareQuote
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';

const radarData = [
  { subject: '资格准入', A: 90, fullMark: 100 },
  { subject: '项目匹配度', A: 75, fullMark: 100 },
  { subject: '经济回报', A: 45, fullMark: 100 },
  { subject: '竞争公平性', A: 80, fullMark: 100 },
  { subject: '履约风险', A: 30, fullMark: 100 },
  { subject: '战略意义', A: 85, fullMark: 100 },
];

export default function App() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-primary/5 rounded-full blur-3xl" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="report-container"
      >
        {/* Header */}
        <header className="p-10 border-b border-gray-100 flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-brand-primary flex items-center justify-center rounded-sm">
                <Zap className="text-white w-5 h-5" />
              </div>
              <span className="font-serif font-bold tracking-tighter text-xl">BidWise AI</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-1">投标决策评估报告</h1>
            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Report ID: BW-2026-0413-001</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">某高校安保服务采购项目</p>
            <p className="text-xs text-gray-500">评估日期: 2026-04-13</p>
          </div>
        </header>

        <div className="p-10 grid grid-cols-12 gap-10">
          {/* Left Column: Recommendation & Dimensions */}
          <div className="col-span-12 lg:col-span-7 space-y-12">
            
            {/* Section 1: Overall Recommendation */}
            <section>
              <h2 className="section-title">01 / 总体建议</h2>
              <div className="relative p-8 rounded-xl border-2 border-status-caution bg-status-caution/5 overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <AlertTriangle size={120} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-status-caution rounded-full text-white">
                    <AlertTriangle size={24} />
                  </div>
                  <div>
                    <span className="text-status-caution font-bold text-3xl tracking-tight">谨慎投标</span>
                    <p className="text-gray-600 text-sm mt-1 font-medium">综合评分: 68 / 100</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-gray-800 leading-relaxed font-medium">
                    该项目具有显著的标杆价值和战略意义，但由于人员安置成本及履约罚则风险较高，当前经济回报预期偏低。建议在确认付款条件及人员方案后再行决策。
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      '项目金额高，具有极佳的行业标杆效应',
                      '资质门槛完全匹配，技术方案优势明显',
                      '人员安置成本及履约罚则风险较高'
                    ].map((reason, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-gray-600">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-status-caution shrink-0" />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Decision Dimensions */}
            <section>
              <h2 className="section-title">02 / 决策维度分析</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#e5e7eb" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <Radar
                        name="Score"
                        dataKey="A"
                        stroke="#1a1a1a"
                        fill="#1a1a1a"
                        fillOpacity={0.1}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {[
                    { label: '资格准入', score: 90, icon: ShieldCheck, color: 'text-status-positive' },
                    { label: '战略意义', score: 85, icon: TrendingUp, color: 'text-status-positive' },
                    { label: '项目匹配度', score: 75, icon: Target, color: 'text-status-positive' },
                    { label: '经济回报', score: 45, icon: Scale, color: 'text-status-caution' },
                    { label: '履约风险', score: 30, icon: AlertTriangle, color: 'text-status-negative' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between group">
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                            className={`h-full ${item.score > 70 ? 'bg-brand-primary' : item.score > 40 ? 'bg-status-caution' : 'bg-status-negative'}`}
                          />
                        </div>
                        <span className={`text-xs font-mono font-bold w-6 text-right ${item.color}`}>{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Pending & Calibration */}
          <div className="col-span-12 lg:col-span-5 space-y-12">
            
            {/* Section 3: Pending Confirmations */}
            <section>
              <h2 className="section-title">03 / 关键待确认事项</h2>
              <div className="space-y-3">
                {[
                  { title: '付款条件确认', desc: '需核实预付款比例及进度款结算周期', status: 'pending' },
                  { title: '人员移交方案', desc: '确认原有安保人员安置补偿责任归属', status: 'pending' },
                  { title: '竞争对手动向', desc: '某竞争对手近期在该区域有低价抢标记录', status: 'info' },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-lg border border-gray-100 bg-gray-50/50 hover:border-brand-accent/30 transition-colors">
                    <div className="flex items-start gap-3">
                      {item.status === 'pending' ? (
                        <HelpCircle className="w-5 h-5 text-status-caution shrink-0 mt-0.5" />
                      ) : (
                        <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Inquiry & Calibration */}
            <section>
              <h2 className="section-title">04 / 动态校准问询</h2>
              <div className="p-6 rounded-xl bg-brand-primary text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <MessageSquareQuote size={80} />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
                    <span className="text-xs font-mono uppercase tracking-widest text-brand-accent">AI 正在深度校准中...</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed mb-6 italic">
                    "如果该项目能争取到 30% 以上的预付款，或者人员安置责任由校方承担，我的建议将调整为：建议投标。"
                  </p>
                  <button className="w-full py-3 px-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 group">
                    补充关键背景信息
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
              <div className="mt-4 p-4 border-l-2 border-brand-accent bg-brand-accent/5">
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  * 本报告基于系统已获取的招标文件及历史数据生成。补充更多企业内部信息（如利润要求、资源储备）可显著提升评估准确度。
                </p>
              </div>
            </section>

          </div>
        </div>

        {/* Footer / Signature */}
        <footer className="p-10 border-t border-gray-100 bg-gray-50/30 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Generated By</span>
              <span className="text-xs font-bold text-gray-700">BidWise Intelligence Engine</span>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Confidence Score</span>
              <span className="text-xs font-bold text-status-positive">High (82%)</span>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="p-2 text-gray-400 hover:text-brand-primary transition-colors">
              <FileText size={20} />
            </button>
            <button className="p-2 text-gray-400 hover:text-brand-primary transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        </footer>

        {/* Decorative Side Rail */}
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-accent/20" />
      </motion.div>

      {/* Value Proposition Tags */}
      <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: '快速决策', desc: '一眼看清项目价值与风险，缩短内部讨论周期' },
          { title: '维度拆解', desc: '多维度量化分析，拒绝凭感觉投标' },
          { title: '动态校准', desc: '结合企业实情，产出最贴合的投标建议' },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.2 }}
            className="flex items-start gap-4 p-4"
          >
            <div className="p-2 bg-brand-primary/5 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
