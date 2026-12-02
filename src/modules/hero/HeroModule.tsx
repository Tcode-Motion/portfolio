import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Smartphone, Laptop, Code2 } from 'lucide-react';
import { useSound } from '@/core/audio/SoundManager';
import { getProfile, getGithubSnapshot } from '@/core/content/contentLoader';

export const HeroModule: React.FC = () => {
  const profile = getProfile();
  const gh = getGithubSnapshot();
  const { playClick, playHover } = useSound();

  const badges = [
    { label: 'TechScript 2.0 (Rust)', icon: Code2, path: '/techscript' },
    { label: 'DeskMac Pro (Win 11)', icon: Laptop, path: '/projects/deskmac' },
    { label: 'KinotiX on Google Play', icon: Smartphone, path: '/apps/kinotix' },
    { label: `${gh.publicRepoCount}+ Public Repositories`, icon: Github, path: 'https://github.com/Tcode-Motion', external: true },
  ];

  return (
    <section id="hero" className="relative min-h-[88vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 w-full relative z-10">
        
        {/* Editorial Sub-header Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-8 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="font-code text-[11px] text-slate-300 font-medium tracking-wider uppercase">
            Software Engineer &amp; Systems Creator
          </span>
        </div>

        {/* Identity & Headline */}
        <div className="max-w-4xl space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-sm font-code text-slate-400">
              <span className="text-slate-100 font-semibold">{profile.name}</span>
              <span className="text-slate-600">/</span>
              <span className="text-sky-400">@{profile.handle}</span>
              <span className="text-slate-600">·</span>
              <span>{profile.location}</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] tracking-[-0.035em] text-white leading-[1.04]">
              Coder, AI App Builder <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-300 to-sky-300">
                &amp; Systems Creator.
              </span>
            </h1>
          </div>

          <p className="font-body text-base sm:text-xl text-slate-400 max-w-2xl leading-relaxed">
            I engineer programming languages, native desktop environments, and Android applications from first principles. Creator of <strong className="text-slate-100 font-semibold">TechScript</strong> in Rust, <strong className="text-slate-100 font-semibold">DeskMac Pro</strong> for Windows 11, and <strong className="text-slate-100 font-semibold">KinotiX</strong> on Google Play.
          </p>

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-4">
            <Link
              to="/projects"
              onClick={() => playClick()}
              onMouseEnter={() => playHover()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 text-[#08090d] font-display font-bold text-sm hover:bg-white transition-all active:scale-95 shadow-sm"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              to="/apps"
              onClick={() => playClick()}
              onMouseEnter={() => playHover()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/12 bg-white/[0.04] text-slate-100 font-display font-semibold text-sm hover:border-white/25 hover:bg-white/[0.08] transition-all backdrop-blur-md active:scale-95"
            >
              <Smartphone className="w-4 h-4 text-sky-400" />
              <span>Apps &amp; Releases</span>
            </Link>

            <a
              href="https://github.com/Tcode-Motion"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              onMouseEnter={() => playHover()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/10 bg-transparent text-slate-400 font-code text-xs hover:text-white hover:border-white/25 hover:bg-white/[0.03] transition-all active:scale-95"
            >
              <Github className="w-4 h-4 text-slate-200" />
              <span>GitHub (@Tcode-Motion)</span>
            </a>
          </div>

          {/* Authentic Activity Badges */}
          <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {badges.map((b) => {
              const Icon = b.icon;
              const content = (
                <div className="flex items-center gap-3 p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.025] backdrop-blur-md hover:border-white/20 hover:bg-white/[0.05] transition-all group">
                  <div className="p-2 rounded-lg bg-white/[0.05] text-sky-400 group-hover:text-emerald-400 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-code text-xs text-slate-300 group-hover:text-white transition-colors truncate">
                    {b.label}
                  </span>
                </div>
              );

              if (b.external) {
                return (
                  <a
                    key={b.label}
                    href={b.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c4ff36] rounded-xl"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <Link
                  key={b.label}
                  to={b.path}
                  onClick={() => playClick()}
                  className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#c4ff36] rounded-xl"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
