import React, { useState } from 'react';
import { 
  ArrowRight, 
  Download, 
  MapPin, 
  Sparkles, 
  Terminal, 
  CheckCircle2, 
  Copy, 
  Check, 
  ExternalLink,
  Code,
  Shield,
  Zap,
  Layers,
  Database
} from 'lucide-react';
import { profileData } from '../data/profileData';
import { copyToClipboard } from '../utils/helpers';

const codeSnippets = [
  {
    title: "ott-player.js (5s Playback Sync)",
    lang: "javascript",
    code: `// Auto-sync playback state every 5s with debounced MongoDB upsert
const syncPlaybackState = useCallback(
  debounce(async (currentTime, duration) => {
    if (!contentId || currentTime < 2) return;
    await api.post('/api/continue-watching', {
      contentId,
      playbackPosition: Math.floor(currentTime),
      duration: Math.floor(duration),
      completedPercentage: ((currentTime / duration) * 100).toFixed(1)
    });
  }, 5000),
  [contentId]
);`
  },
  {
    title: "nexus-order.js (Atomic Stock)",
    lang: "javascript",
    code: `// Atomic stock reservation preventing e-commerce race conditions
const session = await mongoose.startSession();
session.startTransaction();
try {
  for (const item of cartItems) {
    const product = await Product.findOneAndUpdate(
      { _id: item.productId, stock: { $gte: item.quantity } },
      { $inc: { stock: -item.quantity } },
      { session, new: true }
    );
    if (!product) throw new Error(\`Insufficient stock for SKU: \${item.sku}\`);
  }
  await Order.create([orderPayload], { session });
  await session.commitTransaction();
} catch (err) {
  await session.abortTransaction();
  throw err;
}`
  },
  {
    title: "razorpay-verify.js (HMAC-SHA256)",
    lang: "javascript",
    code: `// Server-side cryptographic signature verification
export const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  const generatedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(\`\${orderId}|\${paymentId}\`)
    .digest('hex');
    
  return crypto.timingSafeEqual(
    Buffer.from(generatedSignature),
    Buffer.from(signature)
  );
};`
  }
];

export default function Hero({ onOpenTerminal }) {
  const [activeSnippetIndex, setActiveSnippetIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(codeSnippets[activeSnippetIndex].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 md:pb-24 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="glow-spotlight w-[480px] h-[480px] -top-20 -left-20 bg-indigo-600/15"></div>
      <div className="glow-spotlight w-[500px] h-[500px] top-40 -right-20 bg-cyan-600/15"></div>
      <div className="glow-spotlight w-[400px] h-[400px] bottom-0 left-1/3 bg-purple-600/10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs font-medium text-slate-200 mb-6 backdrop-blur-md shadow-lg shadow-emerald-500/10 hover:border-emerald-500/50 transition-colors">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 absolute"></span>
          <span className="pl-1 text-emerald-300 font-semibold">{profileData.availability}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 tracking-wider uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>{profileData.location}</span>
                <span className="text-slate-600">•</span>
                <span>{profileData.college}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-300">
                  {profileData.name}
                </span>
              </h1>

              <p className="text-xl sm:text-2xl font-semibold text-slate-300">
                Full Stack Developer (MERN)
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-2xl">
              {profileData.headline}
            </p>

            {/* Micro Feature Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                Production MERN Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                Compound Indexed Schemas
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                HMAC & JWT Authentication
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-800/70 border border-slate-700/80 text-slate-300">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Zero-CLS Micro-Optimized UI
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5"
              >
                <span>Explore Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900/90 border border-slate-700/80 hover:border-slate-500 hover:bg-slate-800/90 transition-all hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Resume (PDF)</span>
              </a>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-800/50 hover:bg-cyan-900/40 hover:border-cyan-500/60 transition-all"
              >
                <Terminal className="w-4 h-4" />
                <span>CLI Terminal</span>
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Code Preview Terminal */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden glass-panel border border-slate-700/70 shadow-2xl shadow-black/60 bg-dark-900/90">
              
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Code className="w-3.5 h-3.5 text-indigo-400" />
                    production-core.js
                  </span>
                </div>

                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 border border-slate-700/60 transition-colors"
                  title="Copy code snippet"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Snippet Tabs */}
              <div className="flex overflow-x-auto bg-slate-950/60 border-b border-slate-800/80 px-2 pt-2 gap-1 text-xs font-mono">
                {codeSnippets.map((snippet, idx) => (
                  <button
                    key={snippet.title}
                    onClick={() => setActiveSnippetIndex(idx)}
                    className={`px-3 py-1.5 rounded-t-md transition-colors whitespace-nowrap text-[11px] ${
                      activeSnippetIndex === idx
                        ? 'bg-slate-800/90 text-cyan-300 border-t-2 border-cyan-400 font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                    }`}
                  >
                    {snippet.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Code block */}
              <div className="p-4 overflow-x-auto font-mono text-xs text-slate-300 leading-relaxed max-h-[340px]">
                <pre className="text-slate-300 selection:bg-indigo-600/30">
                  <code>{codeSnippets[activeSnippetIndex].code}</code>
                </pre>
              </div>

              {/* Card Footer Badge */}
              <div className="px-4 py-2.5 bg-slate-900/70 border-t border-slate-800/70 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Production Tested & Verified
                </span>
                <span className="text-indigo-400">MERN Architecture</span>
              </div>

            </div>
          </div>

        </div>

        {/* Live Metrics Ribbon */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-5 gap-4">
          {profileData.stats.map((stat, i) => (
            <div 
              key={stat.label} 
              className="p-4 rounded-xl glass-panel border border-slate-800/80 hover:border-indigo-500/30 transition-all hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-slate-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
