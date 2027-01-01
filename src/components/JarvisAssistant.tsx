import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  X, 
  Sparkles, 
  ArrowUpRight, 
  User, 
  RefreshCw,
  Terminal,
  Cpu,
  Zap,
  FolderGit2,
  FileText,
  Mail
} from 'lucide-react';
import { profileData, projectsData, skillCategories, educationData } from '../data/portfolioData';
import { soundManager } from '../utils/SoundManager';

type AssistantMode = 'jarvis' | 'friday';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  assistantType?: AssistantMode;
  actions?: {
    label: string;
    actionType: 'project' | 'resume' | 'contact' | 'github' | 'leetcode';
    url?: string;
  }[];
}

const defaultJarvisGreeting: ChatMessage = {
  id: 'greet-1',
  sender: 'assistant',
  assistantType: 'jarvis',
  text: "Good day, sir. I am J.A.R.V.I.S., Chief Tactical & Intelligence Assistant to Nainaru Thulasiram. All telemetry modules for his Java Backend, Spring Boot architecture, and LeetCode archives are loaded. How may I be of assistance?",
  actions: [
    { label: "View Highlight Projects", actionType: "project" },
    { label: "Download Official Resume", actionType: "resume" },
    { label: "Open Secure Contact", actionType: "contact" }
  ]
};

const suggestedQueries = [
  "Who is Thulasiram?",
  "What technologies does he know?",
  "Tell me about his Java & Spring Boot projects",
  "Explain his Bank Management System",
  "What is his experience with Spring Boot?",
  "Show his GitHub & LeetCode",
  "What is his educational background?",
  "How can I contact him?"
];

export const JarvisAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [assistantMode, setAssistantMode] = useState<AssistantMode>('jarvis');
  const [messages, setMessages] = useState<ChatMessage[]>([defaultJarvisGreeting]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const speechRecognitionRef = useRef<any>(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Close assistant with ESC key when open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
        setIsSpeaking(false);
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Web Speech API - Voice Synthesis
  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = assistantMode === 'jarvis' ? 1.0 : 1.15;
    utterance.pitch = assistantMode === 'jarvis' ? 0.95 : 1.1;

    // Pick suitable voice if available
    const voices = window.speechSynthesis.getVoices();
    if (assistantMode === 'jarvis') {
      const ukVoice = voices.find(v => v.lang.includes('en-GB') || v.name.includes('George') || v.name.includes('David'));
      if (ukVoice) utterance.voice = ukVoice;
    } else {
      const femaleVoice = voices.find(v => v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Victoria'));
      if (femaleVoice) utterance.voice = femaleVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Web Speech API - Voice Recognition
  const startListening = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition is not supported in this browser. Please use keyboard input.");
      return;
    }

    if (speechRecognitionRef.current) {
      speechRecognitionRef.current.abort();
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      soundManager.playClick();
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      handleSendMessage(transcript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    speechRecognitionRef.current = recognition;
    recognition.start();
  };

  // Knowledge Base Intelligence Generator
  const generateResponse = (query: string): { reply: string; actions?: ChatMessage['actions'] } => {
    const q = query.toLowerCase();

    if (q.includes('who is') || q.includes('about') || q.includes('thulasiram') || q.includes('identity')) {
      return {
        reply: assistantMode === 'jarvis'
          ? "Nainaru Thulasiram is a Computer Science and Engineering undergraduate at Sri Venkateswara College of Engineering (SVCE, Tirupati) maintaining a 9.2/10 CGPA. He specializes as a Java Backend Developer with mastery in Core Java, Spring Boot microservices, REST APIs, and MySQL, alongside 300+ solved algorithmic challenges on LeetCode."
          : "Thulasiram is a high-performing Java Backend & Spring Boot engineer from SVCE (9.2 CGPA)! He builds enterprise backend architectures, AI platforms, and has solved 300+ LeetCode problems.",
        actions: [
          { label: "Download Resume", actionType: "resume" },
          { label: "View Projects", actionType: "project" }
        ]
      };
    }

    if (q.includes('tech') || q.includes('skill') || q.includes('stack') || q.includes('language')) {
      return {
        reply: assistantMode === 'jarvis'
          ? "Thulasiram's technical arsenal comprises: Core Java (OOP, Multi-threading, Collections, Concurrency), Spring Boot, Spring Data JPA, Hibernate, JDBC, RESTful APIs, and MySQL for relational data persistence. On the client side, he engineers responsive React.js and Tailwind interfaces, tested via Postman and version-controlled with Git/GitHub."
          : "His main powers: Core Java & Spring Boot microservices, MySQL databases, JDBC transactions, React.js frontend, and Python for AI integrations!",
        actions: [
          { label: "Inspect Arsenal Section", actionType: "project", url: "#skills" },
          { label: "View GitHub Repos", actionType: "github" }
        ]
      };
    }

    if (q.includes('bank') || q.includes('thulasi savings') || q.includes('trust bank')) {
      const bankProject = projectsData.find(p => p.id === 'thulasi-bank');
      return {
        reply: assistantMode === 'jarvis'
          ? "The 'Thulasi Savings & Trust Bank Application' is an enterprise-grade Core Java and JDBC transaction engine. It enforces strict ACID transactional properties (using connection rollback mechanisms), parameterized PreparedStatements to eliminate SQL injection, and custom domain exceptions (InsufficientFundsException)."
          : "The Bank Management System is built in Core Java & JDBC! It guarantees safe money transfers with zero race conditions, rollbacks on failure, and custom exception handling.",
        actions: [
          { label: "View Bank GitHub Repo", actionType: "github", url: bankProject?.githubUrl }
        ]
      };
    }

    if (q.includes('procurement') || q.includes('smart procurement') || q.includes('infosys')) {
      const procProject = projectsData.find(p => p.id === 'smart-procurement');
      return {
        reply: assistantMode === 'jarvis'
          ? "Built during the Infosys Springboard Internship, the 'Smart Procurement & Vendor Management System' is an enterprise platform developed with Spring Boot, Spring Data JPA, and MySQL. It automates Request for Quotation (RFQ) bidding, vendor SLA scorecards, purchase order authorizations, and role-based access control."
          : "That's his flagship enterprise system from Infosys Springboard! It automates vendor evaluation, RFQ bidding, and purchase order audits using Spring Boot and MySQL.",
        actions: [
          { label: "View Procurement GitHub Repo", actionType: "github", url: procProject?.githubUrl }
        ]
      };
    }

    if (q.includes('chess')) {
      const chessProject = projectsData.find(p => p.id === 'chess-arena');
      return {
        reply: assistantMode === 'jarvis'
          ? "Chess Arena is Thulasiram's real-time online multiplayer chess platform built with React, TypeScript, Tailwind CSS, Express.js, Socket.IO, chess.js, Stockfish 16 NNUE WASM, and PostgreSQL. It supports Stockfish AI matches, private Socket.IO rooms with invite links, custom board/piece themes, JWT & Guest Mode, replays, and daily puzzles."
          : "Chess Arena is awesome! It's a full-stack glassmorphism chess platform with Stockfish 16 AI, real-time Socket.IO multiplayer rooms, custom board themes, and live gameplay on Render!",
        actions: [
          { label: "Visit Live Chess Arena", actionType: "github", url: chessProject?.liveUrl },
          { label: "View GitHub Repo", actionType: "github", url: chessProject?.githubUrl }
        ]
      };
    }

    if (q.includes('codearena') || q.includes('code arena')) {
      const codeArenaProject = projectsData.find(p => p.id === 'code-arena');
      return {
        reply: assistantMode === 'jarvis'
          ? "CodeArena is Thulasiram's full-stack competitive programming and real-time 1v1 coding duel platform built with React 19, TypeScript, Monaco Editor, Three.js/WebGL2, Java 21, Spring Boot 3.4, WebSockets (STOMP), JWT/RBAC, MySQL 8, Redis 7, and Dockerized Judge0 CE. It includes rated contests, 50 seeded problems with strict visible/hidden test isolation, an Admin bulk JSON importer, and streak/achievement analytics. Live demo is currently in progress."
          : "CodeArena is awesome! It's a LeetCode/Codeforces-style platform with a Monaco IDE, real-time 1v1 WebSocket duels, rated contests, and sandboxed Judge0 CE execution! Live demo is in progress.",
        actions: [
          { label: "View CodeArena GitHub", actionType: "github", url: codeArenaProject?.githubUrl }
        ]
      };
    }

    if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('case file')) {
      return {
        reply: assistantMode === 'jarvis'
          ? "Thulasiram has engineered several notable platforms: 1. CodeArena — Competitive Programming & Real-Time 1v1 Coding Arena (Java 21, Spring Boot 3.4, React 19, Monaco IDE, Judge0 CE — live demo in progress), 2. Smart Procurement & Vendor Management System (Spring Boot & MySQL), 3. Thulasi Savings & Trust Bank Application (Core Java & JDBC), 4. HandCricket Arena Game (Live on Vercel), 5. Chess Arena Online Multiplayer Platform (React, TypeScript, Socket.IO, Stockfish 16 — Live on Render), 6. TalentCheck Dashboard (Agentic AI), 7. HDI Predictor (ML), and 8. AI Code Reviewer Bot."
          : "He has built awesome projects! From CodeArena (real-time 1v1 coding duels with Monaco IDE & Judge0 CE) and Spring Boot procurement platforms to Chess Arena, HandCricket Arena, and live AI dashboards!",
        actions: [
          { label: "Explore Case Files", actionType: "project", url: "#projects" },
          { label: "Visit GitHub", actionType: "github" }
        ]
      };
    }

    if (q.includes('github') || q.includes('repo') || q.includes('code')) {
      return {
        reply: "You may access Thulasiram's full open-source repositories and system commits at https://github.com/ThulasiRam09.",
        actions: [
          { label: "Open GitHub Profile", actionType: "github", url: profileData.github }
        ]
      };
    }

    if (q.includes('leetcode') || q.includes('dsa') || q.includes('algorithm') || q.includes('problems')) {
      return {
        reply: "Thulasiram is active on LeetCode (@ThulasiRam1285) with over 300+ verified algorithmic solutions in Java across Arrays, Strings, Linked Lists, Binary Trees, Graphs, and Dynamic Programming with a focus on optimal O(n) runtime complexity.",
        actions: [
          { label: "Open LeetCode Profile", actionType: "leetcode", url: profileData.leetcode }
        ]
      };
    }

    if (q.includes('education') || q.includes('college') || q.includes('degree') || q.includes('cgpa')) {
      return {
        reply: `Thulasiram is pursuing a B.Tech in Computer Science and Engineering at Sri Venkateswara College of Engineering (SVCE, Tirupati) with a stellar cumulative CGPA of ${profileData.cgpa}. He also completed Intermediate MPC at Sri Chaitanya Junior College with 93.6%.`,
        actions: [
          { label: "View Education Dossier", actionType: "project", url: "#education" }
        ]
      };
    }

    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('phone') || q.includes('reach')) {
      return {
        reply: `You can reach Thulasiram directly via email at ${profileData.email} or by phone at ${profileData.phone}. He is located in Tirupati, India, and actively open for software engineering opportunities.`,
        actions: [
          { label: "Signal the Bat / Contact", actionType: "contact", url: "#contact" },
          { label: "Copy Email", actionType: "contact" }
        ]
      };
    }

    if (q.includes('resume') || q.includes('cv')) {
      return {
        reply: "Thulasiram's official resume is hosted securely on Google Drive and is ready for your review.",
        actions: [
          { label: "Open Official Resume", actionType: "resume", url: profileData.resumeDriveUrl }
        ]
      };
    }

    // Default Fallback
    return {
      reply: assistantMode === 'jarvis'
        ? `Regarding "${query}", I can confirm Thulasiram specializes in Java Backend development, Spring Boot microservices, and algorithmic problem solving. Feel free to ask about his specific projects, technical proficiencies, or resume.`
        : `Got it! Thulasiram is great with Java, Spring Boot, MySQL, and solving tough algorithmic problems! Ask me about his projects, coding stats, or how to get in touch.`,
      actions: [
        { label: "Explore Projects", actionType: "project", url: "#projects" },
        { label: "Download Resume", actionType: "resume", url: profileData.resumeDriveUrl }
      ]
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const raw = textToSend !== undefined ? textToSend : inputText;
    const clean = raw.trim();
    if (!clean) return;

    soundManager.playClick();

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: clean
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(clean);
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        assistantType: assistantMode,
        text: response.reply,
        actions: response.actions
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
      speakText(response.reply);
    }, 700);
  };

  const handleActionClick = (action: NonNullable<ChatMessage['actions']>[number]) => {
    soundManager.playClick();
    if (action.actionType === 'resume') {
      window.open(profileData.resumeDriveUrl, '_blank');
    } else if (action.actionType === 'github') {
      window.open(action.url || profileData.github, '_blank');
    } else if (action.actionType === 'leetcode') {
      window.open(action.url || profileData.leetcode, '_blank');
    } else if (action.actionType === 'contact') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    } else if (action.actionType === 'project') {
      const projEl = document.getElementById(action.url?.replace('#', '') || 'projects');
      if (projEl) {
        projEl.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }
  };

  const switchAssistant = (mode: AssistantMode) => {
    if (mode === assistantMode) return;
    soundManager.playClick();
    setAssistantMode(mode);

    const switchGreeting: ChatMessage = {
      id: `switch-${Date.now()}`,
      sender: 'assistant',
      assistantType: mode,
      text: mode === 'friday'
        ? "F.R.I.D.A.Y. online! Systems active, boss. What do you want to discover about Thulasiram's codebase today?"
        : "J.A.R.V.I.S. protocol restored, sir. All telemetry and analytical processors operating at peak efficiency.",
    };

    setMessages(prev => [...prev, switchGreeting]);
    speakText(switchGreeting.text);
  };

  const toggleAssistantMode = () => {
    switchAssistant(assistantMode === 'jarvis' ? 'friday' : 'jarvis');
  };

  const isJarvis = assistantMode === 'jarvis';

  return (
    <>
      {/* Floating Tactical Launcher Pill / Arc Reactor Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            soundManager.playBatSignal();
            setIsOpen(!isOpen);
          }}
          className={`relative p-3.5 sm:p-4 rounded-full flex items-center gap-3 backdrop-blur-xl border shadow-2xl transition-all duration-300 ${
            isJarvis 
              ? 'bg-[#050D18]/90 border-[#00D9FF]/50 text-[#00D9FF] shadow-[0_0_30px_rgba(0,217,255,0.4)]'
              : 'bg-[#12071E]/90 border-[#D946EF]/50 text-[#D946EF] shadow-[0_0_30px_rgba(217,70,239,0.4)]'
          }`}
          aria-label="Open J.A.R.V.I.S. AI Assistant"
        >
          {/* Animated concentric reactor rings */}
          <div className="relative w-7 h-7 flex items-center justify-center">
            <div className={`absolute inset-0 rounded-full border border-dashed animate-spin-slow ${
              isJarvis ? 'border-[#00D9FF]' : 'border-[#D946EF]'
            }`} />
            <div className={`w-3.5 h-3.5 rounded-full ${
              isJarvis ? 'bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]' : 'bg-[#D946EF] shadow-[0_0_12px_#D946EF]'
            } animate-pulse`} />
          </div>

          <div className="text-left hidden sm:block pr-1 font-mono">
            <div className="text-[10px] font-black tracking-widest uppercase">
              {isJarvis ? 'J.A.R.V.I.S.' : 'F.R.I.D.A.Y.'}
            </div>
            <div className="text-[8px] text-slate-400 font-semibold tracking-wider">
              AI ASSISTANT
            </div>
          </div>
        </motion.button>
      </div>

      {/* Holographic Assistant Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className={`fixed bottom-24 right-3 sm:right-6 w-[95vw] sm:w-[460px] max-h-[calc(100vh-140px)] h-[580px] z-[10002] rounded-3xl backdrop-blur-2xl border shadow-2xl flex flex-col overflow-hidden ${
              isJarvis
                ? 'bg-[#060D19]/98 border-[#00D9FF]/50 shadow-[0_0_50px_rgba(0,217,255,0.35)]'
                : 'bg-[#10081C]/98 border-[#D946EF]/50 shadow-[0_0_50px_rgba(217,70,239,0.35)]'
            }`}
          >
            {/* Header with Close and Audio Controls */}
            <div className={`px-4 py-3 border-b flex items-center justify-between ${
              isJarvis ? 'border-[#00D9FF]/20 bg-[#00D9FF]/5' : 'border-[#D946EF]/20 bg-[#D946EF]/5'
            }`}>
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${
                  isJarvis 
                    ? 'bg-[#00D9FF]/15 border-[#00D9FF]/40 text-[#00D9FF]' 
                    : 'bg-[#D946EF]/15 border-[#D946EF]/40 text-[#D946EF]'
                }`}>
                  {isJarvis ? <Bot className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono text-xs font-black text-white tracking-wider uppercase">
                      {isJarvis ? 'J.A.R.V.I.S. // STARK AI' : 'F.R.I.D.A.Y. // STARK AI'}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <p className="text-[10px] font-mono text-slate-400">
                    {isJarvis ? 'Just A Rather Very Intelligent System' : 'Fast Responsive Intelligence System'}
                  </p>
                </div>
              </div>

              {/* Header Right Controls */}
              <div className="flex items-center gap-1">
                {/* Voice Output Toggle */}
                <button
                  onClick={() => {
                    if (isSpeaking) stopSpeaking();
                    setVoiceEnabled(!voiceEnabled);
                  }}
                  className={`p-1.5 rounded-lg transition-colors ${
                    voiceEnabled ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'text-slate-400 hover:text-white'
                  }`}
                  title={voiceEnabled ? "Voice Output ON" : "Voice Output OFF"}
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {/* Close Button */}
                <button
                  onClick={() => {
                    stopSpeaking();
                    setIsOpen(false);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close Assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* DEDICATED PROMINENT ASSISTANT SELECTOR BAR - JARVIS vs FRIDAY */}
            <div className={`px-3 py-2 border-b flex items-center gap-2 ${
              isJarvis ? 'bg-[#040912] border-[#00D9FF]/20' : 'bg-[#0B0414] border-[#D946EF]/20'
            }`}>
              <button
                onClick={() => switchAssistant('jarvis')}
                className={`flex-1 py-1.5 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isJarvis
                    ? 'bg-[#00D9FF] text-black shadow-[0_0_15px_#00D9FF] font-black'
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                <span>J.A.R.V.I.S.</span>
              </button>

              <button
                onClick={() => switchAssistant('friday')}
                className={`flex-1 py-1.5 px-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  !isJarvis
                    ? 'bg-[#D946EF] text-white shadow-[0_0_15px_#D946EF] font-black'
                    : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>F.R.I.D.A.Y.</span>
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 font-sans text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'assistant' && (
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border mt-0.5 ${
                      isJarvis 
                        ? 'bg-[#00D9FF]/10 border-[#00D9FF]/30 text-[#00D9FF]' 
                        : 'bg-[#D946EF]/10 border-[#D946EF]/30 text-[#D946EF]'
                    }`}>
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div className={`max-w-[82%] rounded-2xl p-3.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-[#E62429] to-[#B5121B] text-white rounded-br-none shadow-md'
                      : isJarvis
                        ? 'bg-[#0B1728] border border-[#00D9FF]/30 text-slate-200 rounded-bl-none shadow-inner'
                        : 'bg-[#180D28] border border-[#D946EF]/30 text-slate-200 rounded-bl-none shadow-inner'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Action Cards */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-white/10">
                        {msg.actions.map((act, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleActionClick(act)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-1 ${
                              isJarvis
                                ? 'bg-[#00D9FF]/15 hover:bg-[#00D9FF] hover:text-black text-[#00D9FF] border border-[#00D9FF]/40'
                                : 'bg-[#D946EF]/15 hover:bg-[#D946EF] hover:text-white text-[#D946EF] border border-[#D946EF]/40'
                            }`}
                          >
                            <span>{act.label}</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-red-600/30 border border-red-500/40 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 text-slate-400 font-mono text-[11px] p-2">
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-bounce [animation-delay:0.4s]" />
                  <span>Synthesizing response...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Question Chips */}
            <div className={`px-3 py-2 border-t overflow-x-auto flex items-center gap-1.5 scrollbar-thin ${
              isJarvis ? 'border-[#00D9FF]/20 bg-black/50' : 'border-[#D946EF]/20 bg-black/50'
            }`}>
              <span className={`text-[10px] font-mono font-bold shrink-0 uppercase tracking-wider ${
                isJarvis ? 'text-[#00D9FF]' : 'text-[#D946EF]'
              }`}>
                Suggestions:
              </span>
              {suggestedQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(query)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono whitespace-nowrap transition-all border cursor-pointer ${
                    isJarvis
                      ? 'bg-white/[0.06] hover:bg-[#00D9FF] hover:text-black text-slate-200 border-white/10 hover:border-[#00D9FF]'
                      : 'bg-white/[0.06] hover:bg-[#D946EF] hover:text-white text-slate-200 border-white/10 hover:border-[#D946EF]'
                  }`}
                >
                  {query}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className={`p-3 border-t flex items-center gap-2 ${
              isJarvis ? 'border-[#00D9FF]/20 bg-[#060D19]' : 'border-[#D946EF]/20 bg-[#10081C]'
            }`}>
              {/* Mic Input */}
              <button
                onClick={startListening}
                className={`p-2.5 rounded-xl border transition-all ${
                  isListening
                    ? 'bg-red-500 text-white border-red-400 animate-pulse'
                    : isJarvis
                      ? 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF]/30 hover:bg-[#00D9FF]/20'
                      : 'bg-[#D946EF]/10 text-[#D946EF] border-[#D946EF]/30 hover:bg-[#D946EF]/20'
                }`}
                title={isListening ? "Listening..." : "Click to speak"}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              {/* Text Input */}
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder={isListening ? "Listening to your voice..." : "Ask J.A.R.V.I.S. about Thulasiram..."}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#00D9FF] font-sans"
              />

              {/* Send Button */}
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim()}
                className={`p-2.5 rounded-xl font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                  isJarvis
                    ? 'bg-[#00D9FF] text-black hover:bg-[#5ce1e6]'
                    : 'bg-[#D946EF] text-white hover:bg-[#e879f9]'
                }`}
                title="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
