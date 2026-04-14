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
    <div className="min-h-screen sm:py-12 sm:px-6 lg:px-8">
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
        <header className="px-6 py-4 sm:px-10 sm:py-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-brand-primary flex items-center justify-center rounded-sm">
                <Zap className="text-white w-3 h-3" />
              </div>
              <span className="font-serif font-bold tracking-tighter text-xs">喜鹊AI</span>
            </div>
            <div className="hidden sm:block h-3 w-px bg-gray-200" />
            <h1 className="text-xs sm:text-sm font-bold tracking-tight text-gray-900">投标决策评估报告</h1>
          </div>
          <div className="sm:text-right">
            <p className="text-[10px] sm:text-xs font-medium text-gray-400">某高校安保服务采购项目 | 2026-04-13</p>
          </div>
        </header>

        <div className="p-6 sm:p-10 grid grid-cols-12 gap-8 sm:gap-10">
          {/* Left Column: Recommendation & Dimensions */}
          <div className="col-span-12 lg:col-span-7 space-y-10 sm:space-y-12">
            
            {/* Section 1: Overall Recommendation */}
            <section>
              <h2 className="section-title">01 / 总体建议</h2>
              <div className="relative p-6 sm:p-8 rounded-xl border-2 border-status-caution bg-status-caution/5 overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 hidden sm:block">
                  <AlertTriangle size={120} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-status-caution rounded-full text-white shrink-0">
                    <AlertTriangle size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <span className="text-status-caution font-bold text-2xl sm:text-3xl tracking-tight">谨慎投标</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-gray-800 text-sm sm:text-base leading-relaxed font-bold">
                    项目具有标杆价值，但人员安置成本及履约风险较高，建议在确认方案前保持谨慎。
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      '项目金额高，具有极佳的行业标杆效应',
                      '资质门槛完全匹配，技术方案优势明显',
                      '人员安置成本及履约罚则风险较高'
                    ].map((reason, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-gray-600">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-status-caution shrink-0" />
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
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="h-[240px] sm:h-[280px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#e5e7eb" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
                      <Radar
                        name="Score"
                        dataKey="A"
                        stroke="#c2a87e"
                        strokeWidth={2}
                        fill="#c2a87e"
                        fillOpacity={0.4}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full space-y-4">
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
                        <span className="text-xs sm:text-sm font-medium text-gray-700">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-20 sm:w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                            className={`h-full ${item.score > 70 ? 'bg-status-positive' : item.score > 40 ? 'bg-status-caution' : 'bg-status-negative'}`}
                          />
                        </div>
                        <span className={`text-[10px] sm:text-xs font-mono font-bold w-6 text-right ${item.color}`}>{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Calibration */}
          <div className="col-span-12 lg:col-span-5 space-y-10 sm:space-y-12">
            
            {/* Section 3: Inquiry & Calibration (Interview Question) */}
            <section>
              <h2 className="section-title">03 / 关键门槛与风险访谈</h2>
              <div className="p-6 rounded-xl bg-gradient-to-br from-white via-gray-100/50 to-brand-accent/10 border border-gray-200 relative overflow-hidden shadow-md ring-1 ring-gray-200/50">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <MessageSquareQuote size={60} className="sm:w-20 sm:h-20 text-brand-primary" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">核心资质与不公平条款校验</span>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-2 text-status-caution">
                      <AlertTriangle size={16} />
                      <p className="text-xs font-bold uppercase tracking-wider">系统识别到强硬性门槛要求</p>
                    </div>
                    
                    <div className="p-4 bg-gray-50 border-l-4 border-brand-accent rounded-r-lg">
                      <p className="text-sm font-medium leading-relaxed italic text-gray-700">
                        “贵司是否具备北京市公安机关核发的《保安服务许可证》，或已在北京市公安局完成备案？”
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                      <button className="py-3 px-4 bg-brand-primary text-white hover:bg-brand-primary/90 rounded-lg text-xs font-bold tracking-widest uppercase transition-all shadow-md transform active:scale-[0.98]">
                        具备该资质
                      </button>
                      <button className="py-3 px-4 bg-white border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-lg text-xs font-bold tracking-widest uppercase transition-all transform active:scale-[0.98]">
                        暂不具备
                      </button>
                    </div>
                    <p className="text-[10px] text-center text-gray-400">核实此项关键资质，将为您提供更精准的投标建议</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 border-l-2 border-brand-accent bg-brand-accent/5">
                <p className="text-[9px] sm:text-[10px] text-gray-500 leading-relaxed">
                  * 本访谈旨在通过核心资质校验及不公平条款预警，帮助您排除“硬伤”风险。您的回答将直接影响最终的投标建议准确度。
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer / Signature */}
        <footer className="p-6 sm:p-10 border-t border-gray-100 bg-gray-50/30 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto overflow-x-auto">
            <div className="flex flex-col shrink-0">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">生成引擎</span>
              <span className="text-xs font-bold text-gray-700">喜鹊AI 智能决策系统</span>
            </div>
            <div className="h-8 w-px bg-gray-200 shrink-0" />
            <div className="flex flex-col shrink-0">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">评估置信度</span>
              <span className="text-xs font-bold text-status-positive">高 (82%)</span>
            </div>
          </div>
        </footer>

        {/* Decorative Side Rail */}
        <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-accent/20" />
      </motion.div>
    </div>
  );
}
