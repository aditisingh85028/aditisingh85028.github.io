import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  BookOpen,
  Award
} from 'lucide-react';
import { experienceData } from '../data/experienceData';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-emerald-950/50 border border-emerald-800/60 text-emerald-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Track Record & Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Experience & Academic Background
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on software engineering industry internship, technical undergraduate education, and competitive coding symposiums.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Work Experience & Education (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* INTERNSHIP CARD */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                <span>Industry Experience</span>
              </h3>

              {experienceData.internship.map((exp, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl glass-panel border border-slate-800/90 hover:border-indigo-500/40 transition-all shadow-xl bg-dark-900/80 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                      <div className="text-sm font-semibold text-indigo-400 mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1 text-cyan-300">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1 text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-2.5 py-0.5 text-[11px] font-mono rounded bg-slate-800/80 border border-slate-700/80 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* EDUCATION CARD */}
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <span>Undergraduate Education</span>
              </h3>

              {experienceData.education.map((edu, idx) => (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl glass-panel border border-slate-800/90 hover:border-cyan-500/40 transition-all shadow-xl bg-dark-900/80 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white">{edu.degree}</h4>
                      <div className="text-sm font-semibold text-cyan-400 mt-0.5">
                        {edu.institution}
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400">
                      <span className="flex items-center gap-1 text-emerald-300 font-semibold">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1 text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {edu.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                      Relevant Engineering Coursework
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span 
                          key={course}
                          className="px-2.5 py-1 text-xs rounded-lg bg-slate-950/70 border border-slate-800 text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Key Activities & Competitions (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span>Contests & Hackathons</span>
            </h3>

            <div className="space-y-4">
              {experienceData.activities.map((activity, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl glass-panel-interactive space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-slate-100 text-sm sm:text-base leading-snug">
                        {activity.title}
                      </h4>
                      <div className="text-xs font-medium text-amber-400 mt-0.5">
                        {activity.type}
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-amber-950/70 border border-amber-800 text-amber-300 whitespace-nowrap shrink-0 inline-block self-start">
                      {activity.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activity.description}
                  </p>

                  <div className="pt-2 flex items-center gap-1 text-[11px] font-mono text-slate-500">
                    <Award className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Technical Contributor</span>
                  </div>
                </div>
              ))}

              {/* Developer philosophy quote card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/50 via-slate-900/80 to-cyan-950/40 border border-indigo-500/20 text-xs text-slate-300 space-y-2">
                <div className="font-mono text-indigo-300 font-semibold uppercase tracking-wider text-[11px]">
                  Engineering Philosophy
                </div>
                <p className="italic text-slate-300 leading-relaxed">
                  "Clean abstractions, zero compromise on database query efficiency, and creating snappy digital experiences that feel effortless to the end user."
                </p>
                <div className="font-mono text-[11px] text-cyan-400">
                  — Aditi Singh
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
