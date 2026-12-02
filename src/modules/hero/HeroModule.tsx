import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Smartphone, Laptop, Code2 } from 'lucide-react';
import { useSound } from '@/core/audio/SoundManager';
import { getProfile, getGithubSnapshot } from '@/core/content/contentLoader';

export const HeroModule: React.FC = () => {
  const profile = getProfile();
  const gh = getGithubSnapshot();
  const { playClick, playHover } = useSound();

  const highlights = [
    { label: 'TechScript 2.0 (Rust)', icon: Code2, path: '/techscript' },
    { label: 'DeskMac Pro (Win 11)', icon: Laptop, path: '/projects/deskmac' },
    { label: 'KinotiX & Satvora AI', icon: Smartphone, path: '/apps' },
    { label: `${gh.publicRepoCount} Public Repos`, icon: Github, path: 'https://github.com/Tcode-Motion', external: true },
  ];

  return (
    <section id="hero" className="relative min-h-[86vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-6">
            <p className="font-body text-sm text-[#e4ded3] tracking-normal">
              {profile.name} · {profile.location}
            </p>

            <h1 className="font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[4.85rem] tracking-[-0.03em] text-[#f5f5f7] leading-[1.04]">
              Engineering compilers, desktop systems, and mobile products.
            </h1>

            <p className="font-body text-base sm:text-lg text-[#9ca3af] max-w-2xl leading-relaxed">
              Creator of <strong className="text-[#f5f5f7] font-medium">TechScript</strong> in Rust, <strong className="text-[#f5f5f7] font-medium">DeskMac Pro</strong> for Windows 11, and <strong className="text-[#f5f5f7] font-medium">KinotiX</strong> &amp; <strong className="text-[#f5f5f7] font-medium">Satvora AI</strong> live on Google Play.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/projects"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#455ce9] hover:bg-[#3b50d4] text-white font-body font-semibold text-sm transition-all active:scale-95"
              >
                <span>Explore Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/apps"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 bg-[#121317] text-[#f5f5f7] font-body font-medium text-sm hover:border-white/30 hover:bg-[#191b22] transition-all active:scale-95"
              >
                <Smartphone className="w-4 h-4 text-[#e4ded3]" />
                <span>Applications</span>
              </Link>

              <a
                href="https://github.com/Tcode-Motion"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/10 text-[#9ca3af] font-body text-sm hover:text-white hover:border-white/25 transition-all active:scale-95"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="w-full max-w-[320px] rounded-2xl border border-white/10 bg-[#121317] p-3 space-y-3">
              <div className="aspect-square rounded-xl overflow-hidden bg-[#0a0a0c] border border-white/[0.06]">
                <img
                  src="/avatar.png"
                  alt="Tanmoy Majumder"
                  className="w-full h-full object-cover"
                  width={320}
                  height={320}
                />
              </div>
              <div className="flex items-center justify-between px-1 text-xs">
                <span className="font-body font-medium text-[#f5f5f7]">@{profile.handle}</span>
                <span className="inline-flex items-center gap-1.5 text-[#10b981] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  {gh.publicRepoCount} Repos
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Quick-Access Strip */}
        <div className="mt-14 pt-6 border-t border-white/[0.09] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {highlights.map((b) => {
            const Icon = b.icon;
            const inner = (
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-white/[0.08] bg-[#121317]/80 hover:border-[#455ce9]/60 hover:bg-[#191b22] transition-all group">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 text-[#455ce9] shrink-0" />
                  <span className="font-body text-xs font-medium text-[#f5f5f7] truncate">
                    {b.label}
                  </span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6b7280] group-hover:text-white transition-colors shrink-0" />
              </div>
            );

            if (b.external) {
              return (
                <a
                  key={b.label}
                  href={b.path}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link key={b.label} to={b.path} onClick={() => playClick()}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
