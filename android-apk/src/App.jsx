import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  GraduationCap,
  FileCheck2,
  User,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Clock,
  Flame,
  Award,
  Lightbulb,
  RotateCcw,
  BookMarked,
  PenLine,
  ArrowLeft,
  ArrowRight,
  ThumbsUp,
  HelpCircle,
  Lock,
  Check,
  Calculator,
  X,
  Play,
  Layers,
  Target,
  Cpu,
  Atom,
  Languages,
  Sigma,
  Share2,
  Copy,
  Download,
  Send,
  Bot,
  KeyRound,
  Wand2,
  Loader2,
} from 'lucide-react';

// ============================================================================
// 1. SUBJECT METADATA (4 OGE Subjects: Math, Russian, Informatics, Physics)
// ============================================================================
const SUBJECTS = [
  {
    id: 'math',
    name: 'Математика',
    shortName: 'Математика',
    icon: Sigma,
    officialMinutes: 235,
    officialLabel: '3 ч 55 мин',
    accentBg: 'bg-[#FFF3EC]',
    accentText: 'text-[#C2410C]',
    accentBorder: 'border-[#FED7AA]',
    pillActive: 'bg-[#FF732B] text-white border-[#FF732B]',
    description: 'Задания №1–19: шины, листы, алгебра, геометрия и правило ≥ 2 баллов',
    filters: [
      { id: 'all', label: 'Все задания (1–19)' },
      { id: 'practice', label: '№1–5 Практика' },
      { id: 'algebra', label: '№6–14 Алгебра' },
      { id: 'geometry', label: '№15–19 Геометрия' },
    ],
  },
  {
    id: 'russian',
    name: 'Русский язык',
    shortName: 'Русский',
    icon: Languages,
    officialMinutes: 235,
    officialLabel: '3 ч 55 мин',
    accentBg: 'bg-[#F5F3FF]',
    accentText: 'text-[#6D28D9]',
    accentBorder: 'border-[#DDD6FE]',
    pillActive: 'bg-[#7C3AED] text-white border-[#7C3AED]',
    description: 'Задания №1–9: сжатое изложение, синтаксис, пунктуация, орфография и нормы',
    filters: [
      { id: 'all', label: 'Все темы' },
      { id: 'syntax', label: 'Синтаксис и пунктуация' },
      { id: 'ortho', label: 'Орфография и нормы' },
    ],
  },
  {
    id: 'informatics',
    name: 'Информатика',
    shortName: 'Информатика',
    icon: Cpu,
    officialMinutes: 150,
    officialLabel: '2 ч 30 мин',
    accentBg: 'bg-[#F0F9FF]',
    accentText: 'text-[#0369A1]',
    accentBorder: 'border-[#BAE6FD]',
    pillActive: 'bg-[#0284C7] text-white border-[#0284C7]',
    description: 'Задания №1–10: кодировки, алгебра логики, графы, алгоритмы и системы счисления',
    filters: [
      { id: 'all', label: 'Все задания' },
      { id: 'info-data', label: 'Кодировки и логика' },
      { id: 'info-algo', label: 'Графы и системы счисления' },
    ],
  },
  {
    id: 'physics',
    name: 'Физика',
    shortName: 'Физика',
    icon: Atom,
    officialMinutes: 180,
    officialLabel: '3 ч 00 мин',
    accentBg: 'bg-[#ECFDF5]',
    accentText: 'text-[#047857]',
    accentBorder: 'border-[#A7F3D0]',
    pillActive: 'bg-[#059669] text-white border-[#059669]',
    description: 'Механика, тепловые явления, электричество, оптика и ядерная физика',
    filters: [
      { id: 'all', label: 'Все разделы' },
      { id: 'mech-heat', label: 'Механика и теплота' },
      { id: 'elec-opt', label: 'Электричество и атомы' },
    ],
  },
];

// ============================================================================
// 2. HAND-DRAWN VECTOR MASCOT: СНЕЖНЫЙ БАРС ИРБИС (Clean Light EdTech Style)
// ============================================================================
function IrbisMascot({ mood = 'idle', skin = 'classic', size = 84, className = '' }) {
  const isHappy = mood === 'happy' || mood === 'celebrate';
  const isThink = mood === 'think';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      aria-label="Снежный барс Ирбис"
    >
      <circle cx="60" cy="62" r="52" fill="#FFF3EC" />
      <circle cx="60" cy="62" r="46" fill="#FFFFFF" stroke="#F0E6DF" strokeWidth="1.5" />

      <g>
        <path d="M26 44 C20 26 36 18 47 31 Z" fill="#E9EEF5" stroke="#2D3748" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M29 40 C26 30 35 25 42 33 Z" fill="#FFCCB5" />
        <path d="M94 44 C100 26 84 18 73 31 Z" fill="#E9EEF5" stroke="#2D3748" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M91 40 C94 30 85 25 78 33 Z" fill="#FFCCB5" />
      </g>

      <ellipse cx="60" cy="64" rx="36" ry="32" fill="#F8FAFC" stroke="#2D3748" strokeWidth="2.5" />
      <path d="M24 66 Q20 75 30 80" stroke="#2D3748" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M96 66 Q100 75 90 80" stroke="#2D3748" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      <g fill="#94A3B8" opacity="0.65">
        <ellipse cx="60" cy="40" rx="4.5" ry="2.6" />
        <ellipse cx="49" cy="43" rx="3.2" ry="2" transform="rotate(-18 49 43)" />
        <ellipse cx="71" cy="43" rx="3.2" ry="2" transform="rotate(18 71 43)" />
        <circle cx="34" cy="56" r="2.6" />
        <circle cx="86" cy="56" r="2.6" />
        <circle cx="38" cy="48" r="1.9" />
        <circle cx="82" cy="48" r="1.9" />
      </g>

      {isHappy ? (
        <g stroke="#1F2328" strokeWidth="2.8" strokeLinecap="round" fill="none">
          <path d="M40 59 Q46 52 52 59" />
          <path d="M68 59 Q74 52 80 59" />
        </g>
      ) : (
        <g>
          <ellipse cx="46" cy="59" rx="5.5" ry="6.2" fill="#1F2328" />
          <ellipse cx="74" cy="59" rx="5.5" ry="6.2" fill="#1F2328" />
          <circle cx="44" cy="56.5" r="2.1" fill="#FFFFFF" />
          <circle cx="72" cy="56.5" r="2.1" fill="#FFFFFF" />
          <circle cx="48" cy="61.5" r="1" fill="#93C5FD" />
          <circle cx="76" cy="61.5" r="1" fill="#93C5FD" />
          {isThink && <path d="M68 49 L81 51" stroke="#2D3748" strokeWidth="2.3" strokeLinecap="round" />}
        </g>
      )}

      <ellipse cx="60" cy="74" rx="14" ry="10" fill="#FFFFFF" />
      <path d="M55 69 Q60 66 65 69 L60 74 Z" fill="#FF732B" />

      {isHappy ? (
        <path d="M51 76 Q60 85 69 76" stroke="#2D3748" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      ) : isThink ? (
        <path d="M55 78 Q60 77 65 79" stroke="#2D3748" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M53 76 Q56.5 80 60 76 Q63.5 80 67 76" stroke="#2D3748" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      )}

      <g stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round">
        <line x1="27" y1="71" x2="39" y2="73" />
        <line x1="26" y1="77" x2="39" y2="77" />
        <line x1="93" y1="71" x2="81" y2="73" />
        <line x1="94" y1="77" x2="81" y2="77" />
      </g>

      {skin === 'glasses' && (
        <g stroke="#1E293B" strokeWidth="2.4" fill="rgba(255,255,255,0.28)">
          <rect x="36" y="52" width="20" height="14" rx="5" />
          <rect x="64" y="52" width="20" height="14" rx="5" />
          <line x1="56" y1="59" x2="64" y2="59" />
          <line x1="27" y1="57" x2="36" y2="58" />
          <line x1="84" y1="58" x2="93" y2="57" />
        </g>
      )}

      {skin === 'scarf' && (
        <g>
          <path d="M32 88 Q60 99 88 88 L85 99 Q60 109 35 99 Z" fill="#FF732B" stroke="#C2410C" strokeWidth="2" />
          <path d="M68 94 L77 110 L65 112 L59 96 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="45" y1="93" x2="47" y2="101" stroke="#FED7AA" strokeWidth="2" />
          <line x1="56" y1="95" x2="56" y2="103" stroke="#FED7AA" strokeWidth="2" />
        </g>
      )}

      {skin === 'headphones' && (
        <g>
          <path d="M23 58 C23 26 97 26 97 58" stroke="#4F46E5" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <rect x="17" y="52" width="10" height="20" rx="5" fill="#FF732B" stroke="#1E293B" strokeWidth="2" />
          <rect x="93" y="52" width="10" height="20" rx="5" fill="#FF732B" stroke="#1E293B" strokeWidth="2" />
        </g>
      )}

      {skin === 'crown' && (
        <g>
          <path
            d="M42 33 L46 16 L55 25 L60 13 L65 25 L74 16 L78 33 Z"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="24" r="2.3" fill="#FF732B" />
        </g>
      )}

      {mood === 'celebrate' && (
        <g fill="#FF732B">
          <circle cx="18" cy="24" r="3" />
          <circle cx="102" cy="28" r="2.5" fill="#22C55E" />
          <circle cx="104" cy="90" r="2.5" fill="#8B5CF6" />
        </g>
      )}
    </svg>
  );
}

// ============================================================================
// 3. CLEAN VECTOR DIAGRAMS (Math, Informatics Graphs, Physics Circuits/Optics)
// ============================================================================
function ProblemDiagram({ type }) {
  if (!type) return null;

  if (type === 'tire') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 320 155" className="w-full max-w-[300px] h-auto">
          <circle cx="88" cy="78" r="60" fill="#334155" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="88" cy="78" r="33" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <circle cx="88" cy="78" r="10" fill="#94A3B8" />
          {[0, 72, 144, 216, 288].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={88 + Math.cos(rad) * 10}
                y1={78 + Math.sin(rad) * 10}
                x2={88 + Math.cos(rad) * 32}
                y2={78 + Math.sin(rad) * 32}
                stroke="#64748B"
                strokeWidth="3"
              />
            );
          })}
          <line x1="160" y1="18" x2="160" y2="45" stroke="#FF732B" strokeWidth="2.5" />
          <line x1="154" y1="18" x2="166" y2="18" stroke="#FF732B" strokeWidth="2" />
          <line x1="154" y1="45" x2="166" y2="45" stroke="#FF732B" strokeWidth="2" />
          <text x="172" y="36" fill="#EA580C" fontSize="13" fontWeight="700">H (боковина)</text>
          <line x1="160" y1="45" x2="160" y2="111" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="154" y1="111" x2="166" y2="111" stroke="#4F46E5" strokeWidth="2" />
          <text x="172" y="83" fill="#4338CA" fontSize="13" fontWeight="700">d (диск · 25,4)</text>
          <line x1="160" y1="111" x2="160" y2="138" stroke="#FF732B" strokeWidth="2.5" />
          <line x1="154" y1="138" x2="166" y2="138" stroke="#FF732B" strokeWidth="2" />
          <text x="172" y="130" fill="#EA580C" fontSize="13" fontWeight="700">H (боковина)</text>
          <line x1="88" y1="18" x2="154" y2="18" stroke="#CBD5E1" strokeDasharray="4 3" />
          <line x1="88" y1="45" x2="154" y2="45" stroke="#CBD5E1" strokeDasharray="4 3" />
          <line x1="88" y1="111" x2="154" y2="111" stroke="#CBD5E1" strokeDasharray="4 3" />
          <line x1="88" y1="138" x2="154" y2="138" stroke="#CBD5E1" strokeDasharray="4 3" />
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Главная формула колеса: <span className="text-[#EA580C]">D = d + 2H</span>
        </div>
      </div>
    );
  }

  if (type === 'paper') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 280 150" className="w-full max-w-[270px] h-auto">
          <rect x="20" y="12" width="240" height="126" rx="4" fill="#FFFFFF" stroke="#334155" strokeWidth="2" />
          <line x1="140" y1="12" x2="140" y2="138" stroke="#334155" strokeWidth="1.8" />
          <text x="72" y="80" fill="#1E293B" fontSize="16" fontWeight="700">A1</text>
          <line x1="140" y1="75" x2="260" y2="75" stroke="#334155" strokeWidth="1.8" />
          <text x="192" y="49" fill="#4338CA" fontSize="15" fontWeight="700">A2</text>
          <line x1="200" y1="75" x2="200" y2="138" stroke="#334155" strokeWidth="1.8" />
          <text x="160" y="112" fill="#0F766E" fontSize="13" fontWeight="700">A3</text>
          <line x1="200" y1="106" x2="260" y2="106" stroke="#FF732B" strokeWidth="1.8" />
          <text x="220" y="96" fill="#EA580C" fontSize="12" fontWeight="700">A4</text>
          <line x1="230" y1="106" x2="230" y2="138" stroke="#FF732B" strokeWidth="1.5" />
          <text x="207" y="127" fill="#64748B" fontSize="10" fontWeight="700">A5</text>
          <text x="236" y="127" fill="#64748B" fontSize="10" fontWeight="700">A6</text>
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Каждый следующий формат ровно в <span className="text-[#EA580C]">2 раза меньше</span> по площади
        </div>
      </div>
    );
  }

  if (type === 'villages') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 290 140" className="w-full max-w-[280px] h-auto">
          <line x1="48" y1="112" x2="240" y2="112" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="240" y1="112" x2="240" y2="28" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
          <polyline points="228,112 228,100 240,100" fill="none" stroke="#64748B" strokeWidth="1.8" />
          <line x1="48" y1="112" x2="240" y2="28" stroke="#FF732B" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="48" cy="112" r="6" fill="#4F46E5" />
          <circle cx="240" cy="112" r="6" fill="#4F46E5" />
          <circle cx="240" cy="28" r="6" fill="#4F46E5" />
          <text x="20" y="132" fill="#1E293B" fontSize="12" fontWeight="700">Починки</text>
          <text x="218" y="132" fill="#1E293B" fontSize="12" fontWeight="700">Крынки</text>
          <text x="205" y="20" fill="#1E293B" fontSize="12" fontWeight="700">Игнатово</text>
          <text x="125" y="128" fill="#475569" fontSize="11" fontWeight="600">шоссе a</text>
          <text x="248" y="74" fill="#475569" fontSize="11" fontWeight="600">b</text>
          <text x="115" y="60" fill="#EA580C" fontSize="11" fontWeight="700">по прямой c = √(a²+b²)</text>
        </svg>
      </div>
    );
  }

  if (type === 'triangle') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 260 130" className="w-full max-w-[240px] h-auto">
          <polygon points="45,108 210,108 45,24" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points="45,94 59,94 59,108" fill="none" stroke="#4F46E5" strokeWidth="1.8" />
          <text x="24" y="72" fill="#1E293B" fontSize="13" fontWeight="700">a</text>
          <text x="122" y="124" fill="#1E293B" fontSize="13" fontWeight="700">b</text>
          <text x="135" y="58" fill="#EA580C" fontSize="13" fontWeight="700">c = √(a² + b²)</text>
        </svg>
      </div>
    );
  }

  if (type === 'circle') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 240 135" className="w-full max-w-[220px] h-auto">
          <circle cx="120" cy="68" r="54" fill="#FFFFFF" stroke="#334155" strokeWidth="2.2" />
          <circle cx="120" cy="68" r="3.5" fill="#1E293B" />
          <line x1="120" y1="68" x2="78" y2="102" stroke="#FF732B" strokeWidth="2.2" />
          <line x1="120" y1="68" x2="162" y2="102" stroke="#FF732B" strokeWidth="2.2" />
          <line x1="120" y1="14" x2="78" y2="102" stroke="#4F46E5" strokeWidth="2.2" />
          <line x1="120" y1="14" x2="162" y2="102" stroke="#4F46E5" strokeWidth="2.2" />
          <text x="125" y="66" fill="#EA580C" fontSize="12" fontWeight="700">O (2α)</text>
          <text x="126" y="25" fill="#4338CA" fontSize="12" fontWeight="700">C (α)</text>
          <text x="64" y="114" fill="#1E293B" fontSize="12" fontWeight="700">A</text>
          <text x="166" y="114" fill="#1E293B" fontSize="12" fontWeight="700">B</text>
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Вписанный угол равен <span className="text-[#4338CA]">половине центрального</span>
        </div>
      </div>
    );
  }

  if (type === 'trapezoid') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 260 125" className="w-full max-w-[240px] h-auto">
          <polygon points="75,26 185,26 225,102 35,102" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="75" y1="26" x2="75" y2="102" stroke="#FF732B" strokeWidth="2" strokeDasharray="5 3" />
          <text x="124" y="20" fill="#1E293B" fontSize="12" fontWeight="700">a</text>
          <text x="124" y="118" fill="#1E293B" fontSize="12" fontWeight="700">b</text>
          <text x="81" y="68" fill="#EA580C" fontSize="12" fontWeight="700">h</text>
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Площадь трапеции: <span className="text-[#059669]">S = (a + b) / 2 · h</span>
        </div>
      </div>
    );
  }

  if (type === 'grid') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 220 130" className="w-full max-w-[210px] h-auto">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={20 + i * 22} y1="15" x2={20 + i * 22} y2="115" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="20" y1={15 + i * 20} x2="196" y2={15 + i * 20} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          <polygon points="42,95 174,95 108,15" fill="rgba(79, 70, 229, 0.14)" stroke="#4F46E5" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="108" y1="15" x2="108" y2="95" stroke="#FF732B" strokeWidth="2" strokeDasharray="4 3" />
          <text x="114" y="60" fill="#EA580C" fontSize="11" fontWeight="700">h = 4</text>
          <text x="94" y="110" fill="#1E293B" fontSize="11" fontWeight="700">a = 6</text>
        </svg>
      </div>
    );
  }

  if (type === 'graph') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 300 130" className="w-full max-w-[280px] h-auto">
          {/* Edges */}
          <line x1="40" y1="65" x2="115" y2="28" stroke="#0284C7" strokeWidth="2.4" />
          <line x1="40" y1="65" x2="125" y2="104" stroke="#94A3B8" strokeWidth="2" />
          <line x1="115" y1="28" x2="195" y2="28" stroke="#0284C7" strokeWidth="2.4" />
          <line x1="115" y1="28" x2="125" y2="104" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="195" y1="28" x2="262" y2="65" stroke="#0284C7" strokeWidth="2.4" />
          <line x1="125" y1="104" x2="262" y2="65" stroke="#94A3B8" strokeWidth="2" />
          {/* Weights */}
          <text x="68" y="39" fill="#0369A1" fontSize="12" fontWeight="700">2</text>
          <text x="72" y="99" fill="#64748B" fontSize="12" fontWeight="700">4</text>
          <text x="150" y="21" fill="#0369A1" fontSize="12" fontWeight="700">3</text>
          <text x="232" y="39" fill="#0369A1" fontSize="12" fontWeight="700">2</text>
          <text x="195" y="98" fill="#64748B" fontSize="12" fontWeight="700">4</text>
          {/* Nodes */}
          {[
            { x: 40, y: 65, l: 'A' },
            { x: 115, y: 28, l: 'B' },
            { x: 125, y: 104, l: 'C' },
            { x: 195, y: 28, l: 'D' },
            { x: 262, y: 65, l: 'E' },
          ].map((n) => (
            <g key={n.l}>
              <circle cx={n.x} cy={n.y} r="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" />
              <text x={n.x} y={n.y + 4.5} textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
                {n.l}
              </text>
            </g>
          ))}
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Кратчайший путь A → B → D → E = <span className="text-[#0369A1]">2 + 3 + 2 = 7</span>
        </div>
      </div>
    );
  }

  if (type === 'circuit') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 290 120" className="w-full max-w-[270px] h-auto">
          {/* Wires */}
          <polyline points="45,34 80,34" fill="none" stroke="#334155" strokeWidth="2.4" />
          <polyline points="130,34 165,34" fill="none" stroke="#334155" strokeWidth="2.4" />
          <polyline points="215,34 250,34 250,92 45,92 45,34" fill="none" stroke="#334155" strokeWidth="2.4" />
          {/* Resistors */}
          <rect x="80" y="22" width="50" height="24" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="105" y="38" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">R₁</text>
          <rect x="165" y="22" width="50" height="24" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="190" y="38" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">R₂</text>
          {/* Battery */}
          <rect x="130" y="80" width="36" height="24" fill="#F8FAFC" />
          <line x1="142" y1="80" x2="142" y2="104" stroke="#FF732B" strokeWidth="3.5" />
          <line x1="154" y1="85" x2="154" y2="99" stroke="#334155" strokeWidth="2.4" />
          <text x="130" y="75" fill="#EA580C" fontSize="11" fontWeight="700">U (источник)</text>
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Последовательно: <span className="text-[#047857]">R = R₁ + R₂</span> · Закон Ома: <span className="text-[#EA580C]">I = U / R</span>
        </div>
      </div>
    );
  }

  if (type === 'mirror') {
    return (
      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 my-3 flex flex-col items-center">
        <svg viewBox="0 0 260 120" className="w-full max-w-[240px] h-auto">
          {/* Mirror surface */}
          <line x1="30" y1="96" x2="230" y2="96" stroke="#334155" strokeWidth="3" />
          {/* Normal */}
          <line x1="130" y1="18" x2="130" y2="96" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Incident & Reflected rays */}
          <line x1="65" y1="24" x2="130" y2="96" stroke="#FF732B" strokeWidth="2.5" />
          <line x1="130" y1="96" x2="195" y2="24" stroke="#059669" strokeWidth="2.5" />
          <text x="98" y="60" fill="#EA580C" fontSize="12" fontWeight="700">α</text>
          <text x="150" y="60" fill="#047857" fontSize="12" fontWeight="700">β = α</text>
          <text x="134" y="25" fill="#64748B" fontSize="10" fontWeight="600">перпендикуляр</text>
        </svg>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Угол падения равен углу отражения: <span className="text-[#047857]">α = β</span>
        </div>
      </div>
    );
  }

  return null;
}

// ============================================================================
// 4. FOXFORD-STYLE TEXTBOOK DATA (ALL 4 SUBJECTS!)
// ============================================================================
const TEXTBOOK_BY_SUBJECT = {
  math: [
    {
      id: 'tires',
      number: '№1–5',
      category: 'practice',
      categoryLabel: 'Практика',
      title: 'Шины и маркировка колеса',
      subtitle: 'Как переводить 175/70 R12 в миллиметры и не терять двойку перед H',
      points: 'До 5 баллов',
      readTime: '6 мин',
      diagram: 'tire',
      algorithm: [
        'Выпиши три числа из маркировки B/P R d: ширина B (в мм), процент P (для высоты H) и диаметр диска d (в дюймах).',
        'Найди высоту боковины: H = B · (P / 100). Например, для 175/70 это 175 · 0,7 = 122,5 мм.',
        'Переведи диаметр диска из дюймов в миллиметры: d_мм = d · 25,4.',
        'Собери диаметр всего колеса: D = d_мм + 2 · H. Обязательно умножай H на 2 — боковина есть и сверху, и снизу.',
      ],
      demoExample: {
        badge: 'Демоверсия ОГЭ-2027 (ФИПИ)',
        shortCondition: 'Найдите диаметр колеса автомобиля, выходящего с завода, с маркировкой 175/70 R12. Ответ дайте в миллиметрах.',
        fullCondition:
          'Для маркировки автомобильных шин применяется единая система обозначений. Первое число обозначает ширину шины B в миллиметрах. Второе число — процентное отношение высоты боковины H к ширине шины. За буквой R идёт диаметр диска d в дюймах (1 дюйм = 25,4 мм). Завод устанавливает шины 175/70 R12. Найдите диаметр колеса D в миллиметрах.',
        steps: [
          'Высота боковины: H = 175 · 0,70 = 122,5 мм.',
          'Диаметр диска в мм: d = 12 · 25,4 = 304,8 мм.',
          'Диаметр колеса: D = 304,8 + 2 · 122,5 = 304,8 + 245 = 549,8 мм.',
        ],
        answer: '549,8',
      },
      prototypes: [
        {
          name: 'Диаметр колеса D',
          formula: 'D = d · 25,4 + 2 · B · (P / 100)',
          mini: 'Пример 195/65 R15 → d = 381, H = 126,75 → D = 634,5 мм.',
        },
        {
          name: 'Увеличение радиуса (клиренс)',
          formula: 'ΔR = (D₂ − D₁) / 2',
          mini: 'Если спрашивают про радиус, не забудь поделить разницу диаметров пополам.',
        },
      ],
      mistakes: [
        'Прибавляют одну высоту боковины H вместо двух (D = d + H вместо d + 2H).',
        'Забывают перевести дюймы в миллиметры (умножить на 25,4).',
        'Путают диаметр D и радиус R в вопросах про дорожный просвет.',
      ],
      practice: [
        {
          id: 'tires-p1',
          source: 'Сборник И. В. Ященко, Вариант 1',
          question: 'Найдите диаметр колеса автомобиля с маркировкой шин 235/60 R18. Ответ дайте в миллиметрах.',
          hint: 'Сначала найди d = 18 · 25,4 и H = 235 · 0,6. Потом сложи d + 2H.',
          answer: '739.2',
          solution: [
            '1) Диаметр диска: d = 18 · 25,4 = 457,2 мм.',
            '2) Высота боковины: H = 235 · 0,60 = 141 мм.',
            '3) Диаметр колеса: D = 457,2 + 2 · 141 = 739,2 мм.',
          ],
        },
        {
          id: 'tires-p2',
          source: 'Тренировочная задача ФИПИ',
          question: 'Найдите диаметр колеса с маркировкой 185/60 R14. Ответ дайте в миллиметрах.',
          hint: 'd = 14 · 25,4 = 355,6 мм; H = 185 · 0,6 = 111 мм.',
          answer: '577.6',
          solution: [
            '1) d = 14 · 25,4 = 355,6 мм.',
            '2) H = 185 · 0,60 = 111 мм.',
            '3) D = 355,6 + 2 · 111 = 577,6 мм.',
          ],
        },
      ],
    },
    {
      id: 'paper',
      number: '№1–5',
      category: 'practice',
      categoryLabel: 'Практика',
      title: 'Листы бумаги A0–A7',
      subtitle: 'Как быстро считать площади, размеры сторон и количество листов без зазубривания',
      points: 'До 5 баллов',
      readTime: '5 мин',
      diagram: 'paper',
      algorithm: [
        'Запомни порядок: чем больше цифра после A, тем МЕНЬШЕ лист (A0 — самый большой, A7 — самый маленький).',
        'При переходе на 1 шаг (A3 → A4) площадь делится на 2, а прежняя ширина становится новой длиной.',
        'Количество листов меньшего формата из большего равно 2^(разность номеров). Из A2 выйдет 2^(5−2) = 8 листов A5.',
        'Проверь единицы ответа (мм или см²) и правило округления (например, до кратного 10).',
      ],
      demoExample: {
        badge: 'Сборник И. В. Ященко, Вариант 5',
        shortCondition: 'Лист формата A5 имеет размеры 210 × 148 мм. Найдите площадь листа A7 в см², округлив до ближайшего числа, кратного 10.',
        fullCondition:
          'Если лист формата A0 разрезать пополам параллельно меньшей стороне, получатся два листа формата A1. Известно, что лист A5 имеет размеры 210 мм на 148 мм. Найдите площадь листа A7 в квадратных сантиметрах, округлив ответ до ближайшего целого числа, кратного 10.',
        steps: [
          'Переведём размеры A5 в см: 21 см и 14,8 см.',
          'Площадь A5: S(A5) = 21 · 14,8 = 310,8 см².',
          'Площадь A7 в 4 раза меньше: 310,8 / 4 = 77,7 см². Округляем до кратного 10 → 80.',
        ],
        answer: '80',
      },
      prototypes: [
        {
          name: 'Длина следующего формата',
          formula: 'Длина A(n+1) = Ширина A(n)',
          mini: 'Лист A3 = 420 × 297 мм → значит длина листа A4 равна 297 мм.',
        },
        {
          name: 'Сколько листов поместится',
          formula: 'N = 2^(k − m)',
          mini: 'Из одного листа A2 получится 2^(5−2) = 8 листов A5.',
        },
      ],
      mistakes: [
        'Считают, что A5 больше A3.',
        'Путают мм² и см² (1 см² = 100 мм²).',
        'Забывают округлить ответ до кратного 10.',
      ],
      practice: [
        {
          id: 'paper-p1',
          source: 'Типовая задача ОГЭ',
          question: 'Сколько листов формата A5 получится из одного листа формата A2?',
          hint: 'При каждом разрезании число листов удваивается: 2^(5−2).',
          answer: '8',
          solution: ['1) A2 → A3 (2) → A4 (4) → A5 (8). Ответ: 8.'],
        },
        {
          id: 'paper-p2',
          source: 'Учебник ОГЭ',
          question: 'Размеры листа A3 составляют 420 мм × 297 мм. Найдите длину большей стороны листа A4 в миллиметрах.',
          hint: 'Бывшая ширина 297 мм становится новой длиной.',
          answer: '297',
          solution: ['1) Режем сторону 420 пополам → 297 × 210 мм. Большая сторона: 297.'],
        },
      ],
    },
    {
      id: 'villages',
      number: '№1–5',
      category: 'practice',
      categoryLabel: 'Практика',
      title: 'Деревни, дороги и время пути',
      subtitle: 'Шоссе под прямым углом, просёлочная дорога по Пифагору и перевод часов в минуты',
      points: 'До 5 баллов',
      readTime: '5 мин',
      diagram: 'villages',
      algorithm: [
        'Отметь на схеме все деревни из текста и подпиши расстояния вдоль шоссе.',
        'По шоссе через поворот — складываем длины. По прямой — применяем Пифагора: c = √(a² + b²).',
        'Время ищи по формуле t = S / v, затем умножь на 60, чтобы перевести часы в минуты.',
      ],
      demoExample: {
        badge: 'Сборник И. В. Ященко, Вариант 3',
        shortCondition: 'Из Починок в Игнатово через Крынки проложено шоссе длиной 16 + 30 км. Скорость велосипедиста 20 км/ч. Сколько минут займёт путь?',
        fullCondition:
          'Из деревни Починки в Игнатово можно проехать по шоссе до деревни Крынки (16 км), повернуть под прямым углом и проехать ещё 30 км до Игнатово. По шоссе велосипедисты едут со скоростью 20 км/ч. Сколько минут займёт дорога?',
        steps: [
          'Расстояние по шоссе: S = 16 + 30 = 46 км.',
          'Время в часах: 46 / 20 = 2,3 часа.',
          'Переводим в минуты: 2,3 · 60 = 138 минут.',
        ],
        answer: '138',
      },
      prototypes: [
        { name: 'Расстояние по прямой', formula: 'c = √(a² + b²)', mini: 'Катеты 6 и 8 км → по прямой 10 км.' },
        { name: 'Время в минутах', formula: 't_мин = (S / v) · 60', mini: 'Удобно сначала умножать на 60, потом делить.' },
      ],
      mistakes: [
        'Забывают извлечь квадратный корень (пишут 100 вместо 10).',
        'Забывают перевести часы в минуты.',
      ],
      practice: [
        {
          id: 'vil-p1',
          source: 'Прототип ФИПИ',
          question: 'От деревни А до поворота В — 6 км, от В до С (под прямым углом) — 8 км. Найдите расстояние от А до С по прямой в км.',
          hint: 'Примени теорему Пифагора: c = √(6² + 8²).',
          answer: '10',
          solution: ['1) c = √(36 + 64) = √100 = 10 км.'],
        },
        {
          id: 'vil-p2',
          source: 'Прототип ОГЭ',
          question: 'По прямой между деревнями 20 км. Скорость велосипедиста 25 км/ч. Сколько минут займёт путь?',
          hint: 't = (20 / 25) · 60.',
          answer: '48',
          solution: ['1) 20 / 25 = 0,8 часа; 0,8 · 60 = 48 минут.'],
        },
      ],
    },
    {
      id: 'house-bath',
      number: '№1–5',
      category: 'practice',
      categoryLabel: 'Практика',
      title: 'Участок, баня, печь и тарифы',
      subtitle: 'Площадь по клеткам, объём парной, установка печи и мобильный тариф',
      points: 'До 5 баллов',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'В плане участка проверь сторону клетки: если сторона 2 м, площадь одной клетки = 4 м².',
        'Объём парной: V = a · b · h.',
        'В цене электрической печи не забудь кабель и доставку.',
      ],
      demoExample: {
        badge: 'Сборник И. В. Ященко, Вариант 7',
        shortCondition: 'Электрическая печь стоит 18 500 ₽, кабель — 8 000 ₽, доставка — 1 800 ₽. Найдите общую стоимость.',
        fullCondition:
          'Для бани выбрана электрическая печь за 18 500 ₽. Установка требует подведения специального кабеля за 8 000 ₽. Доставка стоит 1 800 ₽. Во сколько рублей обойдётся покупка с установкой и доставкой?',
        steps: ['18 500 + 8 000 + 1 800 = 28 300 ₽.'],
        answer: '28300',
      },
      prototypes: [
        { name: 'Объём парной', formula: 'V = a · b · h', mini: '3,5 × 2,2 × 2 м → 15,4 м³.' },
        { name: 'Упаковки плитки', formula: 'Округляй ВВЕРХ', mini: '5,75 упаковки → берём 6 упаковок.' },
      ],
      mistakes: [
        'Забывают умножать число клеток на 4 м² при стороне клетки 2 м.',
        'Забывают прибавить кабель или доставку.',
      ],
      practice: [
        {
          id: 'bath-p1',
          source: 'Прототип ФИПИ (Баня)',
          question: 'Длина парной 3,5 м, ширина 2,2 м, высота 2 м. Найдите объём парной в м³.',
          hint: '3,5 · 2 = 7; 7 · 2,2 = ?',
          answer: '15.4',
          solution: ['1) V = 3,5 · 2,2 · 2 = 15,4 м³.'],
        },
        {
          id: 'bath-p2',
          source: 'Учебник ОГЭ (Участок)',
          question: 'Найдите площадь участка 10 м × 8 м с вырезом 2 м × 3 м (в м²).',
          hint: '10 · 8 − 2 · 3.',
          answer: '74',
          solution: ['1) 80 − 6 = 74 м².'],
        },
      ],
    },
    {
      id: 'algebra-calc',
      number: '№6–8',
      category: 'algebra',
      categoryLabel: 'Алгебра',
      title: 'Дроби, степени и корни',
      subtitle: 'Быстрый счёт в №6 и свойства степеней в №8',
      points: '3 балла',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'В №6 переводи дроби в десятичные (1/4 = 0,25; 1/5 = 0,2) или сокращай до умножения.',
        'В №8 сначала упрости степени, и только потом подставляй число.',
      ],
      demoExample: {
        badge: 'База ФИПИ (№8)',
        shortCondition: 'Найдите значение выражения (a¹² · a⁻⁴) / a⁶ при a = 5.',
        fullCondition: 'Упростите степенное выражение (a¹² · a⁻⁴) / a⁶ и найдите его значение при a = 5.',
        steps: ['a¹² · a⁻⁴ = a⁸.', 'a⁸ / a⁶ = a².', 'При a = 5: 5² = 25.'],
        answer: '25',
      },
      prototypes: [
        { name: 'Степени', formula: 'aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ / aⁿ = aᵐ⁻ⁿ', mini: 'Всегда упрощай до подстановки!' },
      ],
      mistakes: ['При умножении степеней перемножают показатели вместо сложения.'],
      practice: [
        {
          id: 'alg-p1',
          source: 'Банк ФИПИ · №6',
          question: 'Найдите значение выражения: (4,8 · 0,4) / 0,6.',
          hint: '4,8 / 0,6 = 8.',
          answer: '3.2',
          solution: ['1) 4,8 / 0,6 = 8; 8 · 0,4 = 3,2.'],
        },
        {
          id: 'alg-p2',
          source: 'Банк ФИПИ · №6',
          question: 'Найдите значение выражения: 1/4 + 0,07.',
          hint: 'Переведи 1/4 в десятичную дробь: 1/4 = 0,25.',
          answer: '0.32',
          solution: ['1) 1/4 = 0,25.', '2) 0,25 + 0,07 = 0,32.'],
        },
      ],
    },
    {
      id: 'equations-prob',
      number: '№9–10',
      category: 'algebra',
      categoryLabel: 'Алгебра',
      title: 'Уравнения и вероятность',
      subtitle: 'Дискриминант и формула P = m / n',
      points: '2 балла',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'В №9 найди D = b² − 4ac и проверь, какой корень просят в ответ: больший или меньший.',
        'В №10 дели «нужные» исходы на ВСЕ исходы. Ответ всегда от 0 до 1.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ (№10)',
        shortCondition: 'На экзамене 20 билетов, Сергей не выучил 3. Найдите вероятность выученного билета.',
        fullCondition: 'На экзамене 20 билетов, Сергей не выучил 3 из них. Найдите вероятность того, что ему попадётся выученный билет.',
        steps: ['Выученных: 20 − 3 = 17.', 'P = 17 / 20 = 0,85.'],
        answer: '0,85',
      },
      prototypes: [
        { name: 'Квадратное уравнение', formula: 'D = b² − 4ac', mini: 'x² − 7x + 12 = 0 → корни 3 и 4.' },
      ],
      mistakes: ['В №9 записывают меньший корень вместо большего.'],
      practice: [
        {
          id: 'eq-p1',
          source: 'Банк ФИПИ · №9',
          question: 'Решите x² − 7x + 12 = 0. В ответ запишите больший из корней.',
          hint: 'D = 49 − 48 = 1.',
          answer: '4',
          solution: ['1) Корни 3 и 4. Больший: 4.'],
        },
        {
          id: 'eq-p2',
          source: 'Банк ФИПИ · №10',
          question: 'В магазине из 25 сумок в среднем 2 имеют скрытый дефект. Найдите вероятность купить сумку без дефекта.',
          hint: 'Без дефекта 25 − 2 = 23 сумки. Раздели 23 на 25.',
          answer: '0.92',
          solution: ['1) Качественных сумок: 23.', '2) P = 23 / 25 = 0,92.'],
        },
      ],
    },
    {
      id: 'progressions',
      number: '№11–14',
      category: 'algebra',
      categoryLabel: 'Алгебра',
      title: 'Графики, формулы и прогрессии',
      subtitle: 'Знаки параболы и арифметическая прогрессия №14',
      points: '4 балла',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'В №14 формула есть в справочнике ОГЭ: aₙ = a₁ + d(n − 1).',
        'Всегда умножай разность d на (n − 1), а не на n.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ (№14)',
        shortCondition: 'В первом ряду 4 места, в каждом следующем на 3 больше. Сколько мест в 7-м ряду?',
        fullCondition: 'В амфитеатре 12 рядов. В первом ряду 4 места, а в каждом следующем на 3 места больше. Сколько мест в 7-м ряду?',
        steps: ['a₇ = 4 + 3 · (7 − 1) = 4 + 18 = 22.'],
        answer: '22',
      },
      prototypes: [
        { name: 'Арифметическая прогрессия', formula: 'aₙ = a₁ + d(n − 1)', mini: 'a₁ = 4, d = 3 → a₇ = 22.' },
      ],
      mistakes: ['Умножают d на n вместо (n − 1).'],
      practice: [
        {
          id: 'prog-p1',
          source: 'Банк ФИПИ · №14',
          question: 'Дана прогрессия: a₁ = 4, d = 3. Найдите a₇.',
          hint: '4 + 3 · 6.',
          answer: '22',
          solution: ['1) a₇ = 4 + 18 = 22.'],
        },
      ],
    },
    {
      id: 'geometry-core',
      number: '№15–17',
      category: 'geometry',
      categoryLabel: 'Геометрия',
      title: 'Треугольники, окружность, трапеция',
      subtitle: 'Обязательные 2 балла по геометрии для сдачи ОГЭ',
      points: '3 балла (обяз. ≥ 2!)',
      readTime: '6 мин',
      diagram: 'circle',
      algorithm: [
        'В №15 ищи Пифагора (c² = a² + b²) или сумму углов треугольника (180°).',
        'В №16 вписанный угол всегда в 2 раза меньше центрального на ту же дугу.',
        'В №17 формулы площадей трапеции и ромба есть в справочных материалах.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ (№16)',
        shortCondition: 'Центральный угол AOB равен 84°. Найдите вписанный угол ACB на ту же дугу AB.',
        fullCondition: 'Точки A, B и C лежат на окружности с центром O. Центральный угол AOB равен 84°. Найдите вписанный угол ACB.',
        steps: ['∠ACB = ∠AOB / 2 = 84° / 2 = 42°.'],
        answer: '42',
      },
      prototypes: [
        { name: 'Теорема Пифагора', formula: 'c = √(a² + b²)', mini: 'Катеты 9 и 12 → гипотенуза 15.' },
        { name: 'Площадь трапеции', formula: 'S = ((a + b) / 2) · h', mini: 'Основания 8 и 14, h = 5 → 55.' },
      ],
      mistakes: ['Умножают центральный угол на 2 вместо деления на 2.'],
      practice: [
        {
          id: 'geo-p1',
          source: 'Банк ФИПИ · №15',
          question: 'Катеты прямоугольного треугольника равны 9 и 12. Найдите гипотенузу.',
          hint: '√(9² + 12²).',
          answer: '15',
          solution: ['1) √(81 + 144) = √225 = 15.'],
        },
        {
          id: 'geo-p2',
          source: 'Банк ФИПИ · №17',
          question: 'Основания трапеции равны 8 и 14, а высота равна 5. Найдите площадь трапеции.',
          hint: 'S = ((8 + 14) / 2) · 5.',
          answer: '55',
          solution: ['1) (8 + 14) / 2 = 11.', '2) 11 · 5 = 55.'],
        },
      ],
    },
    {
      id: 'geometry-grid',
      number: '№18–19',
      category: 'geometry',
      categoryLabel: 'Геометрия',
      title: 'Фигуры на клетках и утверждения',
      subtitle: 'Два самых быстрых балла по геометрии',
      points: '2 балла',
      readTime: '4 мин',
      diagram: 'grid',
      algorithm: [
        'В №18 считай основание и высоту по линиям сетки и не забудь делить на 2 для треугольника.',
        'В №19 внимательно проверяй слова «всегда», «любой» и частицу «НЕ».',
      ],
      demoExample: {
        badge: 'Банк ФИПИ (№18)',
        shortCondition: 'На клетчатой бумаге 1 × 1 треугольник с основанием 6 и высотой 4. Найдите площадь.',
        fullCondition: 'На клетчатой бумаге с размером клетки 1 × 1 изображён треугольник (основание 6, высота 4). Найдите его площадь.',
        steps: ['S = (6 · 4) / 2 = 12.'],
        answer: '12',
      },
      prototypes: [
        { name: 'Площадь по клеткам', formula: 'S = (a · h) / 2', mini: 'Выбирай сторону ровно по линиям сетки.' },
      ],
      mistakes: ['Забывают разделить на 2 в формуле площади треугольника.'],
      practice: [
        {
          id: 'grid-p1',
          source: 'Банк ФИПИ · №19',
          question: 'Какое утверждение верно? 1) Сумма углов треугольника 90°. 2) Диагонали ромба перпендикулярны. 3) Через точку проходит ровно одна прямая.',
          hint: 'Сумма углов треугольника 180°, а у ромба диагонали пересекаются под углом 90°.',
          answer: '2',
          solution: ['Верно только утверждение 2.'],
        },
      ],
    },
  ],

  russian: [
    {
      id: 'rus-izlozh',
      number: '№1',
      category: 'syntax',
      categoryLabel: 'Изложение',
      title: 'Сжатое изложение (микротемы)',
      subtitle: 'Как выделить 3 главные микротемы, убрать лишнее и не потерять баллы за сжатие',
      points: 'До 6 баллов',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'В тексте изложения на ОГЭ почти всегда ровно 3 абзаца = 3 микротемы. Выделяй главную мысль каждого абзаца.',
        'Применяй три приёма сжатия: исключение (убрать лишние детали и повторы), обобщение (заменить список одним словом) и упрощение.',
        'Итоговый объём сжатого изложения должен быть не менее 70 слов — иначе работу не засчитают.',
      ],
      demoExample: {
        badge: 'ФИПИ · Задание №1 (Изложение)',
        shortCondition: 'Сколько абзацев (микротем) обычно содержит текст сжатого изложения ОГЭ и каков минимальный объём в словах?',
        fullCondition: 'В задании №1 ОГЭ по русскому языку необходимо прослушать текст дважды и написать сжатое изложение, передав главное содержание каждой микротемы (обычно 3 абзаца). Минимальный объём — 70 слов.',
        steps: [
          'Стандартное количество микротем (абзацев): 3.',
          'Минимальный объём для зачёта: 70 слов.',
        ],
        answer: '70',
      },
      prototypes: [
        { name: 'Исключение деталей', formula: 'Убираем вводные, повторы, длинные примеры', mini: 'Оставляем только главную мысль абзаца.' },
        { name: 'Обобщение', formula: 'яблоки, груши, сливы → фрукты', mini: 'Заменяем ряд однородных одним ёмким словом.' },
      ],
      mistakes: [
        'Пишут меньше 70 слов (за объём < 70 слов ставят 0 баллов по критериям грамотности).',
        'Объединяют все 3 микротемы в один сплошной абзац без красной строки.',
      ],
      practice: [
        {
          id: 'rus-izl-1',
          source: 'Требования ФИПИ · №1',
          question: 'Каков минимальный объём слов для сжатого изложения на ОГЭ по русскому языку? Введите число.',
          hint: 'Меньше этого числа слов работа получает 0 баллов за грамотность.',
          answer: '70',
          solution: ['Минимальный объём сжатого изложения на ОГЭ — 70 слов.'],
        },
      ],
    },
    {
      id: 'rus-syntax',
      number: '№2–3',
      category: 'syntax',
      categoryLabel: 'Синтаксис',
      title: 'Грамматическая основа предложения',
      subtitle: 'Как не перепутать подлежащее с дополнением и найти составное сказуемое',
      points: '2 балла',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'Подлежащее отвечает ТОЛЬКО на вопросы «кто?» или «что?» (именительный падеж). Слова в винительном падеже («книгу», «меня») — это НЕ подлежащее!',
        'Проверь, не является ли сказуемое составным глагольным («начал читать», «хочу успеть») или составным именным («был врачом», «становится тише»).',
        'В односоставных предложениях («На улице стемнело», «Мне холодно») подлежащего нет вообще — основа состоит только из сказуемого.',
      ],
      demoExample: {
        badge: 'ФИПИ · Задание №2',
        shortCondition: 'Определите грамматическую основу в предложении: «К вечеру на улице быстро стемнело».',
        fullCondition: 'Прочитайте предложение: «К вечеру на улице быстро стемнело». Определите тип предложения и его грамматическую основу.',
        steps: [
          'Ищем действие: «стемнело» — сказуемое.',
          'Можно ли подставить подлежащее «оно»? Нет, действие происходит само по себе (безличное односоставное).',
          'Грамматическая основа: «стемнело».',
        ],
        answer: 'стемнело',
      },
      prototypes: [
        { name: 'СГС (составное глагольное)', formula: 'вспомогат. глагол + инфинитив', mini: '«Он начал готовиться» → основа «он начал готовиться».' },
        { name: 'СИС (составное именное)', formula: 'глагол-связка + именная часть', mini: '«Брат стал инженером» → основа «брат стал инженером».' },
      ],
      mistakes: [
        'Включают в подлежащее слово в винительном падеже (например, «книгу» в «Книгу читал Петя»).',
        'Обрывают составное сказуемое на первом слове («начал» вместо «начал читать»).',
      ],
      practice: [
        {
          id: 'rus-syn-1',
          source: 'Тренировка №2–3',
          question: 'Сколько грамматических основ в предложении: «Солнце скрылось за лесом, и над рекой поднялся густой туман»? Введите число.',
          hint: 'Первая основа: «солнце скрылось». Найди вторую после союза «и».',
          answer: '2',
          solution: ['1) Основа 1: солнце скрылось.', '2) Основа 2: туман поднялся. Итого: 2.'],
        },
      ],
    },
    {
      id: 'rus-punct',
      number: '№4–5',
      category: 'syntax',
      categoryLabel: 'Пунктуация',
      title: 'Запятые, тире и двоеточие',
      subtitle: 'Причастный оборот, деепричастия, вводные слова и границы придаточных',
      points: '2 балла',
      readTime: '6 мин',
      diagram: null,
      algorithm: [
        'Причастный оборот выделяется запятыми, если стоит ПОСЛЕ определяемого слова («книга, прочитанная мной»). Перед определяемым словом — запятой обычно нет!',
        'Деепричастный оборот («глядя в окно», «закрыв дверь») выделяется запятыми ВСЕГДА, кроме фразеологизмов («работать спустя рукава»).',
        'В сложноподчинённом предложении (СПП) ставь запятые на обеих границах придаточного («Мы вышли, когда дождь стих, и пошли в парк»).',
      ],
      demoExample: {
        badge: 'ФИПИ · Задание №5',
        shortCondition: 'Расставьте запятые: «Книга(1) прочитанная мной летом(2) оказалась(3) очень интересной».',
        fullCondition: 'Укажите цифры, на месте которых должны стоять запятые: «Книга(1) прочитанная мной летом(2) оказалась(3) очень интересной».',
        steps: [
          'Определяемое слово «книга» стоит ДО причастного оборота «прочитанная мной летом».',
          'Выделяем оборот запятыми с двух сторон — цифры 1 и 2.',
          'На месте (3) запятая не нужна: нельзя разделять сказуемое «оказалась интересной».',
        ],
        answer: '12',
      },
      prototypes: [
        { name: 'Тире между подлежащим и сказуемым', formula: 'Сущ. (Им.п.) — Сущ. (Им.п.)', mini: '«Байкал — самое глубокое озеро в мире».' },
        { name: 'Вводные слова', formula: 'кажется, конечно, во-первых', mini: 'Но слова «вдруг», «даже», «якобы», «будто» НИКОГДА не вводные!' },
      ],
      mistakes: [
        'Выделяют запятыми слова «однако» в значении «но» или «наконец» в значении «в конце концов».',
        'Забывают закрыть придаточное предложение второй запятой.',
      ],
      practice: [
        {
          id: 'rus-punc-1',
          source: 'Банк ФИПИ · №5',
          question: 'Укажите цифры, где нужны запятые (слитно, например 12): «Мы вышли из дома(1) когда дождь уже закончился(2) и пошли(3) к парку».',
          hint: 'Придаточное «когда дождь уже закончился» нужно выделить с двух сторон.',
          answer: '12',
          solution: ['1) Цифры 1 и 2 выделяют придаточное времени.', '2) На месте 3 запятая не нужна. Ответ: 12.'],
        },
      ],
    },
    {
      id: 'rus-ortho',
      number: '№6–7',
      category: 'ortho',
      categoryLabel: 'Орфография',
      title: 'Приставки, корни и Н/НН',
      subtitle: 'ПРИ-/ПРЕ-, З/С на конце приставок и все исключения на Н/НН',
      points: '2 балла',
      readTime: '6 мин',
      diagram: null,
      algorithm: [
        'ПРИ- пишется при значении: приближение, присоединение, близость (пришкольный), неполнота действия (приоткрыть). ПРЕ- = «очень» (премудрый) или «пере-» (преодолеть).',
        'На конце приставок БЕЗ-/БЕС-, РАЗ-/РАС- перед глухими пишется С (бесшумный), перед звонкими — З (беззвучный). Приставки «З-» не существует (сделать, сдать)!',
        'В прилагательных: -ИН-, -АН-, -ЯН- → одна Н (песчаный, кожаный), исключения: оловянный, деревянный, стеклянный. В -ОНН-, -ЕНН- → НН (утренний), исключение: ветреный.',
      ],
      demoExample: {
        badge: 'ФИПИ · Задание №6',
        shortCondition: 'Объясните написание слов «пришкольный» и «стеклянный».',
        fullCondition: 'Почему в слове «пришкольный» пишется приставка ПРИ-, а в слове «стеклянный» — две буквы Н?',
        steps: [
          '«Пришкольный» — значение пространственной близости («около школы») → пишется ПРИ-.',
          '«Стеклянный» — слово-исключение из правила про суффикс -ЯН- (оловянный, деревянный, стеклянный) → НН.',
        ],
        answer: 'пришкольный',
      },
      prototypes: [
        { name: 'Исключения Н/НН', formula: 'оловянный, деревянный, стеклянный; ветреный', mini: 'Но «безветренный» уже с НН из-за приставки!' },
        { name: 'Чередующиеся корни', formula: 'ЛАГ/ЛОЖ, РАСТ/РАЩ/РОС, ГАР/ГОР', mini: 'В корне ГОР без ударения всегда О (загореть).' },
      ],
      mistakes: [
        'Путают слово «сделать» и пытаются применить правило З/С (приставки З- не бывает!).',
        'Забывают, что «ветреный» пишется с одной Н, а «безветренный» — с двумя.',
      ],
      practice: [
        {
          id: 'rus-ort-1',
          source: 'Тренировка №6–7',
          question: 'В каком ряду во всех словах пишется НН? 1) стеклянный, утренний 2) песчаный, ветреный 3) кожаный, серебряный. Введите номер.',
          hint: 'Вспомни исключение «стеклянный» и суффикс -ЕНН-.',
          answer: '1',
          solution: ['1) Стеклянный (искл.) и утренний (-енн-) — оба с НН. Ответ: 1.'],
        },
        {
          id: 'rus-ort-2',
          source: 'Тренировка №6–7',
          question: 'В каком слове на месте пропуска пишется И? 1) пр..одолеть 2) пр..вокзальный 3) пр..мудрый. Введите номер.',
          hint: 'Близость к вокзалу → ПРИ-.',
          answer: '2',
          solution: ['1) преодолеть (=пере-), 2) привокзальный (близость), 3) премудрый (=очень). Ответ: 2.'],
        },
      ],
    },
    {
      id: 'rus-phrase',
      number: '№8–9',
      category: 'ortho',
      categoryLabel: 'Нормы и словосочетания',
      title: 'Замена словосочетаний и нормы',
      subtitle: 'Самый надёжный балл в ОГЭ по русскому: согласование ↔ управление',
      points: '2 балла',
      readTime: '4 мин',
      diagram: null,
      algorithm: [
        'В №9 всегда оставляй ГЛАВНОЕ слово неизменным! Меняется только зависимое слово.',
        'Согласование (прил. + сущ.: «деревянный стол») → Управление (сущ. + сущ. с предлогом или без: «стол из дерева»).',
        'Управление → Согласование («берег моря» → «морской берег»). Примыкание («радостно улыбнулся») → Управление («улыбнулся с радостью»).',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Задание №9',
        shortCondition: 'Замените словосочетание «деревянный стол» (согласование) синонимичным со связью управление.',
        fullCondition: 'Замените словосочетание «деревянный стол», построенное на основе согласования, синонимичным словосочетанием со связью управление.',
        steps: [
          'Главное слово — «стол» (оставляем его без изменений).',
          'Прилагательное «деревянный» превращаем в существительное с предлогом: «из дерева».',
          'Получаем: «стол из дерева».',
        ],
        answer: 'стол из дерева',
      },
      prototypes: [
        { name: 'Согласование → Управление', formula: 'хрустальная ваза → ваза из хрусталя', mini: 'Главное слово «ваза» не меняется!' },
        { name: 'Грамматические нормы (№8)', formula: 'пять пар носков, много яблок', mini: 'Запомни: пара носков, но чулок (без -ов).' },
      ],
      mistakes: [
        'Меняют главное слово или его число/падеж (пишут «деревянные столы»).',
      ],
      practice: [
        {
          id: 'rus-phr-1',
          source: 'Банк ФИПИ · №9',
          question: 'Замените словосочетание «хрустальная ваза» (согласование) синонимичным со связью управление.',
          hint: 'Оставь «ваза» и добавь «из ...».',
          answer: 'ваза из хрусталя',
          solution: ['Главное слово «ваза», зависимое существительное «из хрусталя» → ваза из хрусталя.'],
        },
        {
          id: 'rus-phr-2',
          source: 'Банк ФИПИ · №8',
          question: 'Раскройте скобки в правильной форме: «в шкафу нет пяти (пара) носков». Введите одно слово.',
          hint: 'Нет пяти (кого? чего?) ...',
          answer: 'пар',
          solution: ['Родительный падеж множественного числа от «пара» — «пар».'],
        },
      ],
    },
  ],

  informatics: [
    {
      id: 'inf-coding',
      number: '№1',
      category: 'info-data',
      categoryLabel: 'Кодировки',
      title: 'Объём информации и кодировки',
      subtitle: 'UTF-16, KOI-8 и правило «минус запятая и пробел» — гарантированный первый балл',
      points: '1 балл',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'Переведи вес одного символа из битов в байты: 8 бит = 1 байт, 16 бит = 2 байта, 32 бита = 4 байта.',
        'Раздели изменение объёма (в байтах) на вес одного символа — получишь, сколько ВСЕГО символов удалили.',
        'Вычти 2 лишних символа (запятую и пробел после вычеркнутого слова) — получишь точную длину слова в буквах.',
        'Найди в списке слово ровно с таким количеством букв и впиши его в ответ.',
      ],
      demoExample: {
        badge: 'Демоверсия ОГЭ · Задание №1',
        shortCondition: 'В кодировке UTF-16 (16 бит на символ) из списка «Ёж, лев, слон, олень, тюлень, носорог» вычеркнули одно животное, лишние запятую и пробел. Размер уменьшился на 16 байт. Какое слово вычеркнули?',
        fullCondition:
          'В одной из кодировок Unicode каждый символ кодируется 16 битами. Ученик написал текст: «Ёж, лев, слон, олень, тюлень, носорог — дикие животные». Затем он вычеркнул название одного животного, а также ставшие лишними запятую и пробел. Размер предложения уменьшился на 16 байт. Напишите вычеркнутое название.',
        steps: [
          'Вес одного символа: 16 бит = 2 байта.',
          'Сколько всего символов удалили: 16 байт / 2 байта = 8 символов.',
          'Вычитаем запятую и пробел: 8 − 2 = 6 букв.',
          'Слово из 6 букв в списке — «тюлень».',
        ],
        answer: 'тюлень',
      },
      prototypes: [
        { name: 'Вес символа в байтах', formula: '1 байт = 8 бит; 2 байта = 16 бит', mini: 'Всегда переводи биты в байты в первом действии!' },
        { name: 'Объём сообщения', formula: 'I = K · i', mini: '24 символа в UTF-16 (2 байта) весят 24 · 2 = 48 байт.' },
      ],
      mistakes: [
        'Забывают вычесть 2 символа (запятую и пробел) и ищут слово из 8 букв вместо 6.',
        'Делят байты на биты без перевода (16 байт на 16 бит).',
      ],
      practice: [
        {
          id: 'inf-cod-1',
          source: 'Прототип ФИПИ · №1',
          question: 'В кодировке KOI-8 (8 бит на символ) вычеркнули слово, запятую и пробел. Размер уменьшился на 9 байт. Сколько букв было в вычеркнутом слове?',
          hint: '8 бит = 1 байт. Удалили 9 символов, из них 2 — запятая и пробел.',
          answer: '7',
          solution: ['1) 8 бит = 1 байт → удалили 9 / 1 = 9 символов.', '2) 9 − 2 = 7 букв.'],
        },
        {
          id: 'inf-cod-2',
          source: 'Тренировка №1',
          question: 'Текст из 24 символов записан в кодировке UTF-16 (16 бит на символ). Сколько байт он занимает?',
          hint: '16 бит = 2 байта. Умножь 24 на 2.',
          answer: '48',
          solution: ['1) 16 бит = 2 байта.', '2) 24 · 2 = 48 байт.'],
        },
      ],
    },
    {
      id: 'inf-logic',
      number: '№3',
      category: 'info-data',
      categoryLabel: 'Алгебра логики',
      title: 'Логические выражения (И, ИЛИ, НЕ)',
      subtitle: 'Как раскрывать отрицание «НЕ» и не ошибаться со строгими знаками < и ≤',
      points: '1 балл',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'Сразу избавься от всех «НЕ»: НЕ (x < 5) превращается в (x ≥ 5); НЕ (x ≤ 5) → (x > 5); НЕ (x нечётное) → (x чётное).',
        'Запомни: строгий знак при отрицании становится НЕСТРОГИМ (и наоборот)!',
        'Для связки «И» должны выполняться ОБА условия одновременно. Проверь, просят наибольшее или наименьшее число.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Задание №3',
        shortCondition: 'Найдите наибольшее целое число x, для которого истинно высказывание: (x < 10) И НЕ (x нечётное).',
        fullCondition: 'Напишите наибольшее целое число x, для которого истинно логическое высказывание: (x < 10) И НЕ (x нечётное).',
        steps: [
          'Убираем НЕ: «НЕ (x нечётное)» означает «x чётное».',
          'Нужно наибольшее чётное число, которое строго меньше 10.',
          'Подходит x = 8.',
        ],
        answer: '8',
      },
      prototypes: [
        { name: 'Отрицание неравенств', formula: 'НЕ (x < a) ⇔ x ≥ a', mini: 'Никогда не теряй знак равенства «=» при раскрытии НЕ!' },
      ],
      mistakes: [
        'Превращают НЕ (x < 5) в (x > 5), теряя число 5 (правильно: x ≥ 5).',
        'Вводят наименьшее число вместо наибольшего.',
      ],
      practice: [
        {
          id: 'inf-log-1',
          source: 'Банк ФИПИ · №3',
          question: 'Найдите наименьшее целое число x, для которого истинно: НЕ (x < 5) И (x чётное).',
          hint: 'НЕ (x < 5) это x ≥ 5. Какое наименьшее чётное число ≥ 5?',
          answer: '6',
          solution: ['1) x ≥ 5 и x чётное.', '2) Число 5 нечётное, следующее — 6. Ответ: 6.'],
        },
        {
          id: 'inf-log-2',
          source: 'Банк ФИПИ · №3',
          question: 'Найдите наибольшее целое x, для которого истинно: (x ≤ 15) И НЕ (x > 12).',
          hint: 'НЕ (x > 12) это x ≤ 12.',
          answer: '12',
          solution: ['1) (x ≤ 15) И (x ≤ 12) → x ≤ 12.', '2) Наибольшее такое целое: 12.'],
        },
      ],
    },
    {
      id: 'inf-graphs',
      number: '№4 и №9',
      category: 'info-algo',
      categoryLabel: 'Графы',
      title: 'Кратчайший путь и число маршрутов',
      subtitle: 'Как находить длину пути по таблице (№4) и считать дороги на схеме (№9)',
      points: '2 балла',
      readTime: '5 мин',
      diagram: 'graph',
      algorithm: [
        'В №4 перерисуй таблицу расстояний в аккуратный граф (точки + длины рёбер) и перебери пути от старта к финишу.',
        'В №9 подписывай число прямо у каждой вершины: у старта всегда 1, а у каждой следующей вершины — СУММА чисел всех входящих в неё стрелок.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Задание №4',
        shortCondition: 'По схеме графа выше найдите длину кратчайшего пути между пунктами A и E.',
        fullCondition: 'Между населёнными пунктами A, B, C, D, E построены дороги (длины указаны на схеме). Определите длину кратчайшего пути между пунктами A и E.',
        steps: [
          'Путь A → C → E: 4 + 4 = 8.',
          'Путь A → B → D → E: 2 + 3 + 2 = 7.',
          'Кратчайший путь равен 7.',
        ],
        answer: '7',
      },
      prototypes: [
        { name: 'Подсчёт путей (№9)', formula: 'N(вершины) = сумма входящих', mini: 'Если в D ведут стрелки из B (1) и C (2), то N(D) = 1 + 2 = 3.' },
      ],
      mistakes: [
        'Пропускают более короткий путь через промежуточную вершину.',
        'В №9 забывают убрать дороги, не проходящие через обязательный город.',
      ],
      practice: [
        {
          id: 'inf-gr-1',
          source: 'Прототип ФИПИ · №9',
          question: 'Есть направленные дороги: A→B, A→C, B→C, B→D, C→D. Сколько существует различных путей из A в D?',
          hint: 'A = 1, B = 1, C = A + B = 2, D = B + C = ?',
          answer: '3',
          solution: ['1) A = 1, B = 1.', '2) C = A + B = 2.', '3) D = B + C = 1 + 2 = 3 пути.'],
        },
      ],
    },
    {
      id: 'inf-numsys',
      number: '№10',
      category: 'info-algo',
      categoryLabel: 'Системы счисления',
      title: 'Двоичная, восьмеричная и 16-ричная',
      subtitle: 'Быстрый перевод в десятичную систему без калькулятора',
      points: '1 балл',
      readTime: '4 мин',
      diagram: null,
      algorithm: [
        'Пронумеруй разряды числа СПРАВА НАЛЕВО, начиная с 0 (0, 1, 2, 3...).',
        'Умножь каждую цифру на основание системы в степени её разряда и сложи результаты.',
        'В 16-ричной системе помни буквы: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Задание №10',
        shortCondition: 'Переведите двоичное число 101101₂ в десятичную систему счисления.',
        fullCondition: 'Переведите число 101101₂ из двоичной системы счисления в десятичную.',
        steps: [
          'Расставляем степени двойки справа налево: 32, 16, 8, 4, 2, 1.',
          'Складываем те, где стоят единицы: 32 + 8 + 4 + 1 = 45.',
        ],
        answer: '45',
      },
      prototypes: [
        { name: 'Шестнадцатеричная → 10', formula: '2A₁₆ = 2·16¹ + 10·16⁰ = 42', mini: 'A=10, B=11, C=12, D=13, E=14, F=15.' },
      ],
      mistakes: [
        'Нумеруют разряды с единицы вместо нуля и получают число в 2 раза больше.',
      ],
      practice: [
        {
          id: 'inf-ns-1',
          source: 'Банк ФИПИ · №10',
          question: 'Переведите двоичное число 11001₂ в десятичную систему счисления.',
          hint: '16 + 8 + 0 + 0 + 1.',
          answer: '25',
          solution: ['1) 1·16 + 1·8 + 0·4 + 0·2 + 1·1 = 25.'],
        },
        {
          id: 'inf-ns-2',
          source: 'Банк ФИПИ · №10',
          question: 'Переведите шестнадцатеричное число 2A₁₆ в десятичную систему счисления.',
          hint: 'A = 10. Посчитай 2 · 16 + 10.',
          answer: '42',
          solution: ['1) 2 · 16 + 10 = 32 + 10 = 42.'],
        },
      ],
    },
  ],

  physics: [
    {
      id: 'phy-mech',
      number: 'Механика',
      category: 'mech-heat',
      categoryLabel: 'Механика',
      title: 'Скорость, законы Ньютона и плотность',
      subtitle: 'Главные формулы кинематики и динамики + перевод в систему СИ',
      points: 'До 8 баллов',
      readTime: '6 мин',
      diagram: null,
      algorithm: [
        'Первым делом переведи все величины в СИ: км → м (×1000), г → кг (÷1000), мин → с (×60).',
        'Выпиши «Дано» и выбери нужную формулу: v = s / t, F = m · a, F_тяж = m · g (на ОГЭ всегда g = 10 м/с²!), ρ = m / V.',
        'Подставь числа и проверь размерность ответа (например, Н, м/с или кг).',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Механика',
        shortCondition: 'Тело массой 2 кг движется с ускорением 3 м/с². Чему равна равнодействующая сила (в Н)?',
        fullCondition: 'Тело массой 2 кг под действием постоянной силы движется с ускорением 3 м/с². Найдите модуль равнодействующей силы, действующей на тело.',
        steps: [
          'По второму закону Ньютона: F = m · a.',
          'F = 2 кг · 3 м/с² = 6 Н.',
        ],
        answer: '6',
      },
      prototypes: [
        { name: 'Средняя скорость', formula: 'v = S / t', mini: '120 м за 8 с → v = 15 м/с.' },
        { name: 'Сила тяжести', formula: 'F = m · g (g = 10 Н/кг)', mini: 'Гиря 4,5 кг → F = 45 Н.' },
      ],
      mistakes: [
        'Берут g = 9,8 вместо 10 (в ОГЭ по физике всегда g = 10 м/с²!).',
        'Забывают перевести граммы в килограммы или минуты в секунды.',
      ],
      practice: [
        {
          id: 'phy-m-1',
          source: 'Банк ФИПИ · Механика',
          question: 'Автомобиль проехал 120 м за 8 с. Найдите его среднюю скорость в м/с.',
          hint: 'v = S / t = 120 / 8.',
          answer: '15',
          solution: ['1) v = 120 / 8 = 15 м/с.'],
        },
        {
          id: 'phy-m-2',
          source: 'Банк ФИПИ · Механика',
          question: 'Найдите силу тяжести (в Н), действующую на гирю массой 4,5 кг (g = 10 Н/кг).',
          hint: 'F = m · g.',
          answer: '45',
          solution: ['1) F = 4,5 · 10 = 45 Н.'],
        },
      ],
    },
    {
      id: 'phy-heat',
      number: 'Теплота',
      category: 'mech-heat',
      categoryLabel: 'Тепловые явления',
      title: 'Нагревание, плавление и кДж',
      subtitle: 'Формула Q = cmΔt и как не ошибиться в переводе джоулей в килоджоули',
      points: 'До 5 баллов',
      readTime: '5 мин',
      diagram: null,
      algorithm: [
        'Если вещество нагревается или остывает — используй Q = c · m · (t₂ − t₁).',
        'Удельную теплоёмкость c всегда бери из справочных таблиц ОГЭ (для воды c = 4200 Дж/(кг·°C)).',
        'Смотри, в чём просят ответ: если в кДж — раздели ответ в джоулях на 1000!',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Теплота',
        shortCondition: 'Сколько килоджоулей (кДж) теплоты нужно, чтобы нагреть 2 кг воды (c = 4200 Дж/(кг·°C)) на 10 °C?',
        fullCondition: 'Какое количество теплоты необходимо для нагревания 2 кг воды на 10 °C? Удельная теплоёмкость воды равна 4200 Дж/(кг·°C). Ответ дайте в килоджоулях.',
        steps: [
          'Q = c · m · Δt = 4200 · 2 · 10 = 84 000 Дж.',
          'Переводим в килоджоули: 84 000 / 1000 = 84 кДж.',
        ],
        answer: '84',
      },
      prototypes: [
        { name: 'Нагревание', formula: 'Q = c · m · Δt', mini: 'Вода c = 4200 Дж/(кг·°C).' },
        { name: 'Плавление / сгорание', formula: 'Q = λ · m; Q = q · m', mini: 'При плавлении температура не меняется!' },
      ],
      mistakes: [
        'Записывают ответ в джоулях (84000), когда в бланке просят в килоджоулях (84).',
      ],
      practice: [
        {
          id: 'phy-h-1',
          source: 'Банк ФИПИ · Теплота',
          question: 'Сколько кДж теплоты требуется для нагревания 0,5 кг воды на 20 °C (c = 4200 Дж/(кг·°C))?',
          hint: 'Сначала найди Q = 4200 · 0,5 · 20, потом раздели на 1000.',
          answer: '42',
          solution: ['1) Q = 4200 · 0,5 · 20 = 42 000 Дж.', '2) 42 000 / 1000 = 42 кДж.'],
        },
      ],
    },
    {
      id: 'phy-elec',
      number: 'Электричество',
      category: 'elec-opt',
      categoryLabel: 'Электричество',
      title: 'Закон Ома, мощность и цепи',
      subtitle: 'Последовательное соединение резисторов и расчёт мощности P = U · I',
      points: 'До 6 баллов',
      readTime: '5 мин',
      diagram: 'circuit',
      algorithm: [
        'Запомни треугольник закона Ома: I = U / R, откуда U = I · R и R = U / I.',
        'При последовательном соединении сопротивления просто складываются: R_общ = R₁ + R₂.',
        'Мощность тока: P = U · I (в ваттах, Вт).',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Электричество',
        shortCondition: 'Через резистор сопротивлением 12 Ом течёт ток 0,5 А. Найдите напряжение на резисторе (в В).',
        fullCondition: 'По проводнику сопротивлением 12 Ом протекает электрический ток силой 0,5 А. Чему равно напряжение на концах проводника?',
        steps: ['По закону Ома: U = I · R = 0,5 · 12 = 6 В.'],
        answer: '6',
      },
      prototypes: [
        { name: 'Закон Ома', formula: 'I = U / R; U = I · R', mini: 'Ток в амперах (А), напряжение в вольтах (В), сопротивление в омах (Ом).' },
        { name: 'Мощность тока', formula: 'P = U · I', mini: '12 В и 2 А → P = 24 Вт.' },
      ],
      mistakes: [
        'Путают деление и умножение в законе Ома (делят R на I вместо умножения).',
      ],
      practice: [
        {
          id: 'phy-e-1',
          source: 'Банк ФИПИ · Цепи',
          question: 'Два резистора 4 Ом и 6 Ом соединены последовательно. Найдите их общее сопротивление (в Ом).',
          hint: 'При последовательном соединении R = R₁ + R₂.',
          answer: '10',
          solution: ['1) R = 4 + 6 = 10 Ом.'],
        },
        {
          id: 'phy-e-2',
          source: 'Банк ФИПИ · Мощность',
          question: 'Напряжение на лампе 12 В, сила тока 2 А. Найдите мощность лампы в ваттах.',
          hint: 'P = U · I.',
          answer: '24',
          solution: ['1) P = 12 · 2 = 24 Вт.'],
        },
      ],
    },
    {
      id: 'phy-opt-nuc',
      number: 'Оптика и атомы',
      category: 'elec-opt',
      categoryLabel: 'Оптика и ядро',
      title: 'Отражение света и ядерные распады',
      subtitle: 'Угол падения = углу отражения и лёгкие баллы на α- и β-распадах',
      points: 'До 4 баллов',
      readTime: '4 мин',
      diagram: 'mirror',
      algorithm: [
        'Угол падения α отсчитывается от ПЕРПЕНДИКУЛЯРА к зеркалу (не от поверхности зеркала!). Угол между падающим и отражённым лучами равен 2α.',
        'При альфа-распаде вылетает ядро гелия ⁴₂He: верхнее число (массовое A) уменьшается на 4, нижнее (зарядовое Z) — на 2.',
        'При бета-распаде (электрон ⁰₋₁e): верхнее число не меняется, а нижнее Z УВЕЛИЧИВАЕТСЯ на 1.',
      ],
      demoExample: {
        badge: 'Банк ФИПИ · Оптика',
        shortCondition: 'Угол падения луча на плоское зеркало равен 35°. Найдите угол между падающим и отражённым лучами.',
        fullCondition: 'Луч света падает на плоское зеркало под углом 35° к перпендикуляру. Чему равен угол между падающим и отражённым лучами?',
        steps: [
          'Угол отражения равен углу падения: β = α = 35°.',
          'Угол между лучами: 35° + 35° = 70°.',
        ],
        answer: '70',
      },
      prototypes: [
        { name: 'Альфа-распад', formula: 'A → A − 4; Z → Z − 2', mini: 'Уран ²³⁸₉₂U → торий ²³⁴₉₀Th + ⁴₂He.' },
      ],
      mistakes: [
        'В оптике путают угол с поверхностью зеркала и угол падения (с перпендикуляром).',
      ],
      practice: [
        {
          id: 'phy-n-1',
          source: 'Банк ФИПИ · Ядерная физика',
          question: 'Ядро урана ²³⁸₉₂U испытало один альфа-распад (⁴₂He). Чему равно зарядовое число Z нового ядра?',
          hint: 'При альфа-распаде нижнее число уменьшается на 2.',
          answer: '90',
          solution: ['1) Z = 92 − 2 = 90.'],
        },
      ],
    },
  ],
};

// ============================================================================
// 5. STEP-BY-STEP TUTOR TRAINER MODULES (ALL 4 SUBJECTS)
// ============================================================================
const TRAINER_BY_SUBJECT = {
  math: [
    {
      id: 'tr-practice',
      title: 'Практические задачи №1–5',
      subtitle: 'Шины, листы A0–A7 и деревни',
      badge: '№1–5',
      accent: 'orange',
      tasks: [
        {
          id: 'tp1',
          ogeNum: '№3 · Шины (ОГЭ-2027)',
          diagram: 'tire',
          given: ['Маркировка шины: 175/70 R12', '1 дюйм = 25,4 мм'],
          find: 'Диаметр колеса D в миллиметрах',
          step1Question: 'Шаг 1. Чему равна высота боковины H (в мм)?',
          step1Options: ['122,5 мм (175 · 0,7)', '70 мм', '245 мм'],
          step1Correct: 0,
          step1Explain: 'Верно! H = 175 · 0,70 = 122,5 мм.',
          finalPrompt: 'Шаг 2. Найди d = 12 · 25,4 и полный диаметр D = d + 2H:',
          answer: '549.8',
          fullSolution: ['1) H = 122,5 мм.', '2) d = 304,8 мм.', '3) D = 304,8 + 245 = 549,8 мм.'],
        },
        {
          id: 'tp2',
          ogeNum: '№4 · Деревни (Ященко)',
          diagram: 'villages',
          given: ['Починки → Крынки = 16 км', 'Крынки → Игнатово = 30 км', 'Скорость по шоссе v = 20 км/ч'],
          find: 'Время в пути в минутах',
          step1Question: 'Шаг 1. Какое полное расстояние по шоссе?',
          step1Options: ['46 км', '34 км', '14 км'],
          step1Correct: 0,
          step1Explain: 'Точно! 16 + 30 = 46 км.',
          finalPrompt: 'Шаг 2. Вычисли время в минутах: t = (46 / 20) · 60 =',
          answer: '138',
          fullSolution: ['1) S = 46 км.', '2) t = (46 / 20) · 60 = 138 минут.'],
        },
        {
          id: 'tp3',
          ogeNum: '№3 · Листы A0–A7',
          diagram: 'paper',
          given: ['Формат A5: 21 × 14,8 см', 'Округлить до кратного 10'],
          find: 'Площадь листа A7 в см²',
          step1Question: 'Шаг 1. Во сколько раз площадь A7 меньше площади A5?',
          step1Options: ['В 4 раза', 'В 2 раза', 'В 8 раз'],
          step1Correct: 0,
          step1Explain: 'Верно! A5 → A6 (÷2) → A7 (÷2), итого в 4 раза.',
          finalPrompt: 'Шаг 2. S(A5) = 310,8 см². Подели на 4 и округли до кратного 10:',
          answer: '80',
          fullSolution: ['1) 310,8 / 4 = 77,7 ≈ 80 см².'],
        },
      ],
    },
    {
      id: 'tr-algebra',
      title: 'Алгебра №6–14',
      subtitle: 'Степени, уравнения и вероятность',
      badge: '№6–14',
      accent: 'indigo',
      tasks: [
        {
          id: 'ta1',
          ogeNum: '№8 · Степени',
          diagram: null,
          given: ['Выражение: (a¹² · a⁻⁴) / a⁶', 'a = 5'],
          find: 'Значение выражения',
          step1Question: 'Шаг 1. Какая степень получится после упрощения?',
          step1Options: ['a²', 'a¹⁰', 'a¹⁴'],
          step1Correct: 0,
          step1Explain: '12 − 4 − 6 = 2 → a².',
          finalPrompt: 'Шаг 2. Подставь a = 5 в a²:',
          answer: '25',
          fullSolution: ['1) a² при a = 5 равно 25.'],
        },
        {
          id: 'ta2',
          ogeNum: '№9 · Квадратное уравнение',
          diagram: null,
          given: ['x² + x − 12 = 0', 'Нужен меньший корень'],
          find: 'Меньший корень',
          step1Question: 'Шаг 1. Чему равен дискриминант D?',
          step1Options: ['49', '−47', '25'],
          step1Correct: 0,
          step1Explain: 'D = 1 − 4·(−12) = 49, √D = 7.',
          finalPrompt: 'Шаг 2. Найди корни и запиши МЕНЬШИЙ:',
          answer: '-4',
          fullSolution: ['1) Корни −4 и 3. Меньший: −4.'],
        },
        {
          id: 'ta3',
          ogeNum: '№10 · Вероятность',
          diagram: null,
          given: ['Всего билетов: 20', 'Не выучено: 3 билета'],
          find: 'Вероятность выученного билета',
          step1Question: 'Шаг 1. Сколько билетов выучено?',
          step1Options: ['17 билетов', '23 билета', '3 билета'],
          step1Correct: 0,
          step1Explain: 'Да! Благоприятных исходов m = 20 − 3 = 17.',
          finalPrompt: 'Шаг 2. Переведи 17 / 20 в десятичную дробь:',
          answer: '0.85',
          fullSolution: ['1) P = 17 / 20 = 0,85.'],
        },
      ],
    },
    {
      id: 'tr-geometry',
      title: 'Геометрия №15–19',
      subtitle: 'Обязательный модуль — минимум 2 балла',
      badge: '№15–19',
      accent: 'emerald',
      tasks: [
        {
          id: 'tg1',
          ogeNum: '№15 · Пифагор',
          diagram: 'triangle',
          given: ['Катеты a = 9, b = 12'],
          find: 'Гипотенузу c',
          step1Question: 'Шаг 1. Какую формулу применяем?',
          step1Options: ['c² = a² + b²', 'S = a · b', 'P = a + b'],
          step1Correct: 0,
          step1Explain: 'Верно! Теорема Пифагора.',
          finalPrompt: 'Шаг 2. Вычисли c = √(9² + 12²):',
          answer: '15',
          fullSolution: ['1) √(81 + 144) = √225 = 15.'],
        },
        {
          id: 'tg2',
          ogeNum: '№16 · Окружность',
          diagram: 'circle',
          given: ['Центральный угол ∠AOB = 84°'],
          find: 'Вписанный угол ∠ACB',
          step1Question: 'Шаг 1. Как связан вписанный угол с центральным?',
          step1Options: ['В 2 раза меньше', 'Они равны', 'В 2 раза больше'],
          step1Correct: 0,
          step1Explain: 'Точно! Делим на 2.',
          finalPrompt: 'Шаг 2. Запиши ответ в градусах:',
          answer: '42',
          fullSolution: ['1) 84 / 2 = 42.'],
        },
        {
          id: 'tg3',
          ogeNum: '№17 · Трапеция',
          diagram: 'trapezoid',
          given: ['Основания: a = 8, b = 14', 'Высота h = 5'],
          find: 'Площадь трапеции S',
          step1Question: 'Шаг 1. Чему равна полусумма оснований (a + b) / 2?',
          step1Options: ['11', '22', '6'],
          step1Correct: 0,
          step1Explain: 'Супер! (8 + 14) / 2 = 11.',
          finalPrompt: 'Шаг 2. Умножь полусумму оснований на высоту h = 5:',
          answer: '55',
          fullSolution: ['1) 11 · 5 = 55.'],
        },
      ],
    },
  ],

  russian: [
    {
      id: 'tr-rus-core',
      title: 'Пунктуация, орфография и №9',
      subtitle: 'Пошаговый разбор самых частых заданий тестовой части',
      badge: '№5–9',
      accent: 'indigo',
      tasks: [
        {
          id: 'trr1',
          ogeNum: '№5 · Пунктуация',
          diagram: null,
          given: ['«Книга(1) прочитанная мной летом(2) оказалась(3) интересной»'],
          find: 'Цифры, на месте которых нужны запятые',
          step1Question: 'Шаг 1. Где стоит определяемое слово «книга» относительно причастного оборота?',
          step1Options: ['ДО причастного оборота (значит выделяем запятыми)', 'ПОСЛЕ оборота'],
          step1Correct: 0,
          step1Explain: 'Верно! Поэтому оборот выделяем с двух сторон.',
          finalPrompt: 'Шаг 2. Запиши цифры слитно (без пробелов):',
          answer: '12',
          fullSolution: ['Запятые на месте 1 и 2 выделяют причастный оборот. Ответ: 12.'],
        },
        {
          id: 'trr2',
          ogeNum: '№9 · Замена словосочетания',
          diagram: null,
          given: ['Словосочетание: «хрустальная ваза»', 'Тип связи: согласование'],
          find: 'Синонимичное словосочетание со связью управление',
          step1Question: 'Шаг 1. Какое слово главное и остаётся без изменений?',
          step1Options: ['ваза', 'хрустальная'],
          step1Correct: 0,
          step1Explain: 'Да! Главное слово «ваза» оставляем на месте.',
          finalPrompt: 'Шаг 2. Напиши новое словосочетание (сущ. + предлог + сущ.):',
          answer: 'ваза из хрусталя',
          fullSolution: ['«хрустальная ваза» → «ваза из хрусталя».'],
        },
      ],
    },
  ],

  informatics: [
    {
      id: 'tr-inf-core',
      title: 'Кодировки, логика и системы счисления',
      subtitle: 'Пошаговое решение №1, №3 и №10 ОГЭ',
      badge: '№1, 3, 10',
      accent: 'indigo',
      tasks: [
        {
          id: 'tri1',
          ogeNum: '№1 · Кодировка UTF-16',
          diagram: null,
          given: ['1 символ = 16 бит', 'Удалили слово + запятую + пробел', 'Размер уменьшился на 16 байт'],
          find: 'Сколько букв было в удалённом слове',
          step1Question: 'Шаг 1. Сколько байт весит 1 символ в UTF-16?',
          step1Options: ['2 байта (16 / 8)', '16 байт', '1 байт'],
          step1Correct: 0,
          step1Explain: 'Верно! Значит удалили 16 / 2 = 8 символов всего.',
          finalPrompt: 'Шаг 2. Вычти запятую и пробел (2 символа). Сколько букв в слове?',
          answer: '6',
          fullSolution: ['1) 16 байт / 2 байта = 8 символов.', '2) 8 − 2 = 6 букв.'],
        },
        {
          id: 'tri2',
          ogeNum: '№10 · Двоичная система',
          diagram: null,
          given: ['Двоичное число: 11001₂'],
          find: 'Число в десятичной системе',
          step1Question: 'Шаг 1. Какая степень двойки стоит у самой левой единицы (разряд №4)?',
          step1Options: ['2⁴ = 16', '2⁵ = 32', '2³ = 8'],
          step1Correct: 0,
          step1Explain: 'Супер! Разряды справа налево: 1, 2, 4, 8, 16.',
          finalPrompt: 'Шаг 2. Сложи степени с единицами (16 + 8 + 1):',
          answer: '25',
          fullSolution: ['1) 16 + 8 + 0 + 0 + 1 = 25.'],
        },
      ],
    },
  ],

  physics: [
    {
      id: 'tr-phy-core',
      title: 'Механика, теплота и закон Ома',
      subtitle: 'Пошаговый репетитор с переводом в СИ и проверкой формул',
      badge: '№1–12',
      accent: 'emerald',
      tasks: [
        {
          id: 'trp1',
          ogeNum: 'Теплота · Q = cmΔt',
          diagram: null,
          given: ['Масса воды m = 2 кг', 'Δt = 10 °C', 'c = 4200 Дж/(кг·°C)'],
          find: 'Количество теплоты Q в кДж',
          step1Question: 'Шаг 1. Сколько джоулей получится по формуле Q = 4200 · 2 · 10?',
          step1Options: ['84 000 Дж', '8 400 Дж', '42 000 Дж'],
          step1Correct: 0,
          step1Explain: 'Точно! 4200 · 20 = 84 000 Дж.',
          finalPrompt: 'Шаг 2. Переведи 84 000 Дж в килоджоули (раздели на 1000):',
          answer: '84',
          fullSolution: ['1) Q = 4200 · 2 · 10 = 84 000 Дж = 84 кДж.'],
        },
        {
          id: 'trp2',
          ogeNum: 'Электричество · Закон Ома',
          diagram: 'circuit',
          given: ['Резисторы R₁ = 4 Ом и R₂ = 6 Ом последовательно', 'Ток в цепи I = 2 А'],
          find: 'Напряжение источника U (в В)',
          step1Question: 'Шаг 1. Чему равно общее сопротивление R = R₁ + R₂?',
          step1Options: ['10 Ом', '2,4 Ом', '2 Ом'],
          step1Correct: 0,
          step1Explain: 'Верно! При последовательном соединении R = 4 + 6 = 10 Ом.',
          finalPrompt: 'Шаг 2. Найди напряжение U = I · R =',
          answer: '20',
          fullSolution: ['1) R = 10 Ом.', '2) U = 2 · 10 = 20 В.'],
        },
      ],
    },
  ],
};

// ============================================================================
// 6. 10 FULL OGE-2025/2026 VARIANTS PER SUBJECT (40 VARIANTS, ALL PART-1 TASKS)
// ============================================================================
function buildMathVariants() {
  // 10 distinct verified Math OGE-2025/2026 variants, EACH with ALL 19 tasks (№1–№19)!
  const packs = [
    {
      id: 'var-1', title: 'Вариант №1 · Шины (ОГЭ-2026 ФИПИ)', tag: 'ОГЭ-2026 · 19 заданий',
      p15: [
        { num: '№1', diagram: 'tire', text: 'Завод ставит шины 175/70 R12. Какая наименьшая ширина шины (в мм) разрешена для диска 13 дюймов, если в таблице для R13 указаны 165/70, 175/65, 185/60?', answer: '165', solution: 'Из разрешённых для R13 (165, 175, 185) наименьшая ширина — 165 мм.' },
        { num: '№2', diagram: 'tire', text: 'На сколько мм радиус колеса с шиной 185/60 R14 больше радиуса колеса 175/60 R14? (H₁ = 185·0,6 = 111; H₂ = 175·0,6 = 105; диски равны).', answer: '6', solution: 'Диски одинаковы, значит ΔR = H₁ − H₂ = 111 − 105 = 6 мм.' },
        { num: '№3', diagram: 'tire', text: 'Найдите диаметр колеса автомобиля с заводской маркировкой 175/70 R12 (1 дюйм = 25,4 мм). Ответ в мм.', answer: '549.8', solution: 'H = 175·0,7 = 122,5; d = 12·25,4 = 304,8; D = 304,8 + 2·122,5 = 549,8 мм.' },
        { num: '№4', diagram: 'tire', text: 'Найдите диаметр колеса с маркировкой 195/65 R15 (в мм).', answer: '634.5', solution: 'H = 195·0,65 = 126,75; d = 15·25,4 = 381; D = 381 + 253,5 = 634,5 мм.' },
        { num: '№5', text: 'В автосервисе А замена 4 колёс стоит 4·320 ₽ + дорога 220 ₽. В сервисе Б — 4·350 ₽ + дорога 150 ₽. Сколько рублей стоит самый дешёвый вариант?', answer: '1500', solution: 'Сервис А: 1280 + 220 = 1500 ₽; Сервис Б: 1400 + 150 = 1550 ₽. Минимум: 1500.' },
      ],
      q6: { text: 'Найдите значение выражения: 1/4 + 0,07.', answer: '0.32', solution: '0,25 + 0,07 = 0,32.' },
      q7: { text: 'Между какими соседними целыми числами лежит √30? В ответ запишите МЕНЬШЕЕ из них.', answer: '5', solution: '5² = 25 < 30 < 36 = 6² → меньшее целое 5.' },
      q8: { text: 'Найдите значение выражения (a¹² · a⁻⁴) / a⁶ при a = 5.', answer: '25', solution: 'a^(12−4−6) = a² = 25.' },
      q9: { text: 'Решите уравнение x² − 7x + 12 = 0. В ответ запишите больший корень.', answer: '4', solution: 'Корни 3 и 4 → больший 4.' },
      q10: { text: 'На экзамене 20 билетов, 3 не выучены. Найдите вероятность выученного билета.', answer: '0.85', solution: '17 / 20 = 0,85.' },
      q11: { text: 'Прямая y = 3x − 4 пересекает ось Y в точке (0; b). Чему равно b?', answer: '-4', solution: 'При x = 0 получаем y = −4.' },
      q12: { text: 'Переведите температуру t_C = 25 °C в градусы Фаренгейта по формуле t_F = 1,8·t_C + 32.', answer: '77', solution: '1,8 · 25 + 32 = 45 + 32 = 77.' },
      q13: { text: 'Найдите наибольшее целое решение неравенства 2x − 5 ≤ 7.', answer: '6', solution: '2x ≤ 12 → x ≤ 6 → наибольшее 6.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 4, d = 3. Найдите a₇.', answer: '22', solution: '4 + 6·3 = 22.' },
      q15: { diagram: 'triangle', text: 'Катеты прямоугольного треугольника равны 9 и 12. Найдите гипотенузу.', answer: '15', solution: '√(81 + 144) = 15.' },
      q16: { diagram: 'circle', text: 'Центральный угол AOB равен 84°. Найдите вписанный угол ACB на ту же дугу.', answer: '42', solution: '84 / 2 = 42.' },
      q17: { diagram: 'trapezoid', text: 'Основания трапеции 8 и 14, высота 5. Найдите площадь трапеции.', answer: '55', solution: '((8 + 14) / 2) · 5 = 55.' },
      q18: { diagram: 'grid', text: 'На клетках 1×1 треугольник с основанием 6 и высотой 4. Найдите площадь.', answer: '12', solution: '(6 · 4) / 2 = 12.' },
      q19: { text: 'Укажите номер верного утверждения: 1) Сумма углов треугольника 90°. 2) Диагонали ромба перпендикулярны. 3) Все хорды окружности равны.', answer: '2', solution: 'Верно №2.' },
    },
    {
      id: 'var-2', title: 'Вариант №2 · Деревни и дороги (Ященко)', tag: 'Ященко · 19 заданий',
      p15: [
        { num: '№1', diagram: 'villages', text: 'Из Починок в Крынки 16 км по шоссе, из Крынок в Игнатово 30 км под прямым углом. Сколько км составляет путь по шоссе из Починок в Игнатово?', answer: '46', solution: '16 + 30 = 46 км.' },
        { num: '№2', diagram: 'villages', text: 'Сколько минут займёт путь по шоссе (46 км) на велосипеде со скоростью 20 км/ч?', answer: '138', solution: '(46 / 20) · 60 = 138 минут.' },
        { num: '№3', diagram: 'villages', text: 'От деревни А до В — 6 км, от В до С под прямым углом — 8 км. Найдите расстояние от А до С по прямой (в км).', answer: '10', solution: '√(6² + 8²) = 10 км.' },
        { num: '№4', diagram: 'villages', text: 'Расстояние по прямой между деревнями 20 км. Скорость по тропинке 25 км/ч. Сколько минут займёт дорога?', answer: '48', solution: '(20 / 25) · 60 = 48 минут.' },
        { num: '№5', text: 'Хлеб стоит 45 ₽ (нужно 2 шт), молоко 70 ₽ (нужно 3 шт), сыр 320 ₽ (1 шт). Найдите стоимость всей покупки в рублях.', answer: '620', solution: '90 + 210 + 320 = 620 ₽.' },
      ],
      q6: { text: 'Найдите значение выражения: (4,8 · 0,4) / 0,6.', answer: '3.2', solution: '8 · 0,4 = 3,2.' },
      q7: { text: 'Между какими соседними целыми числами лежит √50? Запишите БОЛЬШЕЕ.', answer: '8', solution: '7² = 49 < 50 < 64 = 8² → большее 8.' },
      q8: { text: 'Найдите значение выражения (b⁹ · b⁻²) / b⁵ при b = 6.', answer: '36', solution: 'b² = 36.' },
      q9: { text: 'Решите x² + x − 12 = 0. В ответ запишите меньший корень.', answer: '-4', solution: 'Корни −4 и 3 → меньший −4.' },
      q10: { text: 'Из 25 сумок 2 с дефектом. Найдите вероятность купить качественную сумку.', answer: '0.92', solution: '23 / 25 = 0,92.' },
      q11: { text: 'Найдите значение функции y = −2x + 7 при x = 3.', answer: '1', solution: '−6 + 7 = 1.' },
      q12: { text: 'Площадь круга S = πR². При π ≈ 3 и R = 4 найдите S.', answer: '48', solution: '3 · 16 = 48.' },
      q13: { text: 'Найдите наименьшее целое решение неравенства 3x + 1 > 10.', answer: '4', solution: '3x > 9 → x > 3 → наименьшее целое 4.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 10, d = 5. Найдите a₅.', answer: '30', solution: '10 + 4·5 = 30.' },
      q15: { text: 'В равнобедренном треугольнике угол при вершине 40°. Найдите угол при основании.', answer: '70', solution: '(180 − 40) / 2 = 70.' },
      q16: { diagram: 'circle', text: 'Вписанный угол ACB = 32°. Найдите центральный угол AOB на ту же дугу.', answer: '64', solution: '32 · 2 = 64.' },
      q17: { text: 'Диагонали ромба равны 10 и 12. Найдите площадь ромба.', answer: '60', solution: '(10 · 12) / 2 = 60.' },
      q18: { text: 'Сторона квадрата на клетках 1×1 равна 7. Найдите его площадь.', answer: '49', solution: '7 · 7 = 49.' },
      q19: { text: 'Номер верного утверждения: 1) Сумма углов четырёхугольника 180°. 2) Средняя линия треугольника параллельна основанию. 3) В тупоугольном треугольнике все углы тупые.', answer: '2', solution: 'Верно №2.' },
    },
    {
      id: 'math-var-3', title: 'Вариант №3 · Листы бумаги A0–A7 (Ященко)', tag: 'ОГЭ-2025 · 19 заданий',
      p15: [
        { num: '№1', diagram: 'paper', text: 'Сколько листов формата A5 получится из одного листа формата A2?', answer: '8', solution: '2^(5−2) = 8.' },
        { num: '№2', diagram: 'paper', text: 'Лист A3 имеет размеры 420 × 297 мм. Найдите длину большей стороны листа A4 в мм.', answer: '297', solution: 'Ширина A3 становится длиной A4: 297 мм.' },
        { num: '№3', diagram: 'paper', text: 'Лист A5 = 210 × 148 мм. Найдите площадь A7 в см², округлив до кратного 10.', answer: '80', solution: '310,8 / 4 = 77,7 ≈ 80 см².' },
        { num: '№4', diagram: 'paper', text: 'Сколько листов формата A4 получится из одного листа формата A0?', answer: '16', solution: '2^(4−0) = 16.' },
        { num: '№5', text: 'Пачка бумаги A4 (500 листов) весит 2500 г. Сколько граммов весит 1 лист A4?', answer: '5', solution: '2500 / 500 = 5 г.' },
      ],
      q6: { text: 'Найдите значение: 3/5 + 0,15.', answer: '0.75', solution: '0,6 + 0,15 = 0,75.' },
      q7: { text: 'Между какими целыми числами лежит √19? Запишите МЕНЬШЕЕ.', answer: '4', solution: '4² = 16 < 19 < 25 = 5² → 4.' },
      q8: { text: 'Найдите значение √(4² · 3²).', answer: '12', solution: '4 · 3 = 12.' },
      q9: { text: 'Решите уравнение 2x − 9 = 5.', answer: '7', solution: '2x = 14 → x = 7.' },
      q10: { text: 'В коробке 10 ручек: 6 синих и 4 чёрных. Вероятность вытащить чёрную?', answer: '0.4', solution: '4 / 10 = 0,4.' },
      q11: { text: 'Прямая y = kx + 2 проходит через точку (3; 11). Найдите k.', answer: '3', solution: '3k + 2 = 11 → k = 3.' },
      q12: { text: 'Энергия E = mgh. При m = 4, g = 10, h = 6 найдите E.', answer: '240', solution: '4 · 10 · 6 = 240.' },
      q13: { text: 'Наибольшее целое решение неравенства 5x < 22.', answer: '4', solution: 'x < 4,4 → 4.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 2, d = 4. Найдите a₆.', answer: '22', solution: '2 + 5·4 = 22.' },
      q15: { diagram: 'triangle', text: 'Катеты треугольника 6 и 8. Найдите гипотенузу.', answer: '10', solution: '√(36 + 64) = 10.' },
      q16: { diagram: 'circle', text: 'Центральный угол AOB = 110°. Найдите вписанный угол ACB.', answer: '55', solution: '110 / 2 = 55.' },
      q17: { diagram: 'trapezoid', text: 'Основания трапеции 6 и 10, высота 4. Найдите площадь.', answer: '32', solution: '8 · 4 = 32.' },
      q18: { text: 'Параллелограмм на клетках 1×1: основание 5, высота 3. Найдите площадь.', answer: '15', solution: '5 · 3 = 15.' },
      q19: { text: 'Номер верного утверждения: 1) Любой прямоугольник — квадрат. 2) Диагонали прямоугольника равны. 3) У треугольника 4 стороны.', answer: '2', solution: 'Верно №2.' },
    },
    {
      id: 'math-var-4', title: 'Вариант №4 · Баня и печь (Ященко)', tag: 'ОГЭ-2026 · 19 заданий',
      p15: [
        { num: '№1', text: 'Длина парной 3,5 м, ширина 2,2 м, высота 2 м. Найдите объём парной в м³.', answer: '15.4', solution: '3,5 · 2,2 · 2 = 15,4 м³.' },
        { num: '№2', text: 'Найдите площадь пола этой парной (3,5 м × 2,2 м) в м².', answer: '7.7', solution: '3,5 · 2,2 = 7,7 м².' },
        { num: '№3', text: 'Электрическая печь стоит 18 500 ₽, кабель 8 000 ₽, доставка 1 800 ₽. Общая стоимость в ₽?', answer: '28300', solution: '18500 + 8000 + 1800 = 28300.' },
        { num: '№4', text: 'Дровяная печь стоила 20 000 ₽, на неё сделали скидку 10%. Сколько рублей она стоит со скидкой?', answer: '18000', solution: '20000 · 0,9 = 18000 ₽.' },
        { num: '№5', text: 'Разница в цене между электрической (28 300 ₽) и дровяной (18 000 ₽) печью? Ответ в ₽.', answer: '10300', solution: '28300 − 18000 = 10300.' },
      ],
      q6: { text: 'Найдите значение: 1/5 + 0,35.', answer: '0.55', solution: '0,2 + 0,35 = 0,55.' },
      q7: { text: 'Между какими целыми числами лежит √70? Запишите МЕНЬШЕЕ.', answer: '8', solution: '8² = 64 < 70 < 81 = 9² → 8.' },
      q8: { text: 'Найдите значение (x¹⁰ · x⁻³) / x⁵ при x = 4.', answer: '16', solution: 'x² = 16.' },
      q9: { text: 'Решите x² − 5x + 6 = 0. В ответ запишите больший корень.', answer: '3', solution: 'Корни 2 и 3 → 3.' },
      q10: { text: 'Из 50 лампочек 3 бракованные. Вероятность исправной лампочки?', answer: '0.94', solution: '47 / 50 = 0,94.' },
      q11: { text: 'Найдите y = x² − 3 при x = 4.', answer: '13', solution: '16 − 3 = 13.' },
      q12: { text: 'Путь S = vt. При v = 15 м/с и t = 12 с найдите S.', answer: '180', solution: '15 · 12 = 180.' },
      q13: { text: 'Наименьшее целое решение неравенства 4x ≥ 17.', answer: '5', solution: 'x ≥ 4,25 → 5.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 7, d = 2. Найдите a₈.', answer: '21', solution: '7 + 7·2 = 21.' },
      q15: { text: 'В треугольнике два угла равны 45° и 65°. Найдите третий угол.', answer: '70', solution: '180 − 110 = 70.' },
      q16: { diagram: 'circle', text: 'Радиус окружности равен 9. Найдите её диаметр.', answer: '18', solution: '2 · 9 = 18.' },
      q17: { text: 'Диагонали ромба 8 и 15. Найдите площадь.', answer: '60', solution: '(8 · 15) / 2 = 60.' },
      q18: { text: 'Треугольник на клетках 1×1: основание 8, высота 5. Найдите площадь.', answer: '20', solution: '(8 · 5) / 2 = 20.' },
      q19: { text: 'Номер верного утверждения: 1) Сумма острых углов прямоугольного треугольника равна 90°. 2) У квадрата 3 угла. 3) Радиус больше диаметра.', answer: '1', solution: 'Верно №1.' },
    },
    {
      id: 'math-var-5', title: 'Вариант №5 · План участка (ФИПИ)', tag: 'ОГЭ-2025 · 19 заданий',
      p15: [
        { num: '№1', text: 'На плане сторона одной клетки равна 2 м. Чему равна площадь одной клетки в м²?', answer: '4', solution: '2 · 2 = 4 м².' },
        { num: '№2', text: 'Дом занимает 17 клеток на плане (1 клетка = 4 м²). Найдите площадь дома в м².', answer: '68', solution: '17 · 4 = 68 м².' },
        { num: '№3', text: 'Участок 10 м × 8 м имеет вырез 2 м × 3 м. Найдите площадь участка в м².', answer: '74', solution: '80 − 6 = 74 м².' },
        { num: '№4', text: 'Дорожка требует 23 плитки. В упаковке 4 плитки. Сколько упаковок нужно купить?', answer: '6', solution: '23 / 4 = 5,75 → округляем вверх → 6.' },
        { num: '№5', text: 'Периметр прямоугольного дома 8 м × 6 м (в метрах)?', answer: '28', solution: '2 · (8 + 6) = 28 м.' },
      ],
      q6: { text: 'Найдите значение: 1/8 + 0,375.', answer: '0.5', solution: '0,125 + 0,375 = 0,5.' },
      q7: { text: 'Между какими целыми лежит √11? Запишите БОЛЬШЕЕ.', answer: '4', solution: '3² < 11 < 4² → 4.' },
      q8: { text: 'Найдите значение √(5² · 2⁴).', answer: '20', solution: '5 · 4 = 20.' },
      q9: { text: 'Решите x² − 9 = 0. В ответ запишите больший корень.', answer: '3', solution: 'Корни −3 и 3 → 3.' },
      q10: { text: 'Из 40 билетов 8 про геометрию. Вероятность, что попадётся геометрия?', answer: '0.2', solution: '8 / 40 = 0,2.' },
      q11: { text: 'При каком x функция y = 4x − 8 равна 0?', answer: '2', solution: '4x = 8 → x = 2.' },
      q12: { text: 'Мощность P = I²R. При I = 3 и R = 7 найдите P.', answer: '63', solution: '9 · 7 = 63.' },
      q13: { text: 'Наибольшее целое решение неравенства x + 4 ≤ 11.', answer: '7', solution: 'x ≤ 7 → 7.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 3, d = 6. Найдите a₅.', answer: '27', solution: '3 + 4·6 = 27.' },
      q15: { diagram: 'triangle', text: 'Катеты прямоугольного треугольника 5 и 12. Найдите гипотенузу.', answer: '13', solution: '√(25 + 144) = 13.' },
      q16: { diagram: 'circle', text: 'Центральный угол 130°. Найдите вписанный угол на ту же дугу.', answer: '65', solution: '130 / 2 = 65.' },
      q17: { diagram: 'trapezoid', text: 'Основания трапеции 7 и 13, высота 6. Найдите площадь.', answer: '60', solution: '10 · 6 = 60.' },
      q18: { text: 'Ромб на клетках с диагоналями 6 и 8. Найдите площадь.', answer: '24', solution: '(6 · 8) / 2 = 24.' },
      q19: { text: 'Номер верного утверждения: 1) Вертикальные углы равны. 2) Смежные углы всегда равны. 3) Параллельные прямые пересекаются.', answer: '1', solution: 'Верно №1.' },
    },
    {
      id: 'math-var-6', title: 'Вариант №6 · Шины R18 (Ященко)', tag: 'ОГЭ-2026 · 19 заданий',
      p15: [
        { num: '№1', diagram: 'tire', text: 'Для шины 235/60 R18 найдите высоту боковины H (в мм).', answer: '141', solution: '235 · 0,60 = 141 мм.' },
        { num: '№2', diagram: 'tire', text: 'Переведите диаметр диска 18 дюймов в миллиметры (1 дюйм = 25,4 мм).', answer: '457.2', solution: '18 · 25,4 = 457,2 мм.' },
        { num: '№3', diagram: 'tire', text: 'Найдите полный диаметр колеса 235/60 R18 (в мм).', answer: '739.2', solution: '457,2 + 2 · 141 = 739,2 мм.' },
        { num: '№4', diagram: 'tire', text: 'Найдите диаметр колеса 185/60 R14 (в мм).', answer: '577.6', solution: '14·25,4 + 2·111 = 355,6 + 222 = 577,6 мм.' },
        { num: '№5', text: 'Замена 1 колеса стоит 400 ₽. Сколько стоит замена 4 колёс со скидкой 200 ₽?', answer: '1400', solution: '1600 − 200 = 1400 ₽.' },
      ],
      q6: { text: 'Найдите значение: (3,6 · 0,5) / 0,9.', answer: '2', solution: '4 · 0,5 = 2.' },
      q7: { text: 'Между какими целыми лежит √90? Запишите МЕНЬШЕЕ.', answer: '9', solution: '9² = 81 < 90 < 100 → 9.' },
      q8: { text: 'Найдите значение (a⁸ · a⁻²) / a⁴ при a = 7.', answer: '49', solution: 'a² = 49.' },
      q9: { text: 'Решите x² − 8x + 15 = 0. В ответ запишите меньший корень.', answer: '3', solution: 'Корни 3 и 5 → 3.' },
      q10: { text: 'Из 20 спортсменов 5 из России. Вероятность, что первым выступает россиянин?', answer: '0.25', solution: '5 / 20 = 0,25.' },
      q11: { text: 'Найдите y = 5x − 12 при x = 4.', answer: '8', solution: '20 − 12 = 8.' },
      q12: { text: 'Работа A = F·S. При F = 40 Н и S = 3,5 м найдите A.', answer: '140', solution: '40 · 3,5 = 140.' },
      q13: { text: 'Наименьшее целое решение 2x > 11.', answer: '6', solution: 'x > 5,5 → 6.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 12, d = −2. Найдите a₅.', answer: '4', solution: '12 + 4·(−2) = 4.' },
      q15: { text: 'В равнобедренном треугольнике угол при вершине 100°. Найдите угол при основании.', answer: '40', solution: '(180 − 100) / 2 = 40.' },
      q16: { diagram: 'circle', text: 'Вписанный угол 47°. Найдите центральный угол на ту же дугу.', answer: '94', solution: '47 · 2 = 94.' },
      q17: { text: 'Сторона ромба 9, высота 4. Найдите площадь ромба.', answer: '36', solution: '9 · 4 = 36.' },
      q18: { text: 'Прямоугольный треугольник на клетках: катеты 4 и 7. Найдите площадь.', answer: '14', solution: '(4 · 7) / 2 = 14.' },
      q19: { text: 'Номер верного утверждения: 1) Сумма углов треугольника 180°. 2) Все треугольники равны. 3) У ромба все углы прямые.', answer: '1', solution: 'Верно №1.' },
    },
    {
      id: 'math-var-7', title: 'Вариант №7 · Тарифы и связь (ФИПИ)', tag: 'ОГЭ-2025 · 19 заданий',
      p15: [
        { num: '№1', text: 'В тариф включено 300 минут. В январе израсходовано 350 минут. Сколько минут сверх пакета?', answer: '50', solution: '350 − 300 = 50 минут.' },
        { num: '№2', text: 'Каждая минута сверх пакета стоит 3 ₽. Сколько рублей доплаты за 50 лишних минут?', answer: '150', solution: '50 · 3 = 150 ₽.' },
        { num: '№3', text: 'Абонентская плата 450 ₽ + доплата 150 ₽. Итоговые расходы за январь (в ₽)?', answer: '600', solution: '450 + 150 = 600 ₽.' },
        { num: '№4', text: 'В пакет входит 4 ГБ интернета. Использовано 5,5 ГБ. Сколько полных дополнительных пакетов по 0,5 ГБ нужно докупить?', answer: '3', solution: '1,5 / 0,5 = 3 пакета.' },
        { num: '№5', text: 'Если 1 пакет интернета стоит 90 ₽, сколько стоят 3 пакета?', answer: '270', solution: '3 · 90 = 270 ₽.' },
      ],
      q6: { text: 'Найдите значение: 3/4 + 0,45.', answer: '1.2', solution: '0,75 + 0,45 = 1,2.' },
      q7: { text: 'Между какими целыми лежит √40? Запишите МЕНЬШЕЕ.', answer: '6', solution: '6² = 36 < 40 < 49 → 6.' },
      q8: { text: 'Найдите значение 2⁵ · 2⁻².', answer: '8', solution: '2³ = 8.' },
      q9: { text: 'Решите 3x + 12 = 0.', answer: '-4', solution: '3x = −12 → x = −4.' },
      q10: { text: 'Игральный кубик бросают 1 раз. Вероятность выпадения чётного числа?', answer: '0.5', solution: '3 / 6 = 0,5.' },
      q11: { text: 'Точка (2; y) лежит на прямой y = 6x − 5. Найдите y.', answer: '7', solution: '12 − 5 = 7.' },
      q12: { text: 'Закон Ома I = U / R. При U = 36 и R = 9 найдите I.', answer: '4', solution: '36 / 9 = 4.' },
      q13: { text: 'Наибольшее целое решение 3x ≤ 20.', answer: '6', solution: 'x ≤ 6,66 → 6.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 5, d = 4. Найдите a₆.', answer: '25', solution: '5 + 5·4 = 25.' },
      q15: { text: 'Внешний угол треугольника 120°. Найдите смежный с ним внутренний угол.', answer: '60', solution: '180 − 120 = 60.' },
      q16: { diagram: 'circle', text: 'Диаметр окружности 24. Найдите радиус.', answer: '12', solution: '24 / 2 = 12.' },
      q17: { diagram: 'trapezoid', text: 'Основания трапеции 5 и 11, высота 7. Найдите площадь.', answer: '56', solution: '8 · 7 = 56.' },
      q18: { text: 'Квадрат на клетках со стороной 9. Найдите периметр.', answer: '36', solution: '4 · 9 = 36.' },
      q19: { text: 'Номер верного утверждения: 1) Диагонали квадрата равны и перпендикулярны. 2) Все углы трапеции равны. 3) У круга есть углы.', answer: '1', solution: 'Верно №1.' },
    },
    {
      id: 'math-var-8', title: 'Вариант №8 · Деревни (Пифагор)', tag: 'Ященко · 19 заданий',
      p15: [
        { num: '№1', diagram: 'villages', text: 'От А до В 12 км, от В до С (под прямым углом) 16 км. Длина пути по шоссе А→В→С (в км)?', answer: '28', solution: '12 + 16 = 28 км.' },
        { num: '№2', diagram: 'villages', text: 'Найдите расстояние от А до С по прямой (катеты 12 и 16 км).', answer: '20', solution: '√(144 + 256) = √400 = 20 км.' },
        { num: '№3', diagram: 'villages', text: 'Сколько минут займёт путь 28 км по шоссе со скоростью 28 км/ч?', answer: '60', solution: '(28 / 28) · 60 = 60 мин.' },
        { num: '№4', diagram: 'villages', text: 'Сколько минут займёт путь 20 км по прямой со скоростью 15 км/ч?', answer: '80', solution: '(20 / 15) · 60 = 80 мин.' },
        { num: '№5', text: 'На сколько минут путь по шоссе (60 мин) быстрее пути по тропинке (80 мин)?', answer: '20', solution: '80 − 60 = 20 минут.' },
      ],
      q6: { text: 'Найдите значение: (6,4 · 0,5) / 0,8.', answer: '4', solution: '8 · 0,5 = 4.' },
      q7: { text: 'Между какими целыми лежит √20? Запишите БОЛЬШЕЕ.', answer: '5', solution: '4² < 20 < 5² → 5.' },
      q8: { text: 'Найдите значение √(6² · 2²).', answer: '12', solution: '6 · 2 = 12.' },
      q9: { text: 'Решите x² − 16 = 0. В ответ запишите меньший корень.', answer: '-4', solution: 'Корни −4 и 4 → −4.' },
      q10: { text: 'Из 100 билетов 7 выигрышных. Вероятность выиграть?', answer: '0.07', solution: '7 / 100 = 0,07.' },
      q11: { text: 'Найдите значение y = −3x + 10 при x = 2.', answer: '4', solution: '−6 + 10 = 4.' },
      q12: { text: 'Давление p = F / S. При F = 300 и S = 15 найдите p.', answer: '20', solution: '300 / 15 = 20.' },
      q13: { text: 'Наименьшее целое решение 5x > 16.', answer: '4', solution: 'x > 3,2 → 4.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 1, d = 7. Найдите a₅.', answer: '29', solution: '1 + 4·7 = 29.' },
      q15: { text: 'Углы треугольника относятся как 1:2:3. Найдите наибольший угол (в °).', answer: '90', solution: '180 / 6 · 3 = 90°.' },
      q16: { diagram: 'circle', text: 'Центральный угол 76°. Найдите вписанный угол на ту же дугу.', answer: '38', solution: '76 / 2 = 38.' },
      q17: { text: 'Основание параллелограмма 12, высота 7. Найдите площадь.', answer: '84', solution: '12 · 7 = 84.' },
      q18: { diagram: 'grid', text: 'Треугольник на клетках: основание 10, высота 3. Найдите площадь.', answer: '15', solution: '(10 · 3) / 2 = 15.' },
      q19: { text: 'Номер верного утверждения: 1) Треугольник со сторонами 1, 2, 4 существует. 2) Биссектриса делит угол пополам. 3) У квадрата диагонали не равны.', answer: '2', solution: 'Верно №2.' },
    },
    {
      id: 'math-var-9', title: 'Вариант №9 · Квартира и ремонт (ФИПИ)', tag: 'ОГЭ-2026 · 19 заданий',
      p15: [
        { num: '№1', text: 'Кухня имеет размеры 4 м × 3,5 м. Найдите её площадь в м².', answer: '14', solution: '4 · 3,5 = 14 м².' },
        { num: '№2', text: 'Найдите периметр этой кухни (4 м × 3,5 м) в метрах.', answer: '15', solution: '2 · (4 + 3,5) = 15 м.' },
        { num: '№3', text: 'Если ширина дверного проёма 1 м, сколько метров плинтуса нужно для кухни (периметр 15 м)?', answer: '14', solution: '15 − 1 = 14 м.' },
        { num: '№4', text: 'Один рулон обоев покрывает 5 м². Нужно оклеить 28 м². Сколько рулонов купить?', answer: '6', solution: '28 / 5 = 5,6 → 6 рулонов.' },
        { num: '№5', text: '6 рулонов обоев по 850 ₽ стоят (в рублях)?', answer: '5100', solution: '6 · 850 = 5100 ₽.' },
      ],
      q6: { text: 'Найдите значение: 2/5 + 0,85.', answer: '1.25', solution: '0,4 + 0,85 = 1,25.' },
      q7: { text: 'Между какими целыми лежит √60? Запишите МЕНЬШЕЕ.', answer: '7', solution: '7² = 49 < 60 < 64 → 7.' },
      q8: { text: 'Найдите значение 3⁷ / 3⁴.', answer: '27', solution: '3³ = 27.' },
      q9: { text: 'Решите x² − 6x + 8 = 0. В ответ запишите больший корень.', answer: '4', solution: 'Корни 2 и 4 → 4.' },
      q10: { text: 'Из 16 пирожков 4 с вишней. Вероятность вытащить с вишней?', answer: '0.25', solution: '4 / 16 = 0,25.' },
      q11: { text: 'Прямая y = 2x + b проходит через (3; 10). Найдите b.', answer: '4', solution: '6 + b = 10 → b = 4.' },
      q12: { text: 'Площадь прямоугольника S = ab. При S = 72 и a = 8 найдите b.', answer: '9', solution: '72 / 8 = 9.' },
      q13: { text: 'Наибольшее целое решение 4x ≤ 25.', answer: '6', solution: 'x ≤ 6,25 → 6.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 8, d = 5. Найдите a₄.', answer: '23', solution: '8 + 3·5 = 23.' },
      q15: { text: 'Один острый угол прямоугольного треугольника 28°. Найдите второй острый угол.', answer: '62', solution: '90 − 28 = 62.' },
      q16: { diagram: 'circle', text: 'Вписанный угол 29°. Найдите центральный угол на ту же дугу.', answer: '58', solution: '29 · 2 = 58.' },
      q17: { diagram: 'trapezoid', text: 'Средняя линия трапеции 9, высота 6. Найдите площадь.', answer: '54', solution: '9 · 6 = 54.' },
      q18: { text: 'Ромб на клетках с диагоналями 4 и 10. Найдите площадь.', answer: '20', solution: '(4 · 10) / 2 = 20.' },
      q19: { text: 'Номер верного утверждения: 1) Противоположные стороны параллелограмма равны. 2) Все хорды проходят через центр. 3) У трапеции все стороны равны.', answer: '1', solution: 'Верно №1.' },
    },
    {
      id: 'math-var-10', title: 'Вариант №10 · Итоговый ФИПИ (Микс)', tag: 'Контрольный · 19 заданий',
      p15: [
        { num: '№1', diagram: 'paper', text: 'Сколько листов формата A6 получится из одного листа A3?', answer: '8', solution: '2^(6−3) = 8.' },
        { num: '№2', diagram: 'tire', text: 'Шины 205/55 R16: найдите высоту боковины H (в мм).', answer: '112.75', solution: '205 · 0,55 = 112,75 мм.' },
        { num: '№3', diagram: 'villages', text: 'Катеты пути по шоссе 9 км и 12 км. Длина пути по прямой (в км)?', answer: '15', solution: '√(81 + 144) = 15 км.' },
        { num: '№4', text: 'Длина парной 4 м, ширина 2,5 м, высота 2,2 м. Объём парной в м³?', answer: '22', solution: '4 · 2,5 · 2,2 = 22 м³.' },
        { num: '№5', text: 'Товар стоил 5000 ₽, подорожал на 20%. Новая цена в ₽?', answer: '6000', solution: '5000 · 1,2 = 6000 ₽.' },
      ],
      q6: { text: 'Найдите значение: (5,4 · 0,3) / 0,9.', answer: '1.8', solution: '6 · 0,3 = 1,8.' },
      q7: { text: 'Между какими целыми лежит √110? Запишите МЕНЬШЕЕ.', answer: '10', solution: '10² = 100 < 110 < 121 → 10.' },
      q8: { text: 'Найдите значение (a¹⁵ · a⁻⁶) / a⁷ при a = 9.', answer: '81', solution: 'a² = 81.' },
      q9: { text: 'Решите x² − 10x + 21 = 0. В ответ запишите больший корень.', answer: '7', solution: 'Корни 3 и 7 → 7.' },
      q10: { text: 'Из 25 билетов 4 не выучены. Вероятность выученного билета?', answer: '0.84', solution: '21 / 25 = 0,84.' },
      q11: { text: 'Найдите y = 3x² − 2 при x = 3.', answer: '25', solution: '27 − 2 = 25.' },
      q12: { text: 'Теплота Q = cmΔt. При c = 500, m = 2, Δt = 8 найдите Q.', answer: '8000', solution: '500 · 2 · 8 = 8000.' },
      q13: { text: 'Наименьшее целое решение 6x ≥ 31.', answer: '6', solution: 'x ≥ 5,16 → 6.' },
      q14: { text: 'Арифметическая прогрессия: a₁ = 6, d = 4. Найдите a₁₀.', answer: '42', solution: '6 + 9·4 = 42.' },
      q15: { diagram: 'triangle', text: 'Катеты прямоугольного треугольника 8 и 15. Найдите гипотенузу.', answer: '17', solution: '√(64 + 225) = √289 = 17.' },
      q16: { diagram: 'circle', text: 'Центральный угол 144°. Найдите вписанный угол на ту же дугу.', answer: '72', solution: '144 / 2 = 72.' },
      q17: { diagram: 'trapezoid', text: 'Основания трапеции 10 и 16, высота 5. Найдите площадь.', answer: '65', solution: '13 · 5 = 65.' },
      q18: { text: 'Треугольник на клетках: основание 7, высота 6. Найдите площадь.', answer: '21', solution: '(7 · 6) / 2 = 21.' },
      q19: { text: 'Номер верного утверждения: 1) Через любые две точки проходит ровно одна прямая. 2) Все прямоугольники равны. 3) Сумма углов квадрата 180°.', answer: '1', solution: 'Верно №1.' },
    },
  ];

  return packs.map((p, idx) => ({
    id: p.id,
    title: p.title,
    examYear: idx < 5 ? '2026' : '2025',
    examKind: idx === 0 ? 'official' : 'trial',
    subtitle: 'Полная 1 часть ОГЭ: все 19 заданий (№1–5 практика, №6–14 алгебра, №15–19 геометрия)',
    tag: idx === 0 ? 'Демо ФИПИ · ОГЭ-2026' : idx < 5 ? 'Пробник · ОГЭ-2026' : 'Прошлогодний · ОГЭ-2025',
    hasGeoRule: true,
    questions: [
      ...p.p15.map((q) => ({ ...q, block: 'practice' })),
      { num: '№6', block: 'algebra', ...p.q6 },
      { num: '№7', block: 'algebra', ...p.q7 },
      { num: '№8', block: 'algebra', ...p.q8 },
      { num: '№9', block: 'algebra', ...p.q9 },
      { num: '№10', block: 'algebra', ...p.q10 },
      { num: '№11', block: 'algebra', ...p.q11 },
      { num: '№12', block: 'algebra', ...p.q12 },
      { num: '№13', block: 'algebra', ...p.q13 },
      { num: '№14', block: 'algebra', ...p.q14 },
      { num: '№15', block: 'geometry', ...p.q15 },
      { num: '№16', block: 'geometry', ...p.q16 },
      { num: '№17', block: 'geometry', ...p.q17 },
      { num: '№18', block: 'geometry', ...p.q18 },
      { num: '№19', block: 'geometry', ...p.q19 },
    ],
  }));
}

function buildRussianVariants() {
  const specs = [
    ['rus-var-1', 'Вариант №1 · Демо ОГЭ-2026', '2', '«Книга(1) прочитанная мной летом(2) оказалась(3) интересной»', '12', '1) стеклянный, утренний 2) песчаный, ветреный', '1', '1) пр..одолеть 2) пр..вокзальный 3) пр..мудрый', '2', 'нет пяти (пара) носков', 'пар', 'деревянный стол', 'управление', 'стол из дерева'],
    ['rus-var-2', 'Вариант №2 · Цыбулько / Дощинский', '3', '«Путник(1) остановившись у ручья(2) набрал(3) воды»', '12', '1) безветренный 2) ветреный (где одна Н?)', '2', '1) бе..звучный 2) ра..писание 3) и..дать (где С?)', '2', 'килограмм спелых (яблоко)', 'яблок', 'берег моря', 'согласование', 'морской берег'],
    ['rus-var-3', 'Вариант №3 · Синтаксис и Н/НН', '2', '«Мы вышли(1) когда дождь стих(2) и пошли(3) в парк»', '12', '1) оловянный, каменный 2) кожаный, глиняный (везде НН)', '1', '1) пр..школьный 2) пр..красный 3) пр..града (где И?)', '1', 'много красивых (туфля)', 'туфель', 'хрустальная ваза', 'управление', 'ваза из хрусталя'],
    ['rus-var-4', 'Вариант №4 · Приставки и нормы', '2', '«Ребята(1) уставшие после похода(2) быстро(3) уснули»', '12', '1) гусиный, лебединый 2) длинный, осенний (везде НН)', '2', '1) бе..шумный 2) ра..бить 3) бе..домный (где С?)', '1', 'пять пар (носок)', 'носков', 'книжная полка', 'управление', 'полка для книг'],
    ['rus-var-5', 'Вариант №5 · Пунктуация СПП', '2', '«Он сказал(1) что вернётся завтра(2) и закрыл(3) дверь»', '12', '1) сонный, лимонный 2) песчаный, серебряный (везде НН)', '1', '1) пр..открыть 2) пр..высить 3) пр..увеличить (где И?)', '1', 'несколько (килограмм) апельсинов', 'килограммов', 'лучи солнца', 'согласование', 'солнечные лучи'],
    ['rus-var-6', 'Вариант №6 · Деепричастия и корни', '2', '«Птицы(1) взмахнув крыльями(2) улетели(3) на юг»', '12', '1) деревянный, туманный 2) юный, румяный (везде НН)', '1', '1) ра..цвет 2) бе..граничный 3) и..бежать (где С?)', '1', 'пара новых (чулок)', 'чулок', 'шёлковое платье', 'управление', 'платье из шёлка'],
    ['rus-var-7', 'Вариант №7 · Вводные слова', '2', '«Эта задача(1) конечно(2) решается(3) очень быстро»', '12', '1) клюквенный, соломенный 2) льняной, ржаной (везде НН)', '1', '1) пр..бежать 2) пр..рвать 3) пр..ступить (где И?)', '1', 'более (красивый) рисунок', 'красивый', 'детский смех', 'управление', 'смех детей'],
    ['rus-var-8', 'Вариант №8 · Орфография ОГЭ-2025', '2', '«Снег(1) падавший с утра(2) наконец(3) прекратился»', '12', '1) старинный, карманный 2) ветреный, кожаный (везде НН)', '1', '1) бе..полезный 2) ра..гадать 3) в..лететь (где С?)', '1', 'около (пятьсот) рублей', 'пятисот', 'зимний вечер', 'управление', 'вечер зимой'],
    ['rus-var-9', 'Вариант №9 · Сложные нормы №8–9', '2', '«Друзья(1) встретившись у школы(2) пошли(3) на стадион»', '12', '1) авиационный, экскурсионный 2) звериный, ослиный (везде НН)', '1', '1) пр..шить 2) пр..следовать 3) пр..вратить (где И?)', '1', 'нет чистых (полотенце)', 'полотенец', 'железная дверь', 'управление', 'дверь из железа'],
    ['rus-var-10', 'Вариант №10 · Итоговый по русскому', '2', '«Тропинка(1) ведущая к реке(2) была(3) узкой»', '12', '1) весенний, искусственный 2) серебряный, куриный (везде НН)', '1', '1) и..печь 2) бе..дарный 3) ра..дать (где С?)', '1', 'пять (апельсин)', 'апельсинов', 'городской парк', 'управление', 'парк города'],
  ];

  const q1Bank = [
    { text: 'Задание №1 (Сжатое изложение). Каков минимальный объём слов для зачёта сжатого изложения на ОГЭ? Введите число.', answer: '70', solution: 'Минимальный объём сжатого изложения на ОГЭ — 70 слов.' },
    { text: 'Задание №1 (Сжатое изложение). Сколько раз аудиозапись текста изложения прослушивают на экзамене? Введите число.', answer: '2', solution: 'Текст изложения на ОГЭ прослушивают ровно 2 раза.' },
    { text: 'Задание №1 (Сжатое изложение). Сколько микротем (абзацев) стандартно содержит текст изложения ОГЭ? Введите число.', answer: '3', solution: 'В тексте изложения ОГЭ стандартно 3 микротемы (3 абзаца).' },
    { text: 'Задание №1 (Сжатое изложение). Какой приём сжатия использован при замене «яблоки, груши, сливы» на «фрукты»? 1) обобщение 2) исключение. (Номер)', answer: '1', solution: 'Замена однородных членов общим словом — это обобщение (1).' },
    { text: 'Задание №1 (Сжатое изложение). Если ученик убрал лишние повторы и вводные слова — это: 1) обобщение 2) исключение. (Номер)', answer: '2', solution: 'Удаление второстепенных деталей и повторов — исключение (2).' },
  ];

  return specs.map(([id, title, q2a, q5t, q5a, q6t, q6a, q7t, q7a, q8t, q8a, q9src, q9type, q9a], idx) => {
    const isCurrent = idx < 5;
    const isDemo = idx === 0;
    const q1 = q1Bank[idx % q1Bank.length];
    return {
    id,
    title,
    examYear: isCurrent ? '2026' : '2025',
    examKind: isDemo ? 'official' : 'trial',
    subtitle: 'Полный комплект №1–№9: сжатое изложение, синтаксис, пунктуация, орфография и нормы',
    tag: isDemo ? 'Демо ФИПИ · ОГЭ-2026' : isCurrent ? 'Пробник · ОГЭ-2026' : 'Прошлогодний · ОГЭ-2025',
    hasGeoRule: false,
    questions: [
      { num: '№1', block: 'syntax', text: q1.text, answer: q1.answer, solution: q1.solution },
      { num: '№2', block: 'syntax', text: `Сколько грамматических основ в сложном предложении из ${q2a} частей, соединённых союзом «и»? Введите число.`, answer: q2a, solution: `В предложении ${q2a} грамматических основы.` },
      { num: '№3', block: 'syntax', text: 'Укажите номер верного утверждения: 1) Безличное предложение не имеет подлежащего. 2) Подлежащее стоит в винительном падеже.', answer: '1', solution: 'В безличном предложении подлежащего нет (№1).' },
      { num: '№4', block: 'syntax', text: 'Ставится ли тире между подлежащим и сказуемым в «Байкал — глубокое озеро»? (1 — да, 2 — нет)', answer: '1', solution: 'Оба главных члена — существительные в Им.п., тире ставится (1).' },
      { num: '№5', block: 'syntax', text: `Укажите цифры на месте запятых (слитно): ${q5t}.`, answer: q5a, solution: `Оборот / придаточное выделяется с двух сторон: ${q5a}.` },
      { num: '№6', block: 'ortho', text: `Укажите номер верного ряда: ${q6t}.`, answer: q6a, solution: `Правильный номер ряда: ${q6a}.` },
      { num: '№7', block: 'ortho', text: `Укажите номер верного слова: ${q7t}.`, answer: q7a, solution: `Правильный номер: ${q7a}.` },
      { num: '№8', block: 'ortho', text: `Раскройте скобки в верной форме: «${q8t}». Введите одно слово.`, answer: q8a, solution: `Верная грамматическая форма: «${q8a}».` },
      { num: '№9', block: 'ortho', text: `Замените словосочетание «${q9src}» синонимичным со связью ${q9type}.`, answer: q9a, solution: `Главное слово не меняется → «${q9a}».` },
    ],
  };
  });
}

function buildInformaticsVariants() {
  // 10 complete OGE-2025/2026 Part-1 Informatics variants (ALL 10 auto-checked tasks №1–№10!)
  const items = [
    { id: 'inf-var-1', title: 'Вариант №1 · Демо ОГЭ-2026', bits: 16, delBytes: 16, word: 'тюлень', list: 'Ёж, лев, слон, олень, тюлень, носорог', xMax: 10, xAns: '8', gAns: '7', start: 3, end: 25, prog: '11211', bin: '101101', dec: '45', hex: '2A', hexDec: '42' },
    { id: 'inf-var-2', title: 'Вариант №2 · Ушаков ОГЭ-2026', bits: 8, delBytes: 9, word: '7', list: null, xMax: 14, xAns: '12', gAns: '7', start: 2, end: 18, prog: '1211', bin: '11001', dec: '25', hex: '1F', hexDec: '31' },
    { id: 'inf-var-3', title: 'Вариант №3 · Кодировки UTF-16', bits: 16, delBytes: 14, word: 'олень', list: 'Кит, лев, волк, олень, медведь', xMax: 12, xAns: '10', gAns: '7', start: 4, end: 20, prog: '2112', bin: '100110', dec: '38', hex: '2B', hexDec: '43' },
    { id: 'inf-var-4', title: 'Вариант №4 · Алгебра логики', bits: 8, delBytes: 8, word: '6', list: null, xMax: 18, xAns: '16', gAns: '7', start: 5, end: 23, prog: '1121', bin: '11101', dec: '29', hex: '32', hexDec: '50' },
    { id: 'inf-var-5', title: 'Вариант №5 · Графы и пути', bits: 16, delBytes: 12, word: 'слон', list: 'Ёж, лев, слон, олень, жираф', xMax: 8, xAns: '6', gAns: '7', start: 1, end: 15, prog: '1221', bin: '101010', dec: '42', hex: '20', hexDec: '32' },
    { id: 'inf-var-6', title: 'Вариант №6 · Системы счисления', bits: 8, delBytes: 10, word: '8', list: null, xMax: 20, xAns: '18', gAns: '7', start: 3, end: 17, prog: '1212', bin: '11011', dec: '27', hex: '2C', hexDec: '44' },
    { id: 'inf-var-7', title: 'Вариант №7 · Файлы и адреса', bits: 16, delBytes: 18, word: 'носорог', list: 'Лев, слон, олень, тюлень, носорог', xMax: 16, xAns: '14', gAns: '7', start: 2, end: 22, prog: '2121', bin: '100011', dec: '35', hex: '3A', hexDec: '58' },
    { id: 'inf-var-8', title: 'Вариант №8 · Поисковые запросы', bits: 8, delBytes: 7, word: '5', list: null, xMax: 22, xAns: '20', gAns: '7', start: 6, end: 24, prog: '1112', bin: '11110', dec: '30', hex: '1E', hexDec: '30' },
    { id: 'inf-var-9', title: 'Вариант №9 · Исполнители №5', bits: 16, delBytes: 10, word: 'лев', list: 'Ёж, лев, слон, олень, тюлень', xMax: 24, xAns: '22', gAns: '7', start: 4, end: 26, prog: '1211', bin: '101110', dec: '46', hex: '30', hexDec: '48' },
    { id: 'inf-var-10', title: 'Вариант №10 · Итоговый ФИПИ', bits: 8, delBytes: 11, word: '9', list: null, xMax: 26, xAns: '24', gAns: '7', start: 2, end: 20, prog: '2111', bin: '110101', dec: '53', hex: '3F', hexDec: '63' },
  ];

  return items.map((it, idx) => {
    const k = idx + 1;
    const bytesPerChar = it.bits / 8;
    const q1Text = it.list
      ? `Кодировка UTF-16 (${it.bits} бит). Из списка «${it.list}» вычеркнули слово, запятую и пробел — объём уменьшился на ${it.delBytes} байт. Какое слово вычеркнули?`
      : `Кодировка KOI-8 (${it.bits} бит). Вычеркнули слово, запятую и пробел — объём уменьшился на ${it.delBytes} байт. Сколько букв было в слове?`;
    const q1Sol = `${it.delBytes} / ${bytesPerChar} = ${it.delBytes / bytesPerChar} символов; минус запятая и пробел (2) → ${it.word}.`;
    const q5a = 2 + k;
    const q5b = q5a * 2 + 3;
    const q8a = 100 + k * 20;
    const q8b = 80 + k * 10;
    const q8and = 30 + k * 5;
    const q8or = q8a + q8b - q8and;

    return {
      id: it.id,
      title: it.title,
      examYear: idx < 5 ? '2026' : '2025',
      examKind: idx === 0 ? 'official' : 'trial',
      subtitle: 'Полная 1 часть ОГЭ по информатике: все 10 заданий (№1–№10)',
      tag: idx === 0 ? 'Демо ФИПИ · ОГЭ-2026' : idx < 5 ? 'Пробник · ОГЭ-2026' : 'Прошлогодний · ОГЭ-2025',
      hasGeoRule: false,
      questions: [
        { num: '№1', block: 'info-data', text: q1Text, answer: it.word, solution: q1Sol },
        { num: '№2', block: 'info-data', text: 'Код: А=01, Б=100, В=101, Г=11. Расшифруйте сообщение 011101 (введите русские буквы).', answer: 'ага', solution: '01 (А) + 11 (Г) + 01 (А) = АГА.' },
        { num: '№3', block: 'info-data', text: `Найдите наибольшее целое x для истинности: (x < ${it.xMax}) И НЕ (x нечётное).`, answer: it.xAns, solution: `Чётное и строго меньше ${it.xMax} → ${it.xAns}.` },
        { num: '№4', block: 'info-algo', diagram: 'graph', text: 'По схеме графа выше найдите длину кратчайшего пути из A в E.', answer: it.gAns, solution: 'A→B(2)→D(3)→E(2) = 7.' },
        { num: '№5', block: 'info-algo', text: `Исполнитель умеет: 1) умножить на 2; 2) прибавить 3. Какое число получится из ${q5a} после программы 12?`, answer: String(q5b), solution: `${q5a} · 2 = ${q5a * 2}; ${q5a * 2} + 3 = ${q5b}.` },
        { num: '№6', block: 'info-algo', text: 'Программа печатает YES, если (s > 5) И (t > 5). Сколько пар из (6,7), (4,8), (9,6), (5,5) дадут YES?', answer: '2', solution: 'Подходят (6,7) и (9,6) — ровно 2 пары.' },
        { num: '№7', block: 'info-data', text: 'Соберите URL-адрес: 1) .ru 2) https:// 3) math 4) /oge.pdf. Запишите последовательность цифр.', answer: '2314', solution: 'https://math.ru/oge.pdf → 2314.' },
        { num: '№8', block: 'info-data', text: `В поиске: A = ${q8a} тыс., B = ${q8b} тыс., A & B = ${q8and} тыс. Сколько тысяч страниц по запросу A | B?`, answer: String(q8or), solution: `A | B = A + B − (A & B) = ${q8a} + ${q8b} − ${q8and} = ${q8or}.` },
        { num: '№9', block: 'info-algo', text: 'Направленные дороги: A→B, A→C, B→C, B→D, C→D. Сколько путей из A в D?', answer: '3', solution: 'A=1, B=1, C=2, D=1+2=3.' },
        { num: '№10', block: 'info-algo', text: `Переведите двоичное число ${it.bin}₂ в десятичную систему счисления.`, answer: it.dec, solution: `${it.bin}₂ = ${it.dec}₁₀ (также для тренировки: ${it.hex}₁₆ = ${it.hexDec}₁₀).` },
      ],
    };
  });
}

function buildPhysicsVariants() {
  // 10 complete OGE-2025/2026 Physics variants (10 core tasks per variant across all sections)
  return Array.from({ length: 10 }, (_, idx) => {
    const n = idx + 1;
    const m = 2 + idx;
    const a = 3 + (idx % 3);
    const f = m * a;
    const t = 5 + idx;
    const v = 10 + idx * 2;
    const sDist = v * t;
    const mKg = 2 + idx * 0.5;
    const fGrav = Math.round(mKg * 10);
    const waterM = (idx % 4) + 1;
    const dT = 10;
    const qKj = Math.round((4200 * waterM * dT) / 1000);
    const r1 = 3 + idx;
    const r2 = 5 + idx;
    const rSum = r1 + r2;
    const curr = 2;
    const volt = rSum * curr;
    const pVolt = 12 + idx * 2;
    const power = pVolt * 2;
    const ang = 20 + idx * 3;
    const angSum = ang * 2;
    const zStart = 88 + (idx % 6);
    const zAfter = zStart - 2;
    const aStart = 226 + idx * 2;
    const aAfter = aStart - 4;

    return {
      id: `phy-var-${n}`,
      title: n === 1 ? 'Вариант №1 · Демо ОГЭ-2026 Физика' : n === 2 ? 'Вариант №2 · Сборник Камзеевой' : `Вариант №${n} · ФИПИ / Камзеева`,
      examYear: idx < 5 ? '2026' : '2025',
      examKind: idx === 0 ? 'official' : 'trial',
      subtitle: 'Все разделы ОГЭ по физике: механика, теплота, электричество, оптика и ядерная физика',
      tag: idx === 0 ? 'Демо ФИПИ · ОГЭ-2026' : idx < 5 ? 'Пробник · ОГЭ-2026' : 'Прошлогодний · ОГЭ-2025',
      hasGeoRule: false,
      questions: [
        { num: '№1', block: 'mech-heat', text: `Тело массой ${m} кг движется с ускорением ${a} м/с². Найдите равнодействующую силу (в Н).`, answer: String(f), solution: `F = m · a = ${m} · ${a} = ${f} Н.` },
        { num: '№2', block: 'mech-heat', text: `Автомобиль проехал ${sDist} м за ${t} с. Найдите среднюю скорость (в м/с).`, answer: String(v), solution: `v = S / t = ${sDist} / ${t} = ${v} м/с.` },
        { num: '№3', block: 'mech-heat', text: `Найдите силу тяжести (в Н) для груза массой ${String(mKg).replace('.', ',')} кг (g = 10 Н/кг).`, answer: String(fGrav), solution: `F = m · g = ${mKg} · 10 = ${fGrav} Н.` },
        { num: '№4', block: 'mech-heat', text: `Сколько кДж теплоты нужно, чтобы нагреть ${waterM} кг воды на ${dT} °C (c = 4200 Дж/(кг·°C))?`, answer: String(qKj), solution: `Q = 4200 · ${waterM} · ${dT} / 1000 = ${qKj} кДж.` },
        { num: '№5', block: 'elec-opt', diagram: 'circuit', text: `Два резистора ${r1} Ом и ${r2} Ом соединены последовательно. Найдите общее сопротивление (в Ом).`, answer: String(rSum), solution: `R = R₁ + R₂ = ${r1} + ${r2} = ${rSum} Ом.` },
        { num: '№6', block: 'elec-opt', diagram: 'circuit', text: `Через участок цепи сопротивлением ${rSum} Ом течёт ток ${curr} А. Найдите напряжение (в В).`, answer: String(volt), solution: `U = I · R = ${curr} · ${rSum} = ${volt} В.` },
        { num: '№7', block: 'elec-opt', text: `Напряжение на лампе ${pVolt} В, сила тока 2 А. Найдите мощность лампы в ваттах.`, answer: String(power), solution: `P = U · I = ${pVolt} · 2 = ${power} Вт.` },
        { num: '№8', block: 'elec-opt', diagram: 'mirror', text: `Угол падения луча на плоское зеркало равен ${ang}°. Найдите угол между падающим и отражённым лучами (в °).`, answer: String(angSum), solution: `α + β = ${ang} + ${ang} = ${angSum}°.` },
        { num: '№9', block: 'elec-opt', text: `Ядро с зарядовым числом Z = ${zStart} испытало один альфа-распад (⁴₂He). Чему стало равно Z нового ядра?`, answer: String(zAfter), solution: `Z = ${zStart} − 2 = ${zAfter}.` },
        { num: '№10', block: 'elec-opt', text: `Ядро с массовым числом A = ${aStart} испытало один альфа-распад (⁴₂He). Чему стало равно A нового ядра?`, answer: String(aAfter), solution: `A = ${aStart} − 4 = ${aAfter}.` },
      ],
    };
  });
}

const TRIAL_VARIANTS_BY_SUBJECT = {
  math: buildMathVariants(),
  russian: buildRussianVariants(),
  informatics: buildInformaticsVariants(),
  physics: buildPhysicsVariants(),
};

const SKINS = [
  { id: 'classic', name: 'Классический Ирбис', price: 0, desc: 'Снежный барс-репетитор без лишнего' },
  { id: 'glasses', name: 'Очки отличника', price: 450, desc: '+100 к внимательности на всех 4 ОГЭ' },
  { id: 'scarf', name: 'Оранжевый шарф', price: 900, desc: 'Фирменный стиль онлайн-школы' },
  { id: 'headphones', name: 'Наушники для бота', price: 1600, desc: 'Полная концентрация на пробнике' },
  { id: 'crown', name: 'Корона «5 из 5»', price: 3000, desc: 'Редкий трофей за серьёзную подготовку' },
];

// ============================================================================
// 7. HELPERS
// ============================================================================
function normalizeAnswer(val) {
  return String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace('ё', 'е')
    .replace('−', '-');
}

function isAnswerCorrect(userVal, expected) {
  const aRaw = normalizeAnswer(userVal);
  const bRaw = normalizeAnswer(expected);
  if (!aRaw) return false;
  if (aRaw === bRaw) return true;
  const aNumStr = aRaw.replace(/\s+/g, '').replace(',', '.');
  const bNumStr = bRaw.replace(/\s+/g, '').replace(',', '.');
  if (aNumStr === bNumStr) return true;
  const na = Number(aNumStr);
  const nb = Number(bNumStr);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) {
    return Math.abs(na - nb) < 1e-6;
  }
  return false;
}

function formatTimer(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

async function nativeShareSafe({ title, text }) {
  try {
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share({ title, text });
      return 'shared';
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return 'cancelled';
  }
  return 'unsupported';
}

function openTelegramForward(text) {
  try {
    const url = `https://t.me/share/url?url=${encodeURIComponent('https://t.me')}&text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  } catch {
    return false;
  }
}

function openVkForward(text) {
  try {
    const url = `https://vk.com/share.php?comment=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  } catch {
    return false;
  }
}

function dateToKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTodayKey() {
  return dateToKey(new Date());
}

function getCurrentWeekKeys() {
  const now = new Date();
  const day = now.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMon);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
    return dateToKey(d);
  });
}

function calcStreakFromDays(daysList) {
  const set = new Set(daysList || []);
  const now = new Date();
  const today = dateToKey(now);
  const yestDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yesterday = dateToKey(yestDate);

  let cursor = null;
  if (set.has(today)) cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  else if (set.has(yesterday)) cursor = yestDate;
  else return 0;

  let count = 0;
  while (set.has(dateToKey(cursor))) {
    count += 1;
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
  }
  return count;
}

function downloadShareCardPng({ badge, headline, subline, stats, note }) {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    // Clean Foxford-style light canvas background
    ctx.fillStyle = '#F5F6FA';
    ctx.fillRect(0, 0, 960, 540);

    // Main white card
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(40, 36, 880, 468, 28);
    ctx.fill();
    ctx.strokeStyle = '#E6E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Top orange accent bar
    ctx.fillStyle = '#FF732B';
    ctx.beginPath();
    ctx.roundRect(40, 36, 880, 12, [28, 28, 0, 0]);
    ctx.fill();

    // Brand label
    ctx.fillStyle = '#1F2328';
    ctx.font = 'bold 26px Inter, system-ui, sans-serif';
    ctx.fillText('Ирбис ОГЭ · Подготовка к экзаменам', 76, 98);

    // Badge pill
    ctx.fillStyle = '#FFF3EC';
    ctx.beginPath();
    ctx.roundRect(76, 122, Math.min(420, badge.length * 11 + 44), 38, 19);
    ctx.fill();
    ctx.fillStyle = '#C2410C';
    ctx.font = 'bold 18px Inter, system-ui, sans-serif';
    ctx.fillText(badge, 96, 147);

    // Headline & subline
    ctx.fillStyle = '#1F2328';
    ctx.font = '800 40px Inter, system-ui, sans-serif';
    ctx.fillText(headline.slice(0, 40), 76, 218);

    ctx.fillStyle = '#5C6470';
    ctx.font = '500 22px Inter, system-ui, sans-serif';
    ctx.fillText(subline.slice(0, 66), 76, 258);

    // Stats boxes
    const boxW = 250;
    stats.slice(0, 3).forEach((st, idx) => {
      const bx = 76 + idx * (boxW + 24);
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.roundRect(bx, 290, boxW, 92, 18);
      ctx.fill();
      ctx.strokeStyle = '#E6E8F0';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#5C6470';
      ctx.font = '600 16px Inter, system-ui, sans-serif';
      ctx.fillText(st.label, bx + 20, 322);

      ctx.fillStyle = '#FF732B';
      ctx.font = '800 28px Inter, system-ui, sans-serif';
      ctx.fillText(st.value, bx + 20, 362);
    });

    // Optional personal note
    if (note && note.trim()) {
      ctx.fillStyle = '#FFF3EC';
      ctx.beginPath();
      ctx.roundRect(76, 404, 808, 66, 16);
      ctx.fill();
      ctx.fillStyle = '#1F2328';
      ctx.font = '600 19px Inter, system-ui, sans-serif';
      ctx.fillText(`«${note.trim().slice(0, 72)}»`, 96, 444);
    } else {
      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 18px Inter, system-ui, sans-serif';
      ctx.fillText('Математика · Русский · Информатика · Физика', 76, 456);
    }

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'irbis-oge-result.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  } catch {
    return false;
  }
}

const IRBIS_SYSTEM_PROMPT = `Ты — снежный барс Ирбис, дружелюбный и точный репетитор по подготовке к ОГЭ для 8–9 класса (математика, русский язык, информатика, физика).
Правила:
1. Общайся на «ты», тепло, коротко и без воды.
2. Объясняй задачи по шагам: «Дано / Найти → Шаг 1 → Шаг 2 → Ответ в бланк».
3. Всегда проверяй свои вычисления перед ответом.
4. Отвечай на русском языке, понятным школьнику языком.`;

const AI_TOPICS_BY_SUBJECT = {
  math: [
    '№1–5 Шины и диаметр колеса',
    '№1–5 Листы бумаги A0–A7',
    '№1–5 Деревни, дороги и Пифагор',
    '№6–8 Дроби и степени',
    '№9–10 Квадратные уравнения и вероятность',
    '№14 Арифметическая прогрессия',
    '№15–17 Геометрия: треугольники, окружность, трапеция',
  ],
  russian: [
    '№2–3 Грамматическая основа',
    '№5 Пунктуация (причастный / деепричастный оборот)',
    '№6 Орфография: Н и НН',
    '№7 Приставки ПРИ-/ПРЕ- и З/С',
    '№9 Замена словосочетания (согласование ↔ управление)',
  ],
  informatics: [
    '№1 Объём информации и кодировки (UTF-16 / KOI-8)',
    '№3 Алгебра логики (И, ИЛИ, НЕ)',
    '№5 Алгоритмы исполнителя',
    '№10 Перевод из двоичной / 16-ричной системы в 10-ричную',
  ],
  physics: [
    'Механика: скорость, ускорение, 2-й закон Ньютона',
    'Тепловые явления: Q = cmΔt и перевод в кДж',
    'Электричество: закон Ома, цепи и мощность',
    'Оптика и альфа/бета-распад',
  ],
};

async function callIrbisGemini({ apiKey, proxyUrl, userMessage, jsonTaskMode = false }) {
  const cleanProxy = (proxyUrl || '').trim();
  const cleanKey = (apiKey || '').trim();

  if (!cleanProxy && !cleanKey) {
    throw new Error('NO_KEY');
  }

  const promptBody = jsonTaskMode
    ? `Сгенерируй ОДНУ новую уникальную задачу формата ОГЭ (с коротким точным ответом для бланка — числом или одним словом/словосочетанием).
Тема: ${userMessage}.
Верни СТРОГО валидный JSON без markdown-обёрток и лишнего текста в формате:
{"ogeNum":"№...","condition":"текст задачи","hint":"короткая подсказка от Ирбиса","answer":"точный ответ для бланка","solution":["Шаг 1...","Шаг 2...","Ответ: ..."]}`
    : userMessage;

  if (cleanProxy) {
    const res = await fetch(cleanProxy, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: promptBody, jsonMode: jsonTaskMode }),
    });
    if (!res.ok) throw new Error(`Ошибка прокси (${res.status})`);
    const data = await res.json();
    if (!data.answer) throw new Error('Пустой ответ от прокси');
    return data.answer;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: IRBIS_SYSTEM_PROMPT }],
      },
      contents: [{ role: 'user', parts: [{ text: promptBody }] }],
      generationConfig: jsonTaskMode
        ? { temperature: 0.7, responseMimeType: 'application/json' }
        : { temperature: 0.6 },
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Ошибка Gemini API (${res.status})`;
    throw new Error(msg);
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Модель вернула пустой ответ');
  return text;
}

// ============================================================================
// 8. MAIN APPLICATION
// ============================================================================
export default function App() {
  const [subjectId, setSubjectId] = useState('math');
  const [mobileSubjectMenuOpen, setMobileSubjectMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('textbook'); // 'textbook' | 'trainer' | 'exams' | 'profile'

  const currentSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0],
    [subjectId]
  );

  // Persisted student state
  const [xp, setXp] = useState(() => {
    try {
      const v = localStorage.getItem('irbis_fx_xp');
      return v ? Number(v) : 150;
    } catch {
      return 150;
    }
  });
  const DAILY_GOAL = 1;
  const [streakDays, setStreakDays] = useState(() => {
    try {
      const raw = localStorage.getItem('irbis_fx_streak_days');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
      return [];
    } catch {
      return [];
    }
  });
  const [todayCount, setTodayCount] = useState(() => {
    try {
      const savedDay = localStorage.getItem('irbis_fx_today_date');
      if (savedDay === getTodayKey()) {
        return Number(localStorage.getItem('irbis_fx_today_count') || 0);
      }
      return 0;
    } catch {
      return 0;
    }
  });
  const [showStreakModal, setShowStreakModal] = useState(false);

  const todayKey = getTodayKey();
  const todayDoneStreak = streakDays.includes(todayKey);
  const streak = useMemo(() => calcStreakFromDays(streakDays), [streakDays]);
  const [readTopics, setReadTopics] = useState(() => {
    try {
      const v = localStorage.getItem('irbis_fx_read');
      return v ? JSON.parse(v) : [];
    } catch {
      return [];
    }
  });
  const [solvedIds, setSolvedIds] = useState(() => {
    try {
      const v = localStorage.getItem('irbis_fx_solved');
      return v ? JSON.parse(v) : [];
    } catch {
      return [];
    }
  });
  const [ownedSkins, setOwnedSkins] = useState(() => {
    try {
      const v = localStorage.getItem('irbis_fx_skins');
      return v ? JSON.parse(v) : ['classic'];
    } catch {
      return ['classic'];
    }
  });
  const [activeSkin, setActiveSkin] = useState(() => {
    try {
      return localStorage.getItem('irbis_fx_active_skin') || 'classic';
    } catch {
      return 'classic';
    }
  });
  const [examHistory, setExamHistory] = useState(() => {
    try {
      const v = localStorage.getItem('irbis_fx_exams');
      return v ? JSON.parse(v) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('irbis_fx_xp', String(xp));
      localStorage.setItem('irbis_fx_read', JSON.stringify(readTopics));
      localStorage.setItem('irbis_fx_solved', JSON.stringify(solvedIds));
      localStorage.setItem('irbis_fx_skins', JSON.stringify(ownedSkins));
      localStorage.setItem('irbis_fx_active_skin', activeSkin);
      localStorage.setItem('irbis_fx_exams', JSON.stringify(examHistory));
      localStorage.setItem('irbis_fx_streak_days', JSON.stringify(streakDays));
      localStorage.setItem('irbis_fx_today_date', getTodayKey());
      localStorage.setItem('irbis_fx_today_count', String(todayCount));
    } catch {
      // ignore storage errors
    }
  }, [xp, readTopics, solvedIds, ownedSkins, activeSkin, examHistory, streakDays, todayCount]);

  const recordDailyActivity = (amount = 1) => {
    const key = getTodayKey();
    setTodayCount((prev) => {
      const next = prev + amount;
      if (next >= DAILY_GOAL && !streakDays.includes(key)) {
        setStreakDays((days) => (days.includes(key) ? days : [...days, key]));
        setXp((x) => x + 50);
        showToast('🔥 Ударный режим засчитан на сегодня! +50 XP');
      }
      return next;
    });
  };

  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  // ---------------- AI IRBIS (GEMINI API) STATE ----------------
  const [aiApiKey, setAiApiKey] = useState(() => {
    try {
      return localStorage.getItem('irbis_fx_gemini_key') || '';
    } catch {
      return '';
    }
  });
  const [aiProxyUrl, setAiProxyUrl] = useState(() => {
    try {
      return localStorage.getItem('irbis_fx_proxy_url') || '';
    } catch {
      return '';
    }
  });
  const [showAiSettings, setShowAiSettings] = useState(false);

  // Trainer AI Task Generator state
  const [aiSelectedTopic, setAiSelectedTopic] = useState('');
  const [aiGenLoading, setAiGenLoading] = useState(false);
  const [aiGenError, setAiGenError] = useState('');
  const [aiGeneratedTask, setAiGeneratedTask] = useState(null);
  const [aiGenInput, setAiGenInput] = useState('');
  const [aiGenStatus, setAiGenStatus] = useState(null);
  const [aiGenShowHint, setAiGenShowHint] = useState(false);
  const [aiGenShowSol, setAiGenShowSol] = useState(false);

  // Textbook AI Formula / Cheat-Sheet Generator state (keyed by topic.id)
  const [aiCheatsheets, setAiCheatsheets] = useState({});
  const [aiCheatLoadingId, setAiCheatLoadingId] = useState(null);

  // Universal in-place AI Explain Modal (for Textbook, Trainer & Exams)
  const [aiExplainModal, setAiExplainModal] = useState(null);

  const saveAiCredentials = (keyVal, proxyVal) => {
    setAiApiKey(keyVal);
    setAiProxyUrl(proxyVal);
    try {
      localStorage.setItem('irbis_fx_gemini_key', keyVal);
      localStorage.setItem('irbis_fx_proxy_url', proxyVal);
    } catch {
      // ignore
    }
  };

  const openAiExplain = async (title, problemText) => {
    setAiExplainModal({ title, loading: true, text: '', error: '' });
    try {
      const reply = await callIrbisGemini({
        apiKey: aiApiKey,
        proxyUrl: aiProxyUrl,
        userMessage: `Предмет: ${currentSubject.name}. Разбери по шагам эту задачу ОГЭ (Дано → Шаг 1 → Решение → Ответ): ${problemText}`,
        jsonTaskMode: false,
      });
      setAiExplainModal({ title, loading: false, text: reply, error: '' });
    } catch (err) {
      if (err && err.message === 'NO_KEY') {
        setAiExplainModal({
          title,
          loading: false,
          text: '',
          error: 'API-ключ ещё не вставлен. Открой вкладку «Профиль» внизу и вставь свой Gemini API-ключ (или положи его в src/secretKey.js для APK).',
        });
      } else {
        setAiExplainModal({
          title,
          loading: false,
          text: '',
          error: err?.message || 'Не удалось связаться с Gemini API.',
        });
      }
    }
  };

  const handleGenerateCheatsheet = async (topic) => {
    setAiCheatLoadingId(topic.id);
    try {
      const reply = await callIrbisGemini({
        apiKey: aiApiKey,
        proxyUrl: aiProxyUrl,
        userMessage: `Сделай короткую чёткую памятку-шпаргалку для ОГЭ по предмету «${currentSubject.name}», тема «${topic.number} ${topic.title}»: только главные формулы, правила и 2 ловушки, на которых теряют баллы. Без воды, до 10 строк.`,
        jsonTaskMode: false,
      });
      setAiCheatsheets((prev) => ({ ...prev, [topic.id]: { text: reply, error: '' } }));
    } catch (err) {
      const msg =
        err && err.message === 'NO_KEY'
          ? 'Сначала вставь свой Gemini API-ключ внизу вкладки «Профиль»!'
          : err?.message || 'Ошибка генерации памятки.';
      setAiCheatsheets((prev) => ({ ...prev, [topic.id]: { text: '', error: msg } }));
    } finally {
      setAiCheatLoadingId(null);
    }
  };

  const handleGenerateAiTask = async () => {
    const topics = AI_TOPICS_BY_SUBJECT[subjectId] || [];
    const topicLabel = aiSelectedTopic || topics[0] || currentSubject.name;
    setAiGenLoading(true);
    setAiGenError('');
    setAiGenStatus(null);
    setAiGenInput('');
    setAiGenShowHint(false);
    setAiGenShowSol(false);

    try {
      const raw = await callIrbisGemini({
        apiKey: aiApiKey,
        proxyUrl: aiProxyUrl,
        userMessage: `${currentSubject.name}: ${topicLabel}`,
        jsonTaskMode: true,
      });
      const cleaned = raw.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(cleaned);
      if (!parsed.condition || !parsed.answer) {
        throw new Error('Некорректный формат задачи от ИИ');
      }
      setAiGeneratedTask({
        ogeNum: parsed.ogeNum || currentSubject.shortName,
        condition: String(parsed.condition),
        hint: String(parsed.hint || 'Проверь формулу и единицы измерения!'),
        answer: String(parsed.answer),
        solution: Array.isArray(parsed.solution) ? parsed.solution.map(String) : [String(parsed.solution || '')],
      });
    } catch (err) {
      if (err && err.message === 'NO_KEY') {
        setAiGenError('Сначала вставь свой Gemini API-ключ внизу вкладки «Профиль» (один раз, потом запомнится!).');
      } else {
        setAiGenError(err?.message || 'Ошибка соединения с Gemini API.');
      }
    } finally {
      setAiGenLoading(false);
    }
  };

  const handleCheckAiTask = () => {
    if (!aiGeneratedTask) return;
    const ok = isAnswerCorrect(aiGenInput, aiGeneratedTask.answer);
    setAiGenStatus(ok ? 'correct' : 'wrong');
    if (ok) {
      setXp((prev) => prev + 25);
      recordDailyActivity(1);
      showToast('+25 XP за решение ИИ-задачи!');
    } else {
      setAiGenShowSol(true);
    }
  };

  // Share experience / exam result modal state
  const [shareModal, setShareModal] = useState(null);
  const [shareNote, setShareNote] = useState('');

  const openProfileShare = () => {
    setShareNote('');
    setShareModal({
      mode: 'profile',
      badge: 'Мой опыт подготовки к ОГЭ',
      headline: `${xp} XP · Решено ${solvedIds.length} задач`,
      subline: `Изучено тем: ${readTopics.length} из ${totalTopicsAll} · Серия ${streak} дн.`,
      mood: 'celebrate',
      stats: [
        { label: 'Опыт', value: `${xp} XP` },
        { label: 'Решено задач', value: String(solvedIds.length) },
        { label: 'Тем в учебнике', value: `${readTopics.length}/${totalTopicsAll}` },
      ],
    });
  };

  const openExamShare = ({ subjectName, title, grade, total, max, geo, hasGeoRule }) => {
    setShareNote('');
    const geoPart = hasGeoRule ? ` (геометрия: ${geo}/5)` : '';
    setShareModal({
      mode: 'exam',
      badge: `Пробник ОГЭ · ${subjectName}`,
      headline: `Оценка ${grade} · ${total} из ${max} баллов`,
      subline: `${title}${geoPart}`,
      mood: grade >= 4 ? 'celebrate' : 'happy',
      stats: [
        { label: 'Оценка', value: String(grade) },
        { label: 'Баллы', value: `${total} / ${max}` },
        { label: hasGeoRule ? 'Геометрия' : 'Предмет', value: hasGeoRule ? `${geo} / 5` : subjectName },
      ],
    });
  };

  const buildShareText = (modal, note) => {
    if (!modal) return '';
    const lines = [
      `🐾 ${modal.badge}`,
      `🏆 ${modal.headline}`,
      `📘 ${modal.subline}`,
    ];
    if (note && note.trim()) {
      lines.push(`💬 Мой совет / опыт: «${note.trim()}»`);
    }
    lines.push('Готовлюсь в «Ирбис ОГЭ» — Математика, Русский, Информатика, Физика.');
    return lines.join('\n');
  };

  // ---------------- TEXTBOOK STATE ----------------
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [showFullDemoText, setShowFullDemoText] = useState(false);
  const [practiceInputs, setPracticeInputs] = useState({});
  const [practiceStatus, setPracticeStatus] = useState({});
  const [practiceHints, setPracticeHints] = useState({});
  const [practiceSolutions, setPracticeSolutions] = useState({});
  const [topicFeedback, setTopicFeedback] = useState({});

  const subjectTopics = TEXTBOOK_BY_SUBJECT[subjectId] || [];
  const filteredTopics = useMemo(() => {
    if (categoryFilter === 'all') return subjectTopics;
    return subjectTopics.filter((t) => t.category === categoryFilter);
  }, [subjectTopics, categoryFilter]);

  const currentTopic = useMemo(
    () => subjectTopics.find((t) => t.id === selectedTopicId) || null,
    [subjectTopics, selectedTopicId]
  );

  // ---------------- TRAINER STATE ----------------
  const [activeTrainerId, setActiveTrainerId] = useState(null);
  const [trainerIdx, setTrainerIdx] = useState(0);
  const [step1Selected, setStep1Selected] = useState(null);
  const [trainerInput, setTrainerInput] = useState('');
  const [trainerResult, setTrainerResult] = useState(null);
  const [trainerShowSolution, setTrainerShowSolution] = useState(false);
  const [trainerScore, setTrainerScore] = useState(0);
  const [trainerDone, setTrainerDone] = useState(false);

  const subjectTrainers = TRAINER_BY_SUBJECT[subjectId] || [];
  const activeTrainer = useMemo(
    () => subjectTrainers.find((m) => m.id === activeTrainerId) || null,
    [subjectTrainers, activeTrainerId]
  );

  // ---------------- TRIAL EXAM STATE ----------------
  const [examIsExpress, setExamIsExpress] = useState(false);
  const [activeExamId, setActiveExamId] = useState(null);
  const [examQIdx, setExamQIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState({});
  const [examTimeLeft, setExamTimeLeft] = useState(235 * 60);
  const [examFinished, setExamFinished] = useState(false);
  const [showRefSheet, setShowRefSheet] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [scratchText, setScratchText] = useState('');

  const subjectVariants = TRIAL_VARIANTS_BY_SUBJECT[subjectId] || [];
  const activeExam = useMemo(
    () => subjectVariants.find((v) => v.id === activeExamId) || null,
    [subjectVariants, activeExamId]
  );

  useEffect(() => {
    if (!activeExamId || examFinished) return;
    const id = setInterval(() => {
      setExamTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [activeExamId, examFinished]);

  // Switch subject cleanly
  const handleSelectSubject = (newId) => {
    setSubjectId(newId);
    setCategoryFilter('all');
    setAiSelectedTopic('');
    setSelectedTopicId(null);
    setActiveTrainerId(null);
    setActiveExamId(null);
    setExamFinished(false);
  };

  // ---------------- ACTIONS ----------------
  const openTopic = (id) => {
    setSelectedTopicId(id);
    setShowFullDemoText(false);
    if (!readTopics.includes(id)) {
      setReadTopics((prev) => [...prev, id]);
    }
  };

  const checkTextbookPractice = (item) => {
    const val = practiceInputs[item.id] || '';
    const ok = isAnswerCorrect(val, item.answer);
    setPracticeStatus((prev) => ({ ...prev, [item.id]: ok ? 'correct' : 'wrong' }));
    if (ok) {
      if (!solvedIds.includes(item.id)) {
        setSolvedIds((prev) => [...prev, item.id]);
        setXp((prev) => prev + 25);
        showToast('+25 XP за верное решение!');
      }
      recordDailyActivity(1);
    } else {
      setPracticeSolutions((prev) => ({ ...prev, [item.id]: true }));
    }
  };

  const startTrainer = (moduleId) => {
    setActiveTrainerId(moduleId);
    setTrainerIdx(0);
    setStep1Selected(null);
    setTrainerInput('');
    setTrainerResult(null);
    setTrainerShowSolution(false);
    setTrainerScore(0);
    setTrainerDone(false);
  };

  const checkTrainerFinal = (task) => {
    const ok = isAnswerCorrect(trainerInput, task.answer);
    setTrainerResult(ok ? 'correct' : 'wrong');
    if (ok) {
      setTrainerScore((s) => s + 1);
      if (!solvedIds.includes(task.id)) {
        setSolvedIds((prev) => [...prev, task.id]);
        setXp((prev) => prev + 30);
      }
      recordDailyActivity(1);
    } else {
      setTrainerShowSolution(true);
    }
  };

  const nextTrainerTask = () => {
    if (!activeTrainer) return;
    if (trainerIdx + 1 < activeTrainer.tasks.length) {
      setTrainerIdx((i) => i + 1);
      setStep1Selected(null);
      setTrainerInput('');
      setTrainerResult(null);
      setTrainerShowSolution(false);
    } else {
      setTrainerDone(true);
      setXp((prev) => prev + 40);
    }
  };

  const startExam = (variantId) => {
    setActiveExamId(variantId);
    setExamQIdx(0);
    setExamAnswers({});
    const mins = examIsExpress ? 20 : currentSubject.officialMinutes;
    setExamTimeLeft(mins * 60);
    setExamFinished(false);
    setShowScratchpad(false);
    setScratchText('');
  };

  const computeExamGrade = (exam, answers) => {
    let total = 0;
    let geo = 0;
    let geoMax = 0;
    exam.questions.forEach((q, idx) => {
      if (q.block === 'geometry') geoMax += 1;
      if (isAnswerCorrect(answers[idx], q.answer)) {
        total += 1;
        if (q.block === 'geometry') geo += 1;
      }
    });
    const passedGeo = !exam.hasGeoRule || geo >= 2;
    let grade = 2;
    if (exam.hasGeoRule && exam.questions.length === 19) {
      // Официальная шкала ОГЭ по математике (Часть 1: №1–19)
      if (passedGeo && total >= 18) grade = 5;
      else if (passedGeo && total >= 15) grade = 4;
      else if (passedGeo && total >= 8) grade = 3;
    } else {
      const ratio = total / Math.max(1, exam.questions.length);
      if (passedGeo && ratio >= 0.88) grade = 5;
      else if (passedGeo && ratio >= 0.68) grade = 4;
      else if (passedGeo && ratio >= 0.48) grade = 3;
    }
    return { total, geo, geoMax, passedGeo, grade };
  };

  const finishExam = () => {
    if (!activeExam) return;
    const { total, geo, grade } = computeExamGrade(activeExam, examAnswers);
    setExamFinished(true);
    setXp((prev) => prev + total * 15);
    recordDailyActivity(DAILY_GOAL);
    setExamHistory((prev) => [
      {
        id: `${activeExam.id}-${Date.now()}`,
        subject: currentSubject.shortName,
        title: activeExam.title,
        total,
        max: activeExam.questions.length,
        geo: activeExam.hasGeoRule ? geo : null,
        grade,
        date: new Date().toLocaleDateString('ru-RU'),
      },
      ...prev.slice(0, 7),
    ]);
  };

  const buyOrEquipSkin = (skin) => {
    if (ownedSkins.includes(skin.id)) {
      setActiveSkin(skin.id);
      showToast(`Скин «${skin.name}» надет!`);
      return;
    }
    if (xp < skin.price) {
      showToast(`Не хватает ${skin.price - xp} XP — реши пару задач в Учебнике!`);
      return;
    }
    setXp((prev) => prev - skin.price);
    setOwnedSkins((prev) => [...prev, skin.id]);
    setActiveSkin(skin.id);
    showToast(`Куплен и надет скин «${skin.name}»!`);
  };

  const totalTopicsAll = Object.values(TEXTBOOK_BY_SUBJECT).reduce((acc, arr) => acc + arr.length, 0);

  const navItems = [
    { id: 'textbook', label: 'Учебник', icon: BookOpen },
    { id: 'trainer', label: 'Тренажёр', icon: GraduationCap },
    { id: 'exams', label: 'Пробники', icon: FileCheck2 },
    { id: 'profile', label: 'Профиль', icon: User },
  ];

  const badgeColors = {
    practice: 'bg-[#FFF3EC] text-[#C2410C] border-[#FED7AA]',
    algebra: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
    geometry: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    syntax: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]',
    ortho: 'bg-[#FDF2F8] text-[#BE185D] border-[#FBCFE8]',
    'info-data': 'bg-[#F0F9FF] text-[#0369A1] border-[#BAE6FD]',
    'info-algo': 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
    'mech-heat': 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    'elec-opt': 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] text-[#1F2328] font-sans pb-24 md:pb-10 overflow-x-hidden">
      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-[#1F2328] text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF732B]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Universal AI Explain Modal */}
      {aiExplainModal && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 sm:p-6 shadow-xl border border-[#E6E8F0] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <IrbisMascot skin={activeSkin} mood={aiExplainModal.loading ? 'think' : 'happy'} size={42} />
                <div>
                  <div className="text-[11px] font-bold text-[#EA580C]">Разбор ИИ-Ирбиса</div>
                  <h3 className="font-extrabold text-sm sm:text-base text-[#1F2328]">{aiExplainModal.title}</h3>
                </div>
              </div>
              <button onClick={() => setAiExplainModal(null)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {aiExplainModal.loading ? (
              <div className="flex items-center gap-2.5 py-6 justify-center text-sm font-semibold text-[#5C6470]">
                <Loader2 className="w-5 h-5 animate-spin text-[#FF732B]" />
                Ирбис расписывает решение по шагам...
              </div>
            ) : aiExplainModal.error ? (
              <div className="space-y-3">
                <div className="bg-[#FFF5F5] border border-[#FECACA] text-[#991B1B] text-xs sm:text-sm rounded-xl p-3.5">
                  {aiExplainModal.error}
                </div>
                <button
                  onClick={() => {
                    setAiExplainModal(null);
                    setActiveTab('profile');
                    setShowAiSettings(true);
                  }}
                  className="w-full bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm py-2.5 rounded-xl"
                >
                  Перейти в Профиль и вставить ключ
                </button>
              </div>
            ) : (
              <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 text-xs sm:text-sm text-[#1F2328] leading-relaxed whitespace-pre-wrap">
                {aiExplainModal.text}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Share Experience / Exam Result Modal */}
      {shareModal && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl border border-[#E6E8F0] space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share2 className="w-5 h-5 text-[#FF732B]" />
                <h3 className="font-extrabold text-lg text-[#1F2328]">
                  {shareModal.mode === 'exam' ? 'Поделиться результатом пробника' : 'Поделиться опытом и прогрессом'}
                </h3>
              </div>
              <button
                onClick={() => setShareModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Share Card Preview */}
            <div className="rounded-2xl border border-[#E6E8F0] bg-[#FAFBFD] overflow-hidden">
              <div className="h-2 bg-[#FF732B]" />
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block text-xs font-bold bg-[#FFF3EC] text-[#C2410C] px-2.5 py-1 rounded-full">
                      {shareModal.badge}
                    </span>
                    <div className="text-xl font-extrabold text-[#1F2328]">{shareModal.headline}</div>
                    <div className="text-xs font-medium text-[#5C6470]">{shareModal.subline}</div>
                  </div>
                  <IrbisMascot skin={activeSkin} mood={shareModal.mood || 'celebrate'} size={72} />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {shareModal.stats.map((st, idx) => (
                    <div key={idx} className="bg-white border border-[#E6E8F0] rounded-xl p-2.5">
                      <div className="text-[11px] font-semibold text-[#5C6470]">{st.label}</div>
                      <div className="text-sm sm:text-base font-extrabold text-[#FF732B]">{st.value}</div>
                    </div>
                  ))}
                </div>

                {shareNote.trim() && (
                  <div className="bg-[#FFF3EC] border border-[#FED7AA] rounded-xl p-3 text-xs sm:text-sm text-[#1F2328] font-medium">
                    «{shareNote.trim()}»
                  </div>
                )}
              </div>
            </div>

            {/* Optional experience / tip input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#5C6470]">
                Добавь свой совет или комментарий (появится на карточке и в тексте):
              </label>
              <input
                type="text"
                maxLength={120}
                value={shareNote}
                onChange={(e) => setShareNote(e.target.value)}
                placeholder="Например: шины решаются за минуту по D = d + 2H!"
                className="w-full bg-[#F8FAFC] border border-[#D4D8E2] focus:border-[#FF732B] focus:bg-white focus:outline-none rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* Direct Forward / Share Actions */}
            <div className="space-y-2.5 pt-1">
              <button
                onClick={async () => {
                  const text = buildShareText(shareModal, shareNote);
                  const res = await nativeShareSafe({ title: 'Ирбис ОГЭ', text });
                  if (res === 'shared') {
                    showToast('Отправлено друзьям!');
                  } else if (res === 'unsupported') {
                    openTelegramForward(text);
                    showToast('Открыл пересылку в Telegram!');
                  }
                }}
                className="w-full bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                Переслать друзьям
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    openTelegramForward(buildShareText(shareModal, shareNote));
                    showToast('Открыл пересылку в Telegram');
                  }}
                  className="bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0369A1] font-bold text-xs sm:text-sm py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  В Telegram
                </button>
                <button
                  onClick={() => {
                    openVkForward(buildShareText(shareModal, shareNote));
                    showToast('Открыл пересылку в VK');
                  }}
                  className="bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#3730A3] font-bold text-xs sm:text-sm py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  В VK
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    const ok = downloadShareCardPng({
                      badge: shareModal.badge,
                      headline: shareModal.headline,
                      subline: shareModal.subline,
                      stats: shareModal.stats,
                      note: shareNote,
                    });
                    showToast(ok ? 'Карточка сохранена в PNG!' : 'Сохранение PNG недоступно');
                  }}
                  className="bg-[#F5F6FA] hover:bg-[#ECEEF5] text-[#1F2328] font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-[#E6E8F0] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF732B]" />
                  Картинка PNG
                </button>
                <button
                  onClick={async () => {
                    const ok = await copyTextSafe(buildShareText(shareModal, shareNote));
                    showToast(ok ? 'Скопировано в буфер' : 'Не удалось скопировать');
                  }}
                  className="bg-[#F5F6FA] hover:bg-[#ECEEF5] text-[#5C6470] font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 border border-[#E6E8F0] transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Копировать
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ударный режим Modal */}
      {showStreakModal && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#E6E8F0] space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 fill-[#FF732B] text-[#FF732B]" />
                <h3 className="font-extrabold text-lg text-[#1F2328]">Ударный режим</h3>
              </div>
              <button onClick={() => setShowStreakModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 bg-[#FFF3EC] border border-[#FED7AA] rounded-2xl p-4">
              <IrbisMascot skin={activeSkin} mood={todayDoneStreak ? 'celebrate' : 'happy'} size={68} />
              <div>
                <div className="text-3xl font-extrabold text-[#C2410C]">{streak} дн. подряд</div>
                <div className="text-xs font-semibold text-[#7C2D12] mt-0.5">
                  {todayDoneStreak
                    ? 'Цель дня выполнена! Огонёк сохранён.'
                    : `Реши хотя бы 1 задачу в Учебнике, Тренажёре или Пробнике — и серия сразу продлится!`}
                </div>
              </div>
            </div>

            {/* 7-day strip */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#5C6470]">Неделя ударного режима</div>
              <div className="grid grid-cols-7 gap-1.5">
                {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day, idx) => {
                  const weekKeys = getCurrentWeekKeys();
                  const cellKey = weekKeys[idx];
                  const isToday = cellKey === todayKey;
                  const isLit = streakDays.includes(cellKey);
                  return (
                    <div
                      key={day}
                      className={`flex flex-col items-center py-2 rounded-xl border text-xs font-bold ${
                        isLit
                          ? 'bg-[#FFF3EC] border-[#FF732B] text-[#C2410C]'
                          : isToday
                          ? 'bg-[#F8FAFC] border-[#1F2328] text-[#1F2328]'
                          : 'bg-[#F8FAFC] border-[#E6E8F0] text-[#94A3B8]'
                      }`}
                    >
                      <span>{day}</span>
                      <Flame className={`w-4 h-4 mt-1 ${isLit ? 'fill-[#FF732B] text-[#FF732B]' : 'text-slate-300'}`} />
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-[#5C6470] leading-relaxed">
                Серия считается по реальным календарным дням: достаточно ответить правильно хотя бы на 1 вопрос в Учебнике, Тренажёре или Пробнике — огонёк сразу загорится на сегодня!
              </p>
            </div>

            {/* Daily goal progress bar */}
            <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#1F2328]">Цель на сегодня</span>
                <span className="text-[#FF732B]">{Math.min(todayCount, DAILY_GOAL)} / {DAILY_GOAL} активность</span>
              </div>
              <div className="w-full h-2.5 bg-[#E6E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF732B] rounded-full transition-all"
                  style={{ width: `${Math.min(100, Math.round((todayCount / DAILY_GOAL) * 100))}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => {
                setShowStreakModal(false);
                openProfileShare();
              }}
              className="w-full bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              Переслать серию друзьям
            </button>
          </div>
        </div>
      )}

      {/* Subject-Aware Reference Sheet Modal */}
      {showRefSheet && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 shadow-xl border border-[#E6E8F0]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-[#FF732B]" />
                <h3 className="font-bold text-lg">Справочник ОГЭ · {currentSubject.name}</h3>
              </div>
              <button onClick={() => setShowRefSheet(false)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            {subjectId === 'math' && (
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0]">
                  <div className="font-bold text-[#4338CA] mb-1">Алгебра</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• Квадратное уравнение: <b>D = b² − 4ac</b>; <b>x = (−b ± √D) / (2a)</b></li>
                    <li>• Арифметическая прогрессия: <b>aₙ = a₁ + d(n − 1)</b></li>
                    <li>• Степени: <b>aᵐ · aⁿ = aᵐ⁺ⁿ</b>; <b>aᵐ / aⁿ = aᵐ⁻ⁿ</b></li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0]">
                  <div className="font-bold text-[#047857] mb-1">Геометрия</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• Пифагор: <b>c² = a² + b²</b> · Вписанный угол = <b>½ центрального</b></li>
                    <li>• Трапеция: <b>S = ((a + b) / 2) · h</b> · Ромб: <b>S = (d₁ · d₂) / 2</b></li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFF3EC] border border-[#FED7AA]">
                  <div className="font-bold text-[#C2410C] mb-1">Шины (№1–5)</div>
                  <div><b>1 дюйм = 25,4 мм</b> · <b>H = B · (P / 100)</b> · <b>D = d · 25,4 + 2H</b></div>
                </div>
              </div>
            )}

            {subjectId === 'russian' && (
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE]">
                  <div className="font-bold text-[#6D28D9] mb-1">Н / НН и Приставки</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• Исключения с НН: <b>оловянный, деревянный, стеклянный</b></li>
                    <li>• Исключение с Н: <b>ветреный</b> (но <b>безветренный</b>)</li>
                    <li>• <b>ПРИ-</b>: близость, приближение, неполнота · <b>ПРЕ-</b>: «очень» или «пере-»</li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0]">
                  <div className="font-bold text-[#1F2328] mb-1">Словосочетания (№9)</div>
                  <div>Главное слово <b>не меняется</b>: «деревянный стол» → «стол из дерева», «берег моря» → «морской берег».</div>
                </div>
              </div>
            )}

            {subjectId === 'informatics' && (
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]">
                  <div className="font-bold text-[#0369A1] mb-1">Кодировки и степени двойки</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• <b>1 байт = 8 бит</b> · UTF-16 = <b>2 байта</b> · KOI-8 = <b>1 байт</b></li>
                    <li>• Степени 2: <b>1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024</b></li>
                    <li>• 16-ричная: <b>A=10, B=11, C=12, D=13, E=14, F=15</b></li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0]">
                  <div className="font-bold text-[#1F2328] mb-1">Логика (№3)</div>
                  <div><b>НЕ (x &lt; a) ⇔ x ≥ a</b> · <b>НЕ (x &gt; a) ⇔ x ≤ a</b></div>
                </div>
              </div>
            )}

            {subjectId === 'physics' && (
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
                  <div className="font-bold text-[#047857] mb-1">Константы ФИПИ</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• <b>g = 10 м/с²</b> · <b>c (воды) = 4200 Дж/(кг·°C)</b> · <b>ρ (воды) = 1000 кг/м³</b></li>
                  </ul>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0]">
                  <div className="font-bold text-[#1F2328] mb-1">Основные формулы</div>
                  <ul className="space-y-1 text-slate-700">
                    <li>• Механика: <b>v = S / t</b>; <b>F = m · a</b>; <b>ρ = m / V</b></li>
                    <li>• Теплота: <b>Q = c · m · Δt</b> (1 кДж = 1000 Дж)</li>
                    <li>• Электричество: <b>I = U / R</b>; <b>P = U · I</b>; послед. <b>R = R₁ + R₂</b></li>
                    <li>• Альфа-распад (⁴₂He): <b>A − 4</b>, <b>Z − 2</b></li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Top Foxford-style Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E6E8F0]">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={() => {
              setActiveTab('textbook');
              setSelectedTopicId(null);
            }}
            className="flex items-center gap-2 text-left min-w-0"
          >
            <IrbisMascot skin={activeSkin} size={36} />
            <div className="truncate">
              <div className="font-extrabold text-sm sm:text-base leading-tight tracking-tight text-[#1F2328]">
                Ирбис <span className="text-[#FF732B]">ОГЭ</span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#5C6470] font-medium truncate">
                4 предмета · 40 вариантов
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F5F6FA] p-1 rounded-xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    active ? 'bg-white text-[#1F2328] shadow-sm' : 'text-[#5C6470] hover:text-[#1F2328]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#FF732B]' : ''}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right stats */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setShowStreakModal(true)}
              className="flex items-center gap-1 sm:gap-1.5 bg-[#FFF3EC] hover:bg-[#FFE5D6] text-[#C2410C] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
              title="Ударный режим"
            >
              <Flame className={`w-3.5 h-3.5 shrink-0 ${todayDoneStreak ? 'fill-[#FF732B] text-[#FF732B]' : 'text-[#FF732B]'}`} />
              {streak} дн.
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-1 sm:gap-1.5 bg-[#F5F6FA] hover:bg-[#ECEEF5] text-[#1F2328] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Award className="w-3.5 h-3.5 shrink-0 text-[#FF732B]" />
              {xp} XP
            </button>
          </div>
        </div>

        {/* Subject Switcher Strip (Desktop row + Mobile collapsible dropdown so everything fits cleanly) */}
        {activeTab !== 'profile' && (
          <div className="border-t border-[#F1F3F8] bg-[#FAFBFD]">
            {/* Mobile dropdown switcher */}
            <div className="sm:hidden px-3 py-2">
              <button
                type="button"
                onClick={() => setMobileSubjectMenuOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-2 bg-white border border-[#E6E8F0] rounded-xl px-3 py-2 text-left shadow-xs"
              >
                <span className="flex items-center gap-2 min-w-0">
                  {(() => {
                    const ActiveIcon = currentSubject.icon;
                    return (
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${currentSubject.accentBg} ${currentSubject.accentText}`}>
                        <ActiveIcon className="w-3.5 h-3.5" />
                      </span>
                    );
                  })()}
                  <span className="font-bold text-xs text-[#1F2328] truncate">
                    {currentSubject.name}
                  </span>
                </span>
                <span className="flex items-center gap-1 text-[11px] font-semibold text-[#5C6470] shrink-0">
                  Предметы
                  <ChevronDown className={`w-4 h-4 text-[#5C6470] transition-transform duration-200 ${mobileSubjectMenuOpen ? 'rotate-180' : ''}`} />
                </span>
              </button>

              {mobileSubjectMenuOpen && (
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {SUBJECTS.map((subj) => {
                    const Icon = subj.icon;
                    const active = subj.id === subjectId;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => {
                          handleSelectSubject(subj.id);
                          setMobileSubjectMenuOpen(false);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all min-w-0 ${
                          active
                            ? subj.pillActive
                            : 'bg-white text-[#5C6470] border-[#E6E8F0] hover:text-[#1F2328]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{subj.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desktop horizontal switcher */}
            <div className="hidden sm:flex max-w-5xl mx-auto px-4 py-2.5 items-center gap-2">
              {SUBJECTS.map((subj) => {
                const Icon = subj.icon;
                const active = subj.id === subjectId;
                return (
                  <button
                    key={subj.id}
                    onClick={() => handleSelectSubject(subj.id)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-bold border transition-all ${
                      active
                        ? subj.pillActive
                        : 'bg-white text-[#5C6470] border-[#E6E8F0] hover:border-slate-300 hover:text-[#1F2328]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {subj.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6">
        {/* ================================================================ */}
        {/* TAB 1: УЧЕБНИК ОГЭ                                               */}
        {/* ================================================================ */}
        {activeTab === 'textbook' && !currentTopic && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-2 max-w-xl">
                <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${currentSubject.accentBg} ${currentSubject.accentText}`}>
                  <BookOpen className="w-3.5 h-3.5" />
                  Учебник ОГЭ · {currentSubject.name}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F2328]">
                  Разборы тем по шагам
                </h1>
                <p className="text-sm sm:text-base text-[#5C6470] leading-relaxed">
                  {currentSubject.description}. В каждой статье — алгоритм, реальный пример ФИПИ, частые ошибки и задачи с проверкой.
                </p>
              </div>
              <div className="flex items-center gap-3 bg-[#F8FAFC] border border-[#E6E8F0] rounded-2xl p-3.5 w-full sm:w-auto">
                <IrbisMascot skin={activeSkin} mood="happy" size={64} />
                <div>
                  <div className="text-xs font-semibold text-[#5C6470]">Изучено по предмету</div>
                  <div className="text-xl font-extrabold text-[#1F2328]">
                    {subjectTopics.filter((t) => readTopics.includes(t.id)).length} / {subjectTopics.length}
                  </div>
                  <div className="w-28 h-2 bg-[#E6E8F0] rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-[#FF732B] rounded-full transition-all"
                      style={{
                        width: `${Math.round(
                          (subjectTopics.filter((t) => readTopics.includes(t.id)).length /
                            Math.max(1, subjectTopics.length)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Category filter pills */}
            <div className="flex flex-wrap items-center gap-2">
              {currentSubject.filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setCategoryFilter(f.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                    categoryFilter === f.id
                      ? 'bg-[#1F2328] text-white border-[#1F2328]'
                      : 'bg-white text-[#5C6470] border-[#E6E8F0] hover:border-slate-300 hover:text-[#1F2328]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTopics.map((topic) => {
                const isRead = readTopics.includes(topic.id);
                const solvedCount = topic.practice.filter((p) => solvedIds.includes(p.id)).length;
                return (
                  <button
                    key={topic.id}
                    onClick={() => openTopic(topic.id)}
                    className="group text-left bg-white hover:border-[#FF732B]/60 border border-[#E6E8F0] rounded-2xl p-5 transition-all hover:shadow-md flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeColors[topic.category] || badgeColors.practice}`}>
                            {topic.number} · {topic.categoryLabel}
                          </span>
                          <span className="text-xs text-[#5C6470] font-medium">{topic.points}</span>
                        </div>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Открыто
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-[#1F2328] group-hover:text-[#EA580C] transition-colors">
                        {topic.title}
                      </h2>
                      <p className="text-sm text-[#5C6470] leading-relaxed">{topic.subtitle}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#F1F3F8] text-xs font-semibold">
                      <span className="text-[#5C6470]">
                        Практика: {solvedCount}/{topic.practice.length} · ~{topic.readTime}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#FF732B] group-hover:translate-x-0.5 transition-transform">
                        Открыть разбор <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SINGLE TEXTBOOK ARTICLE VIEW */}
        {activeTab === 'textbook' && currentTopic && (
          <article className="max-w-3xl mx-auto space-y-6">
            <button
              onClick={() => setSelectedTopicId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C6470] hover:text-[#1F2328]"
            >
              <ArrowLeft className="w-4 h-4" /> Все темы · {currentSubject.name}
            </button>

            <div className="bg-white rounded-2xl border border-[#E6E8F0] p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeColors[currentTopic.category] || badgeColors.practice}`}>
                  {currentTopic.number} · {currentTopic.categoryLabel}
                </span>
                <span className="text-xs font-semibold text-[#5C6470] bg-[#F5F6FA] px-2.5 py-1 rounded-lg">
                  {currentTopic.points}
                </span>
                <span className="text-xs font-semibold text-[#5C6470] bg-[#F5F6FA] px-2.5 py-1 rounded-lg">
                  Чтение ~{currentTopic.readTime}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1F2328]">{currentTopic.title}</h1>
              <p className="text-[#5C6470] text-sm sm:text-base">{currentTopic.subtitle}</p>

              <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#5C6470] mb-2">В этой статье</div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#1F2328]">
                  <span className="bg-white border border-[#E6E8F0] px-2.5 py-1 rounded-lg">1. Алгоритм по шагам</span>
                  <span className="bg-white border border-[#E6E8F0] px-2.5 py-1 rounded-lg">2. Разбор реального примера</span>
                  <span className="bg-white border border-[#E6E8F0] px-2.5 py-1 rounded-lg">3. Прототипы и правила</span>
                  <span className="bg-white border border-[#E6E8F0] px-2.5 py-1 rounded-lg">4. Частые ошибки</span>
                  <span className="bg-white border border-[#E6E8F0] px-2.5 py-1 rounded-lg">5. Практика с проверкой</span>
                </div>
              </div>
            </div>

            {/* 1. Algorithm */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-[#1F2328] flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#FFF3EC] text-[#EA580C] text-sm font-extrabold flex items-center justify-center">1</span>
                Краткий алгоритм решения
              </h2>
              <ol className="space-y-3">
                {currentTopic.algorithm.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#1F2328] leading-relaxed">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-[#F5F6FA] border border-[#E6E8F0] text-xs font-bold text-[#5C6470] flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 2. Demo Example */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#1F2328] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#4338CA] text-sm font-extrabold flex items-center justify-center">2</span>
                  Разбор реального примера
                </h2>
                <span className="text-xs font-bold text-[#4338CA] bg-[#EEF2FF] px-2.5 py-1 rounded-full">
                  {currentTopic.demoExample.badge}
                </span>
              </div>

              <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 space-y-3">
                <p className="text-sm sm:text-base font-medium text-[#1F2328] leading-relaxed">
                  {currentTopic.demoExample.shortCondition}
                </p>
                <button
                  onClick={() => setShowFullDemoText((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#4338CA] hover:underline"
                >
                  {showFullDemoText ? 'Скрыть полный текст условия' : 'Показать полный текст условия (как в КИМ)'}
                  {showFullDemoText ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
                {showFullDemoText && (
                  <p className="text-xs sm:text-sm text-[#5C6470] leading-relaxed pt-2 border-t border-[#E6E8F0]">
                    {currentTopic.demoExample.fullCondition}
                  </p>
                )}
              </div>

              {currentTopic.diagram && <ProblemDiagram type={currentTopic.diagram} />}

              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#5C6470]">Пошаговое решение</div>
                {currentTopic.demoExample.steps.map((st, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-[#1F2328]">
                    <span className="text-[#FF732B] font-bold">→</span>
                    <span>{st}</span>
                  </div>
                ))}
              </div>

              <div className="inline-flex items-center gap-2 bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] px-4 py-2 rounded-xl text-sm font-bold">
                <CheckCircle2 className="w-4 h-4" />
                Ответ в бланк ОГЭ: {currentTopic.demoExample.answer}
              </div>
            </section>

            {/* 3. Prototypes */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#1F2328] flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#FEF9C3] text-[#A16207] text-sm font-extrabold flex items-center justify-center">3</span>
                  Ключевые прототипы и формулы
                </h2>
                <button
                  disabled={aiCheatLoadingId === currentTopic.id}
                  onClick={() => handleGenerateCheatsheet(currentTopic)}
                  className="inline-flex items-center gap-1.5 bg-[#FFF3EC] hover:bg-[#FFE5D6] text-[#C2410C] border border-[#FED7AA] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors"
                >
                  {aiCheatLoadingId === currentTopic.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Wand2 className="w-3.5 h-3.5" />
                  )}
                  Сгенерировать памятку (ИИ)
                </button>
              </div>
              {aiCheatsheets[currentTopic.id]?.error && (
                <div className="bg-[#FFF5F5] border border-[#FECACA] text-[#991B1B] text-xs rounded-xl p-3">
                  {aiCheatsheets[currentTopic.id].error}
                </div>
              )}
              {aiCheatsheets[currentTopic.id]?.text && (
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-4 space-y-1.5">
                  <div className="text-xs font-extrabold text-[#B45309] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Памятка по формулам от Ирбиса (ИИ)
                  </div>
                  <div className="text-xs sm:text-sm text-[#1F2328] whitespace-pre-wrap leading-relaxed">
                    {aiCheatsheets[currentTopic.id].text}
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentTopic.prototypes.map((proto, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0] space-y-1.5">
                    <div className="font-bold text-sm text-[#1F2328]">{proto.name}</div>
                    <div className="inline-block font-mono text-xs font-bold bg-white border border-[#E6E8F0] text-[#EA580C] px-2.5 py-1 rounded-lg">
                      {proto.formula}
                    </div>
                    <p className="text-xs text-[#5C6470] leading-relaxed pt-1">{proto.mini}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Mistakes */}
            <section className="bg-[#FFF5F5] rounded-2xl border border-[#FECACA] p-6 space-y-3">
              <h2 className="text-lg font-extrabold text-[#991B1B] flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                Частые ошибки — на чём теряют баллы
              </h2>
              <ul className="space-y-2 text-sm text-[#7F1D1D]">
                {currentTopic.mistakes.map((m, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-bold mt-0.5">•</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 5. Practice */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-5">
              <div className="flex items-center gap-3">
                <IrbisMascot skin={activeSkin} mood="idle" size={52} />
                <div>
                  <h2 className="text-lg font-extrabold text-[#1F2328]">Закрепи тему на практике</h2>
                  <p className="text-xs sm:text-sm text-[#5C6470]">
                    Введи ответ как в бланке ОГЭ — если ошибёшься, Ирбис сразу откроет полное решение.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {currentTopic.practice.map((item, idx) => {
                  const status = practiceStatus[item.id];
                  const showHint = practiceHints[item.id];
                  const showSol = practiceSolutions[item.id];

                  return (
                    <div key={item.id} className="p-4 sm:p-5 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0] space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#5C6470]">
                          Задача {idx + 1} · {item.source}
                        </span>
                        {status === 'correct' && (
                          <span className="text-xs font-bold text-[#15803D] inline-flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Верно (+25 XP)
                          </span>
                        )}
                      </div>
                      <p className="text-sm sm:text-base font-medium text-[#1F2328]">{item.question}</p>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={practiceInputs[item.id] || ''}
                          onChange={(e) => setPracticeInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') checkTextbookPractice(item);
                          }}
                          placeholder="Введите ответ в бланк"
                          className="flex-1 bg-white border border-[#D4D8E2] focus:border-[#FF732B] focus:outline-none rounded-xl px-3.5 py-2.5 text-sm font-semibold"
                        />
                        <button
                          onClick={() => checkTextbookPractice(item)}
                          className="bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-colors"
                        >
                          Проверить
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                        <button
                          onClick={() => setPracticeHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                          className="inline-flex items-center gap-1 text-[#4338CA] hover:underline"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {showHint ? 'Скрыть подсказку Ирбиса' : 'Подсказка Ирбиса'}
                        </button>
                        <button
                          onClick={() => setPracticeSolutions((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                          className="inline-flex items-center gap-1 text-[#5C6470] hover:text-[#1F2328]"
                        >
                          {showSol ? 'Скрыть решение' : 'Показать полное решение'}
                        </button>
                        <button
                          onClick={() => openAiExplain(`${currentTopic.number} · Задача ${idx + 1}`, item.question)}
                          className="inline-flex items-center gap-1 text-[#EA580C] hover:underline"
                        >
                          <Bot className="w-3.5 h-3.5" /> Разобрать с ИИ
                        </button>
                      </div>

                      {showHint && (
                        <div className="bg-[#EEF2FF] border border-[#C7D2FE] text-[#312E81] text-xs sm:text-sm p-3 rounded-xl">
                          <b>Ирбис подсказывает:</b> {item.hint}
                        </div>
                      )}

                      {status === 'wrong' && (
                        <div className="text-xs sm:text-sm font-semibold text-[#DC2626] flex items-center gap-1.5">
                          <XCircle className="w-4 h-4 shrink-0" />
                          Пока не совпало. Посмотри разбор ниже и попробуй ещё раз!
                        </div>
                      )}

                      {showSol && (
                        <div className="bg-white border border-[#E6E8F0] p-3.5 rounded-xl space-y-1 text-xs sm:text-sm text-[#1F2328]">
                          <div className="font-bold text-[#047857] mb-1">Полное решение:</div>
                          {item.solution.map((line, k) => (
                            <div key={k}>{line}</div>
                          ))}
                          <div className="font-bold pt-1 text-[#EA580C]">Ответ: {item.answer.replace('.', ',')}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Self-check + Next Topic */}
            <div className="bg-white rounded-2xl border border-[#E6E8F0] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#1F2328]">Статья была понятной?</span>
                <button
                  onClick={() => {
                    setTopicFeedback((p) => ({ ...p, [currentTopic.id]: 'clear' }));
                    showToast('Отлично! Идём дальше.');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    topicFeedback[currentTopic.id] === 'clear'
                      ? 'bg-[#ECFDF5] border-[#34D399] text-[#047857]'
                      : 'bg-[#F8FAFC] border-[#E6E8F0] text-[#5C6470] hover:bg-slate-100'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" /> Да, понятно
                </button>
                <button
                  onClick={() => {
                    setTopicFeedback((p) => ({ ...p, [currentTopic.id]: 'questions' }));
                    setActiveTab('trainer');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-[#F8FAFC] border-[#E6E8F0] text-[#5C6470] hover:bg-slate-100"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> В тренажёр
                </button>
              </div>

              {(() => {
                const idx = subjectTopics.findIndex((t) => t.id === currentTopic.id);
                const next = subjectTopics[idx + 1];
                if (!next) return null;
                return (
                  <button
                    onClick={() => openTopic(next.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF732B] hover:text-[#EA5D17]"
                  >
                    Следующая: {next.title} <ArrowRight className="w-4 h-4" />
                  </button>
                );
              })()}
            </div>
          </article>
        )}

        {/* ================================================================ */}
        {/* TAB 2: ТРЕНАЖЁР (ПОШАГОВЫЙ РЕПЕТИТОР)                            */}
        {/* ================================================================ */}
        {activeTab === 'trainer' && !activeTrainer && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${currentSubject.accentBg} ${currentSubject.accentText}`}>
                  <GraduationCap className="w-3.5 h-3.5" />
                  Пошаговый репетитор · {currentSubject.name}
                </div>
                <h1 className="text-2xl font-extrabold text-[#1F2328]">Решай по шагам: Дано → Шаг 1 → Ответ</h1>
                <p className="text-sm text-[#5C6470]">
                  Ирбис разбивает каждую задачу на понятные шаги и сразу объясняет, почему работает именно это правило или формула.
                </p>
              </div>
              <IrbisMascot skin={activeSkin} mood="happy" size={70} />
            </section>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {subjectTrainers.map((mod) => {
                const solved = mod.tasks.filter((t) => solvedIds.includes(t.id)).length;
                return (
                  <div key={mod.id} className="bg-white rounded-2xl border border-[#E6E8F0] p-5 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <span
                        className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg border ${
                          mod.accent === 'orange'
                            ? badgeColors.practice
                            : mod.accent === 'indigo'
                            ? badgeColors.algebra
                            : badgeColors.geometry
                        }`}
                      >
                        {mod.badge}
                      </span>
                      <h2 className="text-lg font-extrabold text-[#1F2328]">{mod.title}</h2>
                      <p className="text-sm text-[#5C6470]">{mod.subtitle}</p>
                      <div className="text-xs font-semibold text-[#5C6470] pt-1">
                        Пройдено задач: {solved} из {mod.tasks.length}
                      </div>
                    </div>
                    <button
                      onClick={() => startTrainer(mod.id)}
                      className="w-full bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      Начать тренировку
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Inline AI OGE Task Generator inside Trainer */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] bg-[#FFF3EC] px-2.5 py-0.5 rounded-full">
                    <Wand2 className="w-3.5 h-3.5" /> Бесконечные задачи от ИИ-Ирбиса
                  </div>
                  <h2 className="text-lg font-extrabold text-[#1F2328]">Сгенерировать новую задачу ОГЭ</h2>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(AI_TOPICS_BY_SUBJECT[subjectId] || []).map((topic) => {
                  const active = (aiSelectedTopic || (AI_TOPICS_BY_SUBJECT[subjectId] || [])[0]) === topic;
                  return (
                    <button
                      key={topic}
                      onClick={() => setAiSelectedTopic(topic)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        active
                          ? 'bg-[#1F2328] text-white border-[#1F2328]'
                          : 'bg-[#F8FAFC] text-[#5C6470] border-[#E6E8F0] hover:text-[#1F2328]'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <button
                disabled={aiGenLoading}
                onClick={handleGenerateAiTask}
                className="w-full sm:w-auto bg-[#FF732B] hover:bg-[#EA5D17] disabled:opacity-60 text-white font-bold text-sm px-5 py-2.5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                {aiGenLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                {aiGenLoading ? 'Ирбис придумывает задачу...' : 'Сгенерировать задачу'}
              </button>

              {aiGenError && (
                <div className="bg-[#FFF5F5] border border-[#FECACA] text-[#991B1B] text-xs sm:text-sm rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span>{aiGenError}</span>
                  <button
                    onClick={() => {
                      setActiveTab('profile');
                      setShowAiSettings(true);
                    }}
                    className="font-bold underline text-[#C2410C]"
                  >
                    Вставить ключ в Профиле
                  </button>
                </div>
              )}

              {aiGeneratedTask && (
                <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold bg-[#FFF3EC] text-[#C2410C] px-2.5 py-1 rounded-lg">
                      {aiGeneratedTask.ogeNum} · ИИ-задача
                    </span>
                    {aiGenStatus === 'correct' && (
                      <span className="text-xs font-bold text-[#15803D] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Верно (+25 XP)
                      </span>
                    )}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#1F2328] leading-relaxed whitespace-pre-wrap">
                    {aiGeneratedTask.condition}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={aiGenInput}
                      onChange={(e) => setAiGenInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCheckAiTask();
                      }}
                      placeholder="Введите ответ в бланк"
                      className="flex-1 bg-white border border-[#D4D8E2] focus:border-[#FF732B] focus:outline-none rounded-xl px-3.5 py-2.5 text-sm font-bold"
                    />
                    <button
                      onClick={handleCheckAiTask}
                      className="bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm px-5 py-2.5 rounded-xl"
                    >
                      Проверить
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    <button onClick={() => setAiGenShowHint((v) => !v)} className="inline-flex items-center gap-1 text-[#4338CA] hover:underline">
                      <Lightbulb className="w-3.5 h-3.5" /> {aiGenShowHint ? 'Скрыть подсказку' : 'Подсказка'}
                    </button>
                    <button onClick={() => setAiGenShowSol((v) => !v)} className="text-[#5C6470] hover:text-[#1F2328]">
                      {aiGenShowSol ? 'Скрыть решение' : 'Полное решение'}
                    </button>
                    <button onClick={() => openAiExplain(aiGeneratedTask.ogeNum, aiGeneratedTask.condition)} className="inline-flex items-center gap-1 text-[#EA580C] hover:underline">
                      <Bot className="w-3.5 h-3.5" /> Разобрать подробнее с ИИ
                    </button>
                  </div>
                  {aiGenShowHint && (
                    <div className="bg-[#EEF2FF] border border-[#C7D2FE] text-[#312E81] text-xs sm:text-sm p-3 rounded-xl">
                      <b>Ирбис:</b> {aiGeneratedTask.hint}
                    </div>
                  )}
                  {aiGenShowSol && (
                    <div className="bg-white border border-[#E6E8F0] p-3.5 rounded-xl space-y-1 text-xs sm:text-sm text-[#1F2328]">
                      {aiGeneratedTask.solution.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      <div className="font-bold pt-1 text-[#EA580C]">Ответ: {aiGeneratedTask.answer}</div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'trainer' && activeTrainer && (
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setActiveTrainerId(null)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C6470] hover:text-[#1F2328]"
              >
                <ArrowLeft className="w-4 h-4" /> К выбору модуля
              </button>
              <span className="text-xs font-bold text-[#5C6470]">
                Задача {Math.min(trainerIdx + 1, activeTrainer.tasks.length)} из {activeTrainer.tasks.length}
              </span>
            </div>

            <div className="w-full h-2 bg-[#E6E8F0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF732B] transition-all"
                style={{
                  width: `${Math.round(((trainerDone ? activeTrainer.tasks.length : trainerIdx) / activeTrainer.tasks.length) * 100)}%`,
                }}
              />
            </div>

            {trainerDone ? (
              <div className="bg-white rounded-2xl border border-[#E6E8F0] p-8 text-center space-y-4">
                <div className="flex justify-center">
                  <IrbisMascot skin={activeSkin} mood="celebrate" size={100} />
                </div>
                <h2 className="text-2xl font-extrabold text-[#1F2328]">Тренировка завершена!</h2>
                <p className="text-sm text-[#5C6470]">
                  Верно с первой попытки: <b>{trainerScore} из {activeTrainer.tasks.length}</b> · Начислено бонусных <b>+40 XP</b>.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => startTrainer(activeTrainer.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E6E8F0] font-bold text-sm hover:bg-slate-50"
                  >
                    <RotateCcw className="w-4 h-4" /> Пройти ещё раз
                  </button>
                  <button
                    onClick={() => setActiveTrainerId(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm"
                  >
                    К другим модулям
                  </button>
                </div>
              </div>
            ) : (
              (() => {
                const task = activeTrainer.tasks[trainerIdx];
                const step1Ok = step1Selected === task.step1Correct;
                return (
                  <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold bg-[#FFF3EC] text-[#C2410C] px-3 py-1 rounded-full">
                        {task.ogeNum}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => openAiExplain(task.ogeNum, `Дано: ${task.given.join('; ')}. Найти: ${task.find}.`)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#EA580C] hover:underline"
                        >
                          <Bot className="w-3.5 h-3.5" /> Разобрать с ИИ
                        </button>
                        <button
                          onClick={() => setShowRefSheet(true)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#4338CA] hover:underline"
                        >
                          <BookMarked className="w-3.5 h-3.5" /> Справочник
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-3.5">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#5C6470] mb-1.5">Дано</div>
                        <ul className="space-y-1 text-sm font-medium text-[#1F2328]">
                          {task.given.map((g, i) => (
                            <li key={i}>• {g}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-[#FFF3EC]/70 border border-[#FED7AA] rounded-xl p-3.5">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#C2410C] mb-1.5">Найти</div>
                        <div className="text-sm font-bold text-[#1F2328]">{task.find}</div>
                      </div>
                    </div>

                    {task.diagram && <ProblemDiagram type={task.diagram} />}

                    <div className="space-y-2.5 pt-1">
                      <div className="text-sm font-bold text-[#1F2328]">{task.step1Question}</div>
                      <div className="space-y-2">
                        {task.step1Options.map((opt, idx) => {
                          const picked = step1Selected === idx;
                          const isRight = idx === task.step1Correct;
                          let cls = 'bg-white border-[#E6E8F0] hover:border-[#FF732B] text-[#1F2328]';
                          if (picked && isRight) cls = 'bg-[#ECFDF5] border-[#22C55E] text-[#065F46]';
                          else if (picked && !isRight) cls = 'bg-[#FFF5F5] border-[#EF4444] text-[#991B1B]';
                          return (
                            <button
                              key={idx}
                              onClick={() => setStep1Selected(idx)}
                              className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-semibold transition-all flex items-center justify-between ${cls}`}
                            >
                              <span>{opt}</span>
                              {picked && isRight && <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />}
                              {picked && !isRight && <XCircle className="w-4 h-4 text-[#DC2626]" />}
                            </button>
                          );
                        })}
                      </div>

                      {step1Selected !== null && (
                        <div className="flex items-start gap-3 bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-3.5">
                          <IrbisMascot skin={activeSkin} mood={step1Ok ? 'happy' : 'think'} size={44} />
                          <div className="text-xs sm:text-sm text-[#1F2328] leading-relaxed">
                            <b>Ирбис:</b>{' '}
                            {step1Ok ? task.step1Explain : 'Подумай ещё раз — загляни в «Дано» или в справочник!'}
                          </div>
                        </div>
                      )}
                    </div>

                    {step1Ok && (
                      <div className="space-y-3 pt-3 border-t border-[#E6E8F0]">
                        <div className="text-sm font-bold text-[#1F2328]">{task.finalPrompt}</div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={trainerInput}
                            onChange={(e) => setTrainerInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') checkTrainerFinal(task);
                            }}
                            placeholder="Введи ответ в бланк"
                            className="flex-1 bg-white border border-[#D4D8E2] focus:border-[#FF732B] focus:outline-none rounded-xl px-4 py-2.5 text-sm font-bold"
                          />
                          <button
                            onClick={() => checkTrainerFinal(task)}
                            className="bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm px-5 py-2.5 rounded-xl"
                          >
                            Проверить ответ
                          </button>
                        </div>

                        {trainerResult === 'correct' && (
                          <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 text-sm font-bold text-[#065F46]">
                              <CheckCircle2 className="w-5 h-5" />
                              Отлично! Верный ответ (+30 XP)
                            </div>
                            <button
                              onClick={nextTrainerTask}
                              className="bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold px-4 py-2 rounded-lg"
                            >
                              Дальше →
                            </button>
                          </div>
                        )}

                        {trainerResult === 'wrong' && (
                          <div className="space-y-3">
                            <div className="text-sm font-semibold text-[#DC2626] flex items-center gap-1.5">
                              <XCircle className="w-4 h-4" />
                              Не совпало — ниже полное решение:
                            </div>
                            <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 space-y-1 text-sm">
                              {task.fullSolution.map((line, i) => (
                                <div key={i}>{line}</div>
                              ))}
                              <div className="font-bold text-[#EA580C] pt-1">Ответ: {task.answer.replace('.', ',')}</div>
                            </div>
                            <button
                              onClick={nextTrainerTask}
                              className="bg-[#1F2328] hover:bg-slate-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl"
                            >
                              Следующая задача →
                            </button>
                          </div>
                        )}

                        {!trainerResult && !trainerShowSolution && (
                          <button
                            onClick={() => setTrainerShowSolution(true)}
                            className="text-xs font-semibold text-[#5C6470] hover:text-[#1F2328]"
                          >
                            Не получается? Показать полное решение
                          </button>
                        )}

                        {!trainerResult && trainerShowSolution && (
                          <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 space-y-1 text-sm">
                            {task.fullSolution.map((line, i) => (
                              <div key={i}>{line}</div>
                            ))}
                            <div className="font-bold text-[#EA580C] pt-1">Ответ: {task.answer.replace('.', ',')}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: ПРОБНИКИ ОГЭ (9 ВАРИАНТОВ ПО 4 ПРЕДМЕТАМ)                 */}
        {/* ================================================================ */}
        {activeTab === 'exams' && !activeExam && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
              <div className="space-y-1.5">
                <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${currentSubject.accentBg} ${currentSubject.accentText}`}>
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Тренировочные варианты ОГЭ · {currentSubject.name}
                </div>
                <h1 className="text-2xl font-extrabold text-[#1F2328]">Пробники КИМ с мгновенной проверкой</h1>
                <p className="text-sm text-[#5C6470]">
                  Реальный таймер экзамена ({currentSubject.officialLabel}), справочные материалы по предмету, черновик и разбор всех ошибок после завершения.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F1F3F8]">
                <span className="text-xs font-bold text-[#5C6470] mr-1">Режим таймера:</span>
                <button
                  onClick={() => setExamIsExpress(false)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    !examIsExpress
                      ? 'bg-[#1F2328] text-white border-[#1F2328]'
                      : 'bg-[#F8FAFC] text-[#5C6470] border-[#E6E8F0]'
                  }`}
                >
                  Как на реальном ОГЭ · {currentSubject.officialLabel}
                </button>
                <button
                  onClick={() => setExamIsExpress(true)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    examIsExpress
                      ? 'bg-[#1F2328] text-white border-[#1F2328]'
                      : 'bg-[#F8FAFC] text-[#5C6470] border-[#E6E8F0]'
                  }`}
                >
                  Экспресс-пробник · 20 мин
                </button>
              </div>
            </section>

            {[
              {
                year: '2026',
                heading: 'Нынешний год · ОГЭ-2026 (Демо ФИПИ и свежие пробники)',
                desc: 'Вариант №1 — официальный формат демоверсии ФИПИ, №2–5 — тренировочные пробники этого года.',
              },
              {
                year: '2025',
                heading: 'Прошлый год · ОГЭ-2025 (Архив прошлогодних вариантов)',
                desc: 'Проверенные прошлогодние КИМ и варианты сборников для дополнительной наработки скорости.',
              },
            ].map((group) => {
              const list = subjectVariants.filter((v) => v.examYear === group.year);
              return (
                <div key={group.year} className="space-y-3">
                  <div className="space-y-0.5">
                    <h2 className="text-base sm:text-lg font-extrabold text-[#1F2328]">{group.heading}</h2>
                    <p className="text-xs sm:text-sm text-[#5C6470]">{group.desc}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {list.map((v) => (
                      <div key={v.id} className="bg-white rounded-2xl border border-[#E6E8F0] p-4 sm:p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                                v.examKind === 'official'
                                  ? 'bg-[#ECFDF5] text-[#047857]'
                                  : v.examYear === '2026'
                                  ? `${currentSubject.accentBg} ${currentSubject.accentText}`
                                  : 'bg-[#F1F5F9] text-[#475569]'
                              }`}
                            >
                              {v.tag}
                            </span>
                            <span className="text-[11px] font-semibold text-[#5C6470] bg-[#F8FAFC] border border-[#E6E8F0] px-2 py-0.5 rounded-lg">
                              {v.examKind === 'official' ? 'Настоящий формат ФИПИ' : 'Тренировочный пробник'}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-extrabold text-[#1F2328]">{v.title}</h3>
                          <p className="text-xs sm:text-sm text-[#5C6470]">{v.subtitle}</p>
                          <div className="flex items-center gap-3 text-xs font-semibold text-[#5C6470] pt-1">
                            <span className="inline-flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5" /> {v.questions.length} заданий
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" /> {examIsExpress ? '20 мин' : currentSubject.officialLabel}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => startExam(v.id)}
                          className="w-full bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm py-2.5 rounded-xl transition-colors"
                        >
                          Начать вариант
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'exams' && activeExam && !examFinished && (
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-white rounded-2xl border border-[#E6E8F0] p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button onClick={() => setActiveExamId(null)} className="text-xs font-bold text-[#5C6470] hover:text-[#1F2328]">
                  ← Выйти
                </button>
                <div className="font-bold text-sm text-[#1F2328]">{activeExam.title}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1.5 bg-[#FFF3EC] text-[#C2410C] px-3 py-1.5 rounded-xl text-xs font-extrabold font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTimer(examTimeLeft)}
                </div>
                <button
                  onClick={() => setShowRefSheet(true)}
                  className="inline-flex items-center gap-1 bg-[#F5F6FA] hover:bg-[#ECEEF5] px-3 py-1.5 rounded-xl text-xs font-bold text-[#1F2328]"
                >
                  <BookMarked className="w-3.5 h-3.5 text-[#4338CA]" /> Справочник
                </button>
                <button
                  onClick={() => setShowScratchpad((s) => !s)}
                  className="inline-flex items-center gap-1 bg-[#F5F6FA] hover:bg-[#ECEEF5] px-3 py-1.5 rounded-xl text-xs font-bold text-[#1F2328]"
                >
                  <PenLine className="w-3.5 h-3.5 text-[#FF732B]" /> Черновик
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {activeExam.questions.map((q, idx) => {
                const answered = Boolean((examAnswers[idx] || '').trim());
                const active = examQIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setExamQIdx(idx)}
                    className={`min-w-[34px] sm:min-w-[40px] px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-lg text-xs font-bold border transition-all ${
                      active
                        ? 'bg-[#1F2328] text-white border-[#1F2328]'
                        : answered
                        ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                        : 'bg-white text-[#5C6470] border-[#E6E8F0] hover:border-slate-300'
                    }`}
                  >
                    {q.num}
                  </button>
                );
              })}
            </div>

            {(() => {
              const q = activeExam.questions[examQIdx];
              return (
                <div className="bg-white rounded-2xl border border-[#E6E8F0] p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${badgeColors[q.block] || badgeColors.practice}`}>
                      Задание {q.num} · {currentSubject.shortName}
                    </span>
                    <span className="text-xs font-semibold text-[#5C6470]">1 балл</span>
                  </div>

                  <p className="text-base font-medium text-[#1F2328] leading-relaxed">{q.text}</p>
                  {q.diagram && <ProblemDiagram type={q.diagram} />}

                  <div className="pt-2">
                    <label className="block text-xs font-bold text-[#5C6470] mb-1.5">Ответ в бланк №1:</label>
                    <input
                      type="text"
                      value={examAnswers[examQIdx] || ''}
                      onChange={(e) => setExamAnswers((prev) => ({ ...prev, [examQIdx]: e.target.value }))}
                      placeholder="Введите ответ"
                      className="w-full sm:max-w-xs bg-[#F8FAFC] border border-[#D4D8E2] focus:border-[#FF732B] focus:bg-white focus:outline-none rounded-xl px-4 py-2.5 text-sm font-bold"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-4 border-t border-[#F1F3F8]">
                    <button
                      disabled={examQIdx === 0}
                      onClick={() => setExamQIdx((i) => Math.max(0, i - 1))}
                      className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-sm font-bold disabled:opacity-40"
                    >
                      ← Назад
                    </button>
                    {examQIdx + 1 < activeExam.questions.length ? (
                      <button
                        onClick={() => setExamQIdx((i) => i + 1)}
                        className="px-5 py-2 rounded-xl bg-[#1F2328] text-white text-sm font-bold"
                      >
                        Следующее →
                      </button>
                    ) : (
                      <button
                        onClick={finishExam}
                        className="px-5 py-2 rounded-xl bg-[#FF732B] hover:bg-[#EA5D17] text-white text-sm font-bold"
                      >
                        Завершить и проверить
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            {showScratchpad && (
              <div className="bg-white rounded-2xl border border-[#E6E8F0] p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5C6470] flex items-center gap-1.5">
                    <Calculator className="w-3.5 h-3.5" /> Черновик для расчётов
                  </span>
                  <button onClick={() => setScratchText('')} className="text-xs font-semibold text-[#5C6470] hover:text-[#DC2626]">
                    Очистить
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={scratchText}
                  onChange={(e) => setScratchText(e.target.value)}
                  placeholder="Записывай здесь промежуточные вычисления или наброски..."
                  className="w-full bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-3 text-sm font-mono focus:outline-none focus:border-[#FF732B]"
                />
              </div>
            )}

            <div className="text-right">
              <button onClick={finishExam} className="text-xs font-bold text-[#FF732B] hover:underline">
                Завершить вариант досрочно и узнать оценку
              </button>
            </div>
          </div>
        )}

        {activeTab === 'exams' && activeExam && examFinished && (
          (() => {
            const { total, geo, geoMax, passedGeo, grade } = computeExamGrade(activeExam, examAnswers);
            const gradeColors =
              grade >= 4
                ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                : grade === 3
                ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                : 'bg-[#FFF5F5] text-[#DC2626] border-[#FECACA]';
            return (
              <div className="max-w-3xl mx-auto space-y-5">
                <div className="bg-white rounded-2xl border border-[#E6E8F0] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <IrbisMascot skin={activeSkin} mood={grade >= 4 ? 'celebrate' : 'think'} size={74} />
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-[#5C6470]">{activeExam.title}</div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-sm font-extrabold px-2.5 py-0.5 rounded-lg border ${gradeColors}`}>
                          Оценка: {grade}
                        </span>
                        <span className="text-lg sm:text-xl font-extrabold text-[#1F2328]">
                          {total} из {activeExam.questions.length} баллов
                        </span>
                      </div>
                      {activeExam.hasGeoRule && (
                        <div className={`text-xs font-bold ${passedGeo ? 'text-[#047857]' : 'text-[#DC2626]'}`}>
                          Геометрия (№15–19): {geo} из {geoMax || 5} {passedGeo ? '· порог ≥ 2 пройден!' : '· нужно минимум 2 балла!'}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() =>
                        openExamShare({
                          subjectName: currentSubject.name,
                          title: activeExam.title,
                          grade,
                          total,
                          max: activeExam.questions.length,
                          geo,
                          hasGeoRule: activeExam.hasGeoRule,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF732B] hover:bg-[#EA5D17] text-white text-sm font-bold transition-colors"
                    >
                      <Share2 className="w-4 h-4" /> Поделиться
                    </button>
                    <button onClick={() => startExam(activeExam.id)} className="px-4 py-2 rounded-xl border border-[#E6E8F0] text-sm font-bold hover:bg-slate-50">
                      Решить заново
                    </button>
                    <button onClick={() => setActiveExamId(null)} className="px-4 py-2 rounded-xl bg-[#1F2328] text-white text-sm font-bold">
                      К вариантам
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-extrabold text-lg text-[#1F2328]">Разбор всех заданий варианта</h3>
                  {activeExam.questions.map((q, idx) => {
                    const userAns = (examAnswers[idx] || '').trim();
                    const ok = isAnswerCorrect(userAns, q.answer);
                    return (
                      <div key={idx} className={`bg-white rounded-2xl border p-4 space-y-2 ${ok ? 'border-[#A7F3D0]' : 'border-[#FECACA]'}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1F2328]">Задание {q.num}</span>
                          {ok ? (
                            <span className="text-xs font-bold text-[#047857] inline-flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Верно
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-[#DC2626] inline-flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> Ошибка
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[#1F2328]">{q.text}</p>
                        <div className="flex flex-wrap gap-4 text-xs font-semibold pt-1">
                          <span>Твой ответ: <b>{userAns || '—'}</b></span>
                          <span className="text-[#047857]">Правильный: <b>{q.answer.replace('.', ',')}</b></span>
                        </div>
                        <div className="bg-[#F8FAFC] rounded-xl p-3 text-xs text-[#5C6470] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <b>Решение:</b> {q.solution}
                          </div>
                          <button
                            onClick={() => openAiExplain(`Задание ${q.num}`, q.text)}
                            className="shrink-0 inline-flex items-center gap-1 text-[#EA580C] hover:underline font-bold"
                          >
                            <Bot className="w-3.5 h-3.5" /> Разобрать с ИИ
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()
        )}

        {/* ================================================================ */}
        {/* TAB 4: ИРБИС (ПРОФИЛЬ, ПРОГРЕСС ПО 4 ПРЕДМЕТАМ И СКИНЫ)          */}
        {/* ================================================================ */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <IrbisMascot skin={activeSkin} mood="happy" size={92} />
                <div>
                  <h1 className="text-2xl font-extrabold text-[#1F2328]">Снежный барс Ирбис</h1>
                  <p className="text-sm text-[#5C6470]">
                    Твой план ОГЭ: Математика, Русский язык, Информатика и Физика
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    <span className="text-xs font-bold bg-[#FFF3EC] text-[#C2410C] px-3 py-1 rounded-full">{xp} XP</span>
                    <span className="text-xs font-bold bg-[#EEF2FF] text-[#4338CA] px-3 py-1 rounded-full">Решено задач: {solvedIds.length}</span>
                    <span className="text-xs font-bold bg-[#ECFDF5] text-[#047857] px-3 py-1 rounded-full">
                      Тем изучено: {readTopics.length}/{totalTopicsAll}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={openProfileShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FF732B] hover:bg-[#EA5D17] text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-colors"
              >
                <Share2 className="w-4 h-4" />
                Поделиться опытом
              </button>
            </section>

            {/* Ударный режим banner in profile */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF3EC] border border-[#FED7AA] flex items-center justify-center">
                  <Flame className="w-6 h-6 fill-[#FF732B] text-[#FF732B]" />
                </div>
                <div>
                  <div className="font-extrabold text-base text-[#1F2328]">
                    Ударный режим: {streak} дн. подряд
                  </div>
                  <div className="text-xs text-[#5C6470]">
                    Цель дня: {Math.min(todayCount, DAILY_GOAL)}/{DAILY_GOAL} задач · {todayDoneStreak ? 'сегодня выполнено (+50 XP)!' : 'реши хотя бы 1 задачу'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowStreakModal(true)}
                className="px-4 py-2 rounded-xl bg-[#FFF3EC] hover:bg-[#FFE5D6] text-[#C2410C] text-xs font-bold transition-colors"
              >
                Открыть календарь серии
              </button>
            </section>

            {/* Progress across all 4 subjects */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SUBJECTS.map((subj) => {
                const Icon = subj.icon;
                const topics = TEXTBOOK_BY_SUBJECT[subj.id] || [];
                const done = topics.filter((t) => readTopics.includes(t.id)).length;
                const pct = Math.round((done / Math.max(1, topics.length)) * 100);
                return (
                  <button
                    key={subj.id}
                    onClick={() => {
                      handleSelectSubject(subj.id);
                      setActiveTab('textbook');
                    }}
                    className="text-left bg-white hover:border-[#FF732B]/60 border border-[#E6E8F0] rounded-2xl p-4 space-y-2.5 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`p-2 rounded-xl ${subj.accentBg} ${subj.accentText}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold text-[#5C6470]">{done}/{topics.length} тем</span>
                    </div>
                    <div className="font-bold text-sm text-[#1F2328]">{subj.name}</div>
                    <div className="w-full h-1.5 bg-[#E6E8F0] rounded-full overflow-hidden">
                      <div className="h-full bg-[#FF732B] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </button>
                );
              })}
            </section>

            {/* Skins wardrobe */}
            <section className="space-y-3">
              <h2 className="text-lg font-extrabold text-[#1F2328] flex items-center gap-2">
                <Target className="w-5 h-5 text-[#FF732B]" />
                Гардероб Ирбиса
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {SKINS.map((skin) => {
                  const owned = ownedSkins.includes(skin.id);
                  const equipped = activeSkin === skin.id;
                  return (
                    <div
                      key={skin.id}
                      className={`bg-white rounded-2xl border p-5 flex flex-col items-center text-center gap-3 transition-all ${
                        equipped ? 'border-[#FF732B] ring-2 ring-[#FF732B]/15' : 'border-[#E6E8F0]'
                      }`}
                    >
                      <IrbisMascot skin={skin.id} mood={equipped ? 'happy' : 'idle'} size={78} />
                      <div>
                        <div className="font-bold text-sm text-[#1F2328]">{skin.name}</div>
                        <div className="text-xs text-[#5C6470] mt-0.5">{skin.desc}</div>
                      </div>
                      <button
                        onClick={() => buyOrEquipSkin(skin)}
                        className={`w-full py-2 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                          equipped
                            ? 'bg-[#ECFDF5] text-[#047857]'
                            : owned
                            ? 'bg-[#F5F6FA] hover:bg-[#ECEEF5] text-[#1F2328]'
                            : 'bg-[#FF732B] hover:bg-[#EA5D17] text-white'
                        }`}
                      >
                        {equipped ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Надет
                          </>
                        ) : owned ? (
                          'Надеть'
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" /> Открыть за {skin.price} XP
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Exam history */}
            {examHistory.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#E6E8F0] p-5 space-y-3">
                <h2 className="text-base font-extrabold text-[#1F2328]">История пробников</h2>
                <div className="space-y-2">
                  {examHistory.map((h) => (
                    <div key={h.id} className="flex items-center justify-between text-sm bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl px-4 py-2.5">
                      <div>
                        <div className="font-bold text-[#1F2328]">
                          {h.subject ? `${h.subject} · ` : ''}
                          {h.title}
                        </div>
                        <div className="text-xs text-[#5C6470]">
                          {h.date} {h.geo !== null && h.geo !== undefined ? `· Геометрия: ${h.geo}/5` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="font-extrabold text-[#FF732B]">Оценка {h.grade}</div>
                          <div className="text-xs text-[#5C6470]">
                            {h.total}/{h.max} б.
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            openExamShare({
                              subjectName: h.subject || 'ОГЭ',
                              title: h.title,
                              grade: h.grade,
                              total: h.total,
                              max: h.max,
                              geo: h.geo ?? 0,
                              hasGeoRule: h.geo !== null && h.geo !== undefined,
                            })
                          }
                          title="Поделиться результатом"
                          className="p-2 rounded-lg bg-white hover:bg-[#FFF3EC] border border-[#E6E8F0] text-[#5C6470] hover:text-[#FF732B] transition-colors"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* API Key Settings at the bottom of Profile */}
            <section className="bg-white rounded-2xl border border-[#E6E8F0] p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#E6E8F0] flex items-center justify-center">
                    <KeyRound className="w-5 h-5 text-[#FF732B]" />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm sm:text-base text-[#1F2328]">
                      ИИ-помощник Ирбис (Gemini API)
                    </div>
                    <div className="text-xs text-[#5C6470]">
                      {aiApiKey.trim() || aiProxyUrl.trim()
                        ? 'Ключ подключён — разбор задач, памятки и генератор работают!'
                        : 'Вставь ключ 1 раз, чтобы Ирбис разбирал задачи и придумывал новые'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowAiSettings((v) => !v)}
                  className="px-4 py-2 rounded-xl bg-[#FF732B] hover:bg-[#EA5D17] text-white text-xs font-bold transition-colors shrink-0"
                >
                  {showAiSettings ? 'Скрыть' : aiApiKey.trim() || aiProxyUrl.trim() ? 'Изменить API-ключ' : 'Вставить API-ключ'}
                </button>
              </div>

              {showAiSettings && (
                <div className="bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl p-4 space-y-3 pt-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#5C6470] mb-1">
                      Твой Gemini API-ключ (сохранится на устройстве):
                    </label>
                    <input
                      type="password"
                      value={aiApiKey}
                      onChange={(e) => saveAiCredentials(e.target.value, aiProxyUrl)}
                      placeholder="Вставь API-ключ из Google AI Studio..."
                      className="w-full bg-white border border-[#D4D8E2] focus:border-[#FF732B] focus:outline-none rounded-xl px-3.5 py-2 text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#5C6470] mb-1">
                      Или URL прокси Cloudflare Worker (необязательно):
                    </label>
                    <input
                      type="text"
                      value={aiProxyUrl}
                      onChange={(e) => saveAiCredentials(aiApiKey, e.target.value)}
                      placeholder="https://irbis.your-name.workers.dev"
                      className="w-full bg-white border border-[#D4D8E2] focus:border-[#FF732B] focus:outline-none rounded-xl px-3.5 py-2 text-xs font-mono"
                    />
                  </div>
                  <button
                    onClick={() => {
                      setShowAiSettings(false);
                      showToast('API-ключ сохранён!');
                    }}
                    className="bg-[#1F2328] text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    Сохранить
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E6E8F0] px-1.5 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileSubjectMenuOpen(false);
              }}
              className={`flex-1 flex flex-col items-center gap-0.5 py-1 rounded-xl text-[11px] font-bold min-w-0 ${
                active ? 'text-[#FF732B]' : 'text-[#5C6470]'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}