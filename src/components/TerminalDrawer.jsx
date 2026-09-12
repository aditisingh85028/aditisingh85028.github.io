import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  X, 
  Minus, 
  Square, 
  CornerDownLeft, 
  Sparkles,
  HelpCircle,
  Folder,
  Code
} from 'lucide-react';
import { profileData } from '../data/profileData';
import { projectsData } from '../data/projectsData';
import { skillsData } from '../data/skillsData';
import { experienceData } from '../data/experienceData';

const INITIAL_HISTORY = [
  {
    type: 'system',
    text: `Aditi Singh Developer Environment v2.4.0 (x86_64-pc-react-vite)\nType "help" for a list of available commands or "projects" to view case studies.`
  }
];

export default function TerminalDrawer({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle terminal on Ctrl+` or ⌘+K
      if ((e.ctrlKey && e.key === '`') || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (isOpen && e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    const parts = trimmed.split(' ');
    const mainCmd = parts[0];

    let output = '';

    switch (mainCmd) {
      case 'help':
        output = `Available Commands:
  about        - View developer bio & background
  projects     - List production MERN platforms & metrics
  skills       - View categorized technical capabilities
  experience   - View internship at Ardent Computech & B.Tech ECE
  contact      - Display email, phone, and professional links
  resume       - Launch resume PDF in new tab
  clear        - Clear terminal history
  cat <file>   - Read a virtual file (e.g. cat about.txt, cat contact.txt)
  sudo <cmd>   - Administrative authorization check
  exit / close - Close the developer terminal`;
        break;

      case 'about':
        output = `${profileData.name} — ${profileData.title}
Education: ${profileData.college} (${profileData.subTitle})
Location: ${profileData.location}
Headline: ${profileData.headline}
Status: ${profileData.availability}`;
        break;

      case 'projects':
        output = projectsData.map((p, i) => `[0${i+1}] ${p.title} (${p.category})
     Metrics: ${p.metrics.map(m => `${m.label}: ${m.value}`).join(' | ')}
     Stack: ${p.techStack.join(', ')}
     Repo: ${p.githubUrl}`).join('\n\n');
        break;

      case 'skills':
        output = `Technical Skills Matrix:
• Languages: JavaScript (ES6+), Java, C, HTML5, CSS3
• Frontend: React.js, Tailwind CSS, Responsive Web Design, Vite, State Management
• Backend & APIs: Node.js, Express.js, RESTful API Design, MVC Pattern, Rate Limiting, Compression
• Database: MongoDB, Mongoose (compound indexing, aggregation pipelines, schema modeling)
• Security & Tools: JWT Authentication, RBAC, bcryptjs, Helmet, Git, GitHub, Postman, VS Code
• Currently Exploring: PostgreSQL, Agentic AI, AI Automation`;
        break;

      case 'experience':
        output = `Experience & Education:
1. Full Stack Developer Intern — Ardent Computech Pvt Ltd (May 2026 – June 2026)
   - Architected production MERN modules, RESTful APIs, Mongoose compound schemas.
   - Reduced query latencies by >35% and integrated JWT authentication.

2. B.Tech in Electronics & Communication Engineering — MCKV Institute of Engineering (2023–2027)
   - Coursework: DSA, DBMS, Computer Networks, OOP, Microprocessors.

3. Contests & Hackathons:
   - Data Quest 2k25
   - PRAGATI-2026 Innovative Idea & Model Contest
   - Technotica 2025–26`;
        break;

      case 'contact':
        output = `Contact Information:
• Email:    ${profileData.email}
• Phone:    ${profileData.phone}
• Location: ${profileData.location}
• GitHub:   ${profileData.socials.github}
• LinkedIn: ${profileData.socials.linkedin}`;
        break;

      case 'resume':
        window.open(profileData.resumeUrl, '_blank');
        output = `Opening ${profileData.resumeUrl} in a new browser tab...`;
        break;

      case 'cat':
        const file = parts[1];
        if (file === 'about.txt') {
          output = profileData.about;
        } else if (file === 'contact.txt') {
          output = `Email: ${profileData.email} | Phone: ${profileData.phone} | Location: ${profileData.location}`;
        } else if (file === 'stack.txt') {
          output = 'MERN: MongoDB + Express.js + React.js + Node.js (with Tailwind CSS & Vite)';
        } else {
          output = `cat: ${file || 'unspecified'}: No such file. Try: cat about.txt, cat contact.txt`;
        }
        break;

      case 'sudo':
        output = `aditi is not in the sudoers file. This incident will be reported.`;
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'exit':
      case 'close':
      case 'quit':
        onClose();
        return;

      case '':
        output = '';
        break;

      default:
        output = `command not found: "${trimmed}". Type "help" for a list of commands.`;
        break;
    }

    setHistory(prev => [
      ...prev,
      { type: 'input', text: cmd },
      ...(output ? [{ type: 'output', text: output }] : [])
    ]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() && input !== '') return;
    handleCommand(input);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Terminal Window */}
      <div className="relative w-full max-w-4xl max-h-[85vh] rounded-2xl glass-panel bg-[#090d16]/98 border border-slate-700/80 shadow-2xl flex flex-col z-10 overflow-hidden font-mono text-xs">
        
        {/* Title Bar */}
        <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-rose-500/90 hover:opacity-80 transition-opacity"
              title="Close"
            />
            <button 
              onClick={() => setHistory([])}
              className="w-3 h-3 rounded-full bg-amber-500/90 hover:opacity-80 transition-opacity"
              title="Clear"
            />
            <button 
              className="w-3 h-3 rounded-full bg-emerald-500/90 hover:opacity-80 transition-opacity"
              title="Expand"
            />
            <span className="ml-3 text-slate-400 text-[11px] flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              aditi@portfolio: ~ (bash)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-slate-500 hidden sm:inline">
              Press <kbd className="px-1 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-400">Esc</kbd> to exit
            </span>
            <button
              onClick={onClose}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Console Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-3 bg-[#060911]/90 text-slate-200 min-h-[350px] max-h-[60vh]">
          {history.map((item, idx) => (
            <div key={idx} className="leading-relaxed">
              {item.type === 'system' && (
                <div className="text-slate-400 whitespace-pre-line border-l-2 border-cyan-500/60 pl-3 py-1">
                  {item.text}
                </div>
              )}
              {item.type === 'input' && (
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="text-indigo-400 font-bold">aditi@dev:~$</span>
                  <span>{item.text}</span>
                </div>
              )}
              {item.type === 'output' && (
                <div className="text-slate-300 whitespace-pre-wrap pl-4 py-1 text-[11px] sm:text-xs">
                  {item.text}
                </div>
              )}
            </div>
          ))}
          <div ref={scrollRef} />
        </div>

        {/* Input Line */}
        <form 
          onSubmit={onSubmit}
          className="px-4 py-3 bg-slate-900/95 border-t border-slate-800 flex items-center gap-2"
        >
          <span className="text-indigo-400 font-bold flex-shrink-0">aditi@dev:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' or any command..."
            className="flex-1 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none text-xs font-mono"
            autoFocus
          />
          <button
            type="submit"
            className="p-1.5 rounded-md bg-slate-800 text-cyan-400 hover:bg-slate-700 transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Quick helper pills */}
        <div className="px-4 py-2 bg-slate-950/90 border-t border-slate-800/80 flex items-center overflow-x-auto gap-2 text-[10px] text-slate-400">
          <span className="text-slate-500">Quick run:</span>
          {['help', 'projects', 'skills', 'experience', 'contact', 'resume', 'clear'].map(q => (
            <button
              key={q}
              type="button"
              onClick={() => handleCommand(q)}
              className="px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 hover:text-cyan-300 transition-colors font-mono"
            >
              {q}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
