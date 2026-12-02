import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { useSound } from '@/core/audio/SoundManager';
import { getProfile, getGithubSnapshot } from '@/core/content/contentLoader';

const SAMPLE_PROGRAMS = [
  {
    label: 'hello.txs',
    code: 'let author = "Tanmoy"\nlet lang = "TechScript 2.0"\nsay "Building " + lang + " in Rust by " + author',
    output: 'Building TechScript 2.0 in Rust by Tanmoy',
  },
  {
    label: 'stack.txs',
    code: 'let systems = ["TechScript", "DeskMac Pro", "KinotiX", "Satvora AI"]\nsay "Active systems: " + systems.count() + " shipped"',
    output: 'Active systems: 4 shipped',
  },
];

export const HeroModule: React.FC = () => {
  const profile = getProfile();
  const gh = getGithubSnapshot();
  const { playClick, playHover } = useSound();
  const [sampleIdx, setSampleIdx] = useState(0);
  const [hasRun, setHasRun] = useState(true);

  const current = SAMPLE_PROGRAMS[sampleIdx];

  return (
    <section id="hero" className="relative pt-32 pb-20 border-b border-white/[0.08]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7 pt-2">
            <p className="font-body text-sm text-[#e4ded3]">
              {profile.name} — {profile.location}
            </p>

            <h1 className="font-bold text-4xl sm:text-6xl lg:text-[4.75rem] tracking-[-0.035em] text-[#f4f3ef] leading-[1.03]">
              Engineering compilers, desktop systems, and mobile products.
            </h1>

            <p className="font-body text-base sm:text-lg text-[#9ca3af] max-w-xl leading-relaxed">
              Creator of <strong className="text-[#f4f3ef] font-medium">TechScript</strong> in Rust,{' '}
              <strong className="text-[#f4f3ef] font-medium">DeskMac Pro</strong> for Windows 11, and{' '}
              <strong className="text-[#f4f3ef] font-medium">KinotiX</strong> &amp;{' '}
              <strong className="text-[#f4f3ef] font-medium">Satvora AI</strong> live on Google Play.
            </p>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/projects"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#455ce9] hover:bg-[#3b50d4] text-white font-body font-medium text-sm transition-colors"
              >
                <span>Explore Works ({gh.publicRepoCount} repos)</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/apps"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 hover:border-white/35 text-[#f4f3ef] font-body font-medium text-sm transition-colors"
              >
                <span>Android &amp; Desktop Apps</span>
              </Link>

              <a
                href="https://github.com/Tcode-Motion"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-body text-[#9ca3af] hover:text-[#f4f3ef] underline underline-offset-4 decoration-white/20 transition-colors px-2"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right Signature Column: Portrait + Interactive TechScript 2.0 Runner */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Portrait */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.08] bg-[#121317]">
                <img
                  src="/avatar.png"
                  alt="Tanmoy Majumder"
                  className="w-20 h-20 rounded-lg object-cover border border-white/10 shrink-0"
                  width={80}
                  height={80}
                />
                <div className="min-w-0 space-y-1">
                  <div className="font-body font-semibold text-sm text-[#f4f3ef]">{profile.name}</div>
                  <div className="font-code text-xs text-[#9ca3af]">@{profile.handle}</div>
                  <div className="flex items-center gap-2 text-xs text-[#10b981] font-medium pt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                    <span>{gh.publicRepoCount} public repos · {gh.totalStars}+ stars</span>
                  </div>
                </div>
              </div>

              {/* Interactive TechScript Mini Runner */}
              <div className="rounded-xl border border-white/[0.08] bg-[#121317] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    {SAMPLE_PROGRAMS.map((prog, i) => (
                      <button
                        key={prog.label}
                        type="button"
                        onClick={() => {
                          playClick();
                          setSampleIdx(i);
                          setHasRun(true);
                        }}
                        className={`font-code text-[11px] px-2.5 py-0.5 rounded transition-colors ${
                          sampleIdx === i
                            ? 'bg-white/10 text-[#f4f3ef]'
                            : 'text-[#6b7280] hover:text-[#9ca3af]'
                        }`}
                      >
                        {prog.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setHasRun(true);
                    }}
                    className="inline-flex items-center gap-1 font-code text-[11px] text-[#455ce9] hover:text-[#60a5fa] font-medium"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run tsc</span>
                  </button>
                </div>

                <pre className="p-4 font-code text-xs text-[#e4ded3] leading-relaxed overflow-x-auto">
                  {current.code}
                </pre>

                {hasRun && (
                  <div className="px-4 py-2.5 border-t border-white/[0.08] bg-[#0b0b0d] font-code text-xs text-[#10b981]">
                    &gt; {current.output}
                  </div>
                )}

                <div className="px-4 py-2 border-t border-white/[0.06] flex justify-between items-center text-[11px] font-body text-[#6b7280]">
                  <span>TechScript 2.0 (Rust VM)</span>
                  <Link to="/techscript" className="text-[#9ca3af] hover:text-[#f4f3ef] transition-colors">
                    Open Full Playground →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
