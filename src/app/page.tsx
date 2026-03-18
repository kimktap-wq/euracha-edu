"use client";

import { useState, useEffect } from "react";
import { ChevronRight, Clock, BookOpen, Users, Trophy, ArrowRight, Instagram, Youtube, MapPin, Phone, PlayCircle, MessageCircle, FileText, Monitor, Zap, Shield } from "lucide-react";
import { motion } from "framer-motion";

// D-Day calculation (2026 CSAT - Nov 12, 2026)
const D_DAY_DATE = new Date("2026-11-12T00:00:00").getTime();

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = D_DAY_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 glass border-b border-gray-200/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="font-black text-2xl text-primary-900 tracking-tight">우라차에듀</span>
              <span className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded-full">온라인 수능영어</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">학원소개</a>
              <a href="#how" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">수강방법</a>
              <a href="#curriculum" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">커리큘럼</a>
              <a href="#reviews" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">수강후기</a>
              <a href="#tips" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">성공전략</a>
            </div>
            <div className="hidden md:flex">
              <button className="bg-primary-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-500/30 transform hover:-translate-y-0.5">
                무료 체험 신청
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-800/90 to-primary-950/95 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
            alt="Online learning" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="text-white">
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                <span className="text-sm font-medium">언제 어디서든, 나만의 속도로 수능 영어 정복</span>
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight mb-6">
                녹화 강의 + 변형문제 + 1:1 피드백,<br />
                확실한 <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400">1등급</span>으로 바꿔드립니다.
              </motion.h1>
              <motion.p variants={fadeIn} className="text-base md:text-lg text-blue-100 mb-8 max-w-lg font-light leading-relaxed">
                학원에 오지 않아도 됩니다. 핵심 강의를 원하는 시간에 보고, 변형문제를 풀고, 질문하면 선생님이 직접 답변해 드립니다.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-primary-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2 group">
                  무료 체험 강의 보기
                  <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
                <button className="bg-primary-700/50 backdrop-blur-md text-white border border-primary-500/50 px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  카카오톡 문의
                </button>
              </motion.div>
            </div>

            <motion.div variants={fadeIn} className="lg:justify-self-end w-full max-w-md">
              <div className="glass bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
                
                <h3 className="text-blue-100 font-medium mb-2 relative z-10 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-300" />
                  2026학년도 수능까지
                </h3>
                <div className="text-white text-5xl font-black mb-6 relative z-10 font-mono tracking-tighter">
                  D-{timeLeft.days}
                </div>
                
                <div className="grid grid-cols-3 gap-4 relative z-10">
                  <div className="bg-black/30 rounded-xl p-3 text-center border border-white/10">
                    <div className="text-2xl font-bold text-white font-mono">{timeLeft.hours.toString().padStart(2, '0')}</div>
                    <div className="text-xs text-blue-200 mt-1">시간</div>
                  </div>
                  <div className="bg-black/30 rounded-xl p-3 text-center border border-white/10">
                    <div className="text-2xl font-bold text-white font-mono">{timeLeft.minutes.toString().padStart(2, '0')}</div>
                    <div className="text-xs text-blue-200 mt-1">분</div>
                  </div>
                  <div className="bg-black/30 rounded-xl p-3 text-center border border-white/10">
                    <div className="text-2xl font-bold text-white font-mono">{timeLeft.seconds.toString().padStart(2, '0')}</div>
                    <div className="text-xs text-blue-200 mt-1">초</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-600 font-bold tracking-wide uppercase mb-3">수강 방법</h2>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              <span className="text-primary-600">3단계</span>로 완성되는 온라인 수능 영어
            </h3>
            <p className="text-base text-gray-600 leading-relaxed">
              학원에 가는 시간을 아끼고, 나만의 속도로 공부하세요. 모르는 건 바로 질문하면 선생님이 직접 답해드립니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: PlayCircle, 
                step: "STEP 1",
                title: "녹화 강의 시청", 
                desc: <>핵심만 담은 고퀄리티 녹화 강의를 원하는 시간에 반복 시청하세요.<br />내 속도에 맞춰 되감기, 빨리감기 자유자재.</>,
                color: "bg-blue-50 text-primary-600"
              },
              { 
                icon: FileText,
                step: "STEP 2", 
                title: "변형문제 풀기", 
                desc: <>강의를 듣고 나면 자체 제작 변형문제를 풀어봅니다.<br />진짜 실력은 직접 풀어봐야 완성됩니다.</>,
                color: "bg-amber-50 text-amber-600"
              },
              { 
                icon: MessageCircle, 
                step: "STEP 3",
                title: "1:1 질문 & 피드백", 
                desc: <>모르는 문제는 사진 찍어서 질문하세요.<br />선생님이 직접 음성 또는 텍스트로 피드백합니다.</>,
                color: "bg-green-50 text-green-600"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${feature.color}`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold text-primary-600 mb-2">{feature.step}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Online Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-600 font-bold tracking-wide uppercase mb-3">왜 온라인이 정답인가</h2>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              왜 <span className="text-primary-600">우라차에듀</span>를 선택해야 할까요?
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Monitor, title: "무한 반복 학습", desc: "이해될 때까지 몇 번이든 다시 볼 수 있습니다. 오프라인에서는 불가능한 반복 학습의 힘." },
              { icon: Clock, title: "시간 절약", desc: "학원 이동 시간 0분. 아낀 시간에 문제를 한 개라도 더 풀 수 있습니다." },
              { icon: Zap, title: "자기주도 학습력 향상", desc: "스스로 계획하고, 실행하고, 점검하는 습관은 수능 당일 최고의 무기가 됩니다." },
              { icon: MessageCircle, title: "1:1 맞춤 피드백", desc: "대형 학원에서 손 들고 질문하기 어려우셨죠? 여기선 편하게 질문하고 빠르게 답변받습니다." },
              { icon: Shield, title: "검증된 변형문제", desc: "평가원 출제 패턴을 분석한 자체 변형문제로 실전 적응력을 극대화합니다." },
              { icon: BookOpen, title: "합리적 수강료", desc: "오프라인 학원 대비 절반 이하의 비용으로 동일한 퀄리티의 강의와 관리를 받을 수 있습니다." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                <item.icon className="w-8 h-8 text-primary-600 mb-4" />
                <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section id="curriculum" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-primary-600 font-bold tracking-wide uppercase mb-3">연간 커리큘럼</h2>
              <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
                빈틈없는 <span className="text-primary-600">4단계</span> 온라인 정시 로드맵
              </h3>
              <div className="space-y-6">
                {[
                  { phase: "STEP 1. 겨울방학", title: "수능적 구문/어법 체화", desc: "감으로 푸는 영어를 버리고, 정확한 해석의 틀을 잡습니다." },
                  { phase: "STEP 2. 1학기", title: "기출 분석 및 유형별 논리 전개", desc: "평가원의 논리 전개 방식을 기출을 통해 완벽히 분석합니다." },
                  { phase: "STEP 3. 여름방학", title: "고난도 킬러 문항 집중 훈련", desc: "빈칸, 순서, 삽입 등 킬러 문항의 오답 소거법을 익힙니다." },
                  { phase: "STEP 4. 2학기~파이널", title: "실전 모의고사 및 EBS 변형", desc: "매주 실전 모의고사 + 자체 변형문제로 약점을 보완합니다." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm z-10">{idx + 1}</div>
                      {idx !== 3 && <div className="w-0.5 h-full bg-primary-50 mt-2"></div>}
                    </div>
                    <div className="pb-6">
                      <div className="text-sm font-bold text-primary-600 mb-1">{item.phase}</div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-primary-600 rounded-3xl transform rotate-3 scale-105 opacity-10"></div>
              <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop" alt="Study material" className="relative rounded-3xl shadow-2xl object-cover h-[600px] w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Online Academy Success Tips Section */}
      <section id="tips" className="py-24 bg-primary-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-yellow-400 font-bold tracking-wide uppercase mb-3">온라인 학원 성공 전략</h2>
            <h3 className="text-2xl md:text-3xl font-black mb-6">
              우라차에듀가 <span className="text-yellow-300">온라인으로도 성공하는</span> 이유
            </h3>
            <p className="text-blue-200 text-base leading-relaxed">
              에듀테크 시대, 온라인 학원은 단순히 영상만 올리는 곳이 아닙니다. 우라차에듀는 검증된 온라인 교육 성공 전략을 모두 적용했습니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { num: "01", title: "맞춤형 피드백 시스템", desc: "AI가 아닌 선생님이 직접 학생 한 명 한 명의 오답 패턴을 분석하고, 개인별 약점에 맞는 피드백을 제공합니다." },
              { num: "02", title: "단계별 학습 설계", desc: "녹화 강의 → 변형문제 풀이 → 질문/피드백의 3단계 사이클을 반복하여 학습 내용을 완벽히 체화합니다." },
              { num: "03", title: "자기주도 학습 습관 형성", desc: "주간 학습 체크리스트와 진도 관리를 통해 스스로 공부하는 습관을 만들어 수능 당일까지 페이스를 유지합니다." },
              { num: "04", title: "브랜드 신뢰 & 소통", desc: "일방적 강의가 아닌, 카카오톡/인스타 DM을 통한 실시간 소통으로 학생과의 유대감을 형성하고 동기를 부여합니다." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="text-yellow-400 font-mono font-bold text-sm mb-3">{item.num}</div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-blue-200 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews & Results Section */}
      <section id="reviews" className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-600 font-bold tracking-wide uppercase mb-3">수강 후기</h2>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">
              <span className="text-primary-600">결과</span>로 증명하는 우라차에듀
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-400 mb-4">
                {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p className="text-lg text-gray-800 mb-6 font-medium">
                "지방이라 서울 학원을 못 다녔는데, 우라차에듀 덕분에 동일한 퀄리티의 강의를 집에서 들을 수 있었습니다. 모르는 건 바로 질문하니까 오프라인 못지않았어요."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">김</div>
                <div>
                  <div className="font-bold text-gray-900">김지헌 학생</div>
                  <div className="text-sm text-gray-500">2025학년도 연세대학교 경영학과 합격</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex text-yellow-400 mb-4">
                {"★★★★★".split("").map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p className="text-lg text-gray-800 mb-6 font-medium">
                "녹화 강의를 3번씩 돌려보면서 완벽히 이해하고, 변형문제로 점검하니까 실전에서 흔들리지 않았습니다. 재수하면서 가장 잘한 선택이에요."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">이</div>
                <div>
                  <div className="font-bold text-gray-900">이수아 학생</div>
                  <div className="text-sm text-gray-500">2025학년도 고려대학교 의과대학 합격</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-900 overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
            지금 시작하지 않으면 <span className="text-yellow-300">늦습니다.</span>
          </h2>
          <p className="text-blue-100 text-base mb-10 max-w-2xl mx-auto">
            무료 체험 강의 1개 + 변형문제 세트를 지금 바로 받아보세요. 우라차에듀의 시스템을 직접 경험한 후 결정하셔도 됩니다.
          </p>
          <button className="bg-white text-primary-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 inline-flex items-center gap-2">
            무료 체험 강의 신청하기
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 text-white mb-4">
                <span className="font-black text-2xl tracking-tight">우라차에듀</span>
                <span className="bg-primary-600 text-xs font-bold px-2 py-1 rounded-full">온라인 수능영어</span>
              </div>
              <p className="mb-6 max-w-sm leading-relaxed">
                오직 수능 정시 역전을 위해 존재합니다. 녹화 강의 + 변형문제 + 1:1 피드백으로 <span className="text-yellow-400 font-semibold">1등급</span>을 약속합니다.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                  <span>카카오톡 채널: 우라차에듀</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-500 shrink-0" />
                  <span>010-1234-5678<br /><span className="text-sm">(응답시간: 10:00 - 22:00)</span></span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 우라차에듀 온라인 수능영어전문학원. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
