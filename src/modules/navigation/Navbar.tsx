import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSound } from '@/core/audio/SoundManager';
import { MobileMenu } from './MobileMenu';
import {
  Home,
  Code2,
  Smartphone,
  Terminal,
  Layers,
  GitBranch,
  User,
  Send,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { getProfile } from '@/core/content/contentLoader';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Projects', path: '/projects', icon: Code2 },
  { label: 'Apps', path: '/apps', icon: Smartphone },
  { label: 'TechScript', path: '/techscript', icon: Terminal },
  { label: 'Workflow', path: '/workflow', icon: Layers },
  { label: 'Journey', path: '/journey', icon: GitBranch },
  { label: 'About', path: '/about', icon: User },
];

const DRAWER_ITEMS = [
  ...NAV_ITEMS,
  { label: 'Connect & Contact', path: '/connect', icon: Send },
];

export const Navbar: React.FC<{ onOpenCli?: () => void }> = ({ onOpenCli }) => {
  const { playClick, playHover } = useSound();
  const location = useLocation();
  const profile = getProfile();
  const [menuOpen, setMenuOpen] = useState(false);

  const isCurrent = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const isNotHome = location.pathname !== '/';

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          1. DESKTOP FLOATING LIQUID GLASS DOCK (md:flex)
          macOS / iOS Liquid Glass Specular Bevel Dock
      ───────────────────────────────────────────────────────────── */}
      <header
        className="fixed top-3 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-1 lg:gap-1.5 px-3 py-1.5 rounded-full max-w-[95vw] shadow-2xl transition-all select-none"
        style={{
          background: 'rgba(18, 19, 23, 0.85)',
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 16px 40px -12px rgba(0, 0, 0, 0.7)',
        }}
      >
        {/* Brand Anchor Capsule */}
        <Link
          to="/"
          onClick={() => playClick()}
          onMouseEnter={() => playHover()}
          className="flex items-center gap-2.5 pl-1 pr-2.5 py-1 rounded-full hover:bg-white/[0.06] transition-all group shrink-0"
        >
          <div className="relative w-7 h-7 rounded-full overflow-hidden border border-white/20 group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/avatar.png"
              alt="Tanmoy Majumder"
              className="w-full h-full object-cover"
              width={28}
              height={28}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-body font-semibold text-[13px] text-[#f5f5f7] group-hover:text-white transition-colors leading-none">
              {profile.name}
            </span>
            <span className="font-code text-[9px] text-[#9ca3af] tracking-wider leading-none mt-0.5">
              @{profile.handle}
            </span>
          </div>
        </Link>

        {/* Specular Glass Divider */}
        <div className="h-4 w-[1px] bg-white/15 mx-0.5 shrink-0" />

        {/* Liquid Dock Nav Items */}
        <nav className="flex items-center gap-0.5 lg:gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isCurrent(item.path);
            const Icon = item.icon;
            const isHomeItem = item.path === '/';

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 lg:px-3 rounded-full text-xs lg:text-[13px] font-display font-medium tracking-tight transition-all duration-200 active:scale-95 shrink-0 ${
                  active
                    ? 'bg-slate-100 text-[#08090d] shadow-sm font-semibold'
                    : isHomeItem && isNotHome
                    ? 'text-white bg-white/10 hover:bg-white/15 border border-white/15'
                    : 'text-white/75 hover:text-white hover:bg-white/[0.08]'
                }`}
                title={item.label}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#08090d]' : isHomeItem && isNotHome ? 'text-sky-400' : 'text-current'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Specular Glass Divider */}
        <div className="h-4 w-[1px] bg-white/15 mx-0.5 shrink-0" />

        {/* CLI Terminal Launcher */}
        {onOpenCli && (
          <button
            type="button"
            onClick={() => {
              playClick();
              onOpenCli();
            }}
            className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/[0.08] transition-all active:scale-95 shrink-0"
            title="Open Developer Terminal (Ctrl+K or `)"
            aria-label="Developer Terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-[#9ca3af]" />
          </button>
        )}

        {/* Contact CTA Action Pill */}
        <Link
          to="/connect"
          onClick={() => playClick()}
          onMouseEnter={() => playHover()}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#455ce9] hover:bg-[#3b50d4] text-white font-body text-xs font-semibold active:scale-95 transition-all shrink-0 ml-0.5"
        >
          <span>Contact</span>
          <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.2]" />
        </Link>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. MOBILE TOP APP BAR (md:hidden)
          Clean native header with prominent Home button when not home
      ───────────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-40 px-4 py-2.5 flex md:hidden items-center justify-between border-b border-white/10"
        style={{
          background: 'rgba(10, 10, 12, 0.92)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
        }}
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={() => playClick()}
          className="flex items-center gap-2.5 active:scale-95 transition-transform"
        >
          <div className="w-7 h-7 rounded-full overflow-hidden border border-white/20 shrink-0">
            <img
              src="/avatar.png"
              alt="Tanmoy Majumder"
              className="w-full h-full object-cover"
              width={28}
              height={28}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-body font-semibold text-xs text-white leading-none">
              {profile.name}
            </span>
            <span className="font-code text-[9px] text-[#9ca3af] leading-none mt-0.5">
              @{profile.handle}
            </span>
          </div>
        </Link>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Prominent Back-to-Home button whenever NOT on Home page */}
          {isNotHome && (
            <Link
              to="/"
              onClick={() => playClick()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#455ce9] text-white font-body font-semibold text-xs active:scale-95 transition-transform"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
          )}

          {onOpenCli && (
            <button
              type="button"
              onClick={() => {
                playClick();
                onOpenCli();
              }}
              className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-white/70 hover:text-[#c4ff36]"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4 text-[#c4ff36]" />
            </button>
          )}
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          3. MOBILE BOTTOM APP DOCK (md:hidden)
          Proper Native Android / iOS Bottom Navigation Tab Bar with Liquid Glass
      ───────────────────────────────────────────────────────────── */}
      <nav
        className="fixed bottom-3 left-3 right-3 z-50 flex md:hidden items-center justify-around p-1.5 rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(10, 15, 29, 0.88) 30%, rgba(6, 9, 18, 0.95) 100%)',
          backdropFilter: 'blur(30px) saturate(200%)',
          WebkitBackdropFilter: 'blur(30px) saturate(200%)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: 'inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.3), 0 16px 40px rgba(0, 0, 0, 0.85)',
          paddingBottom: 'calc(0.375rem + env(safe-area-inset-bottom, 0px))',
        }}
        aria-label="Mobile Navigation"
      >
        {/* Tab 1: Home */}
        <Link
          to="/"
          onClick={() => {
            playClick();
            setMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all ${
            location.pathname === '/'
              ? 'text-[#c4ff36] bg-[#c4ff36]/15 font-bold shadow-[0_0_12px_rgba(196,255,54,0.2)]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-code leading-none">Home</span>
        </Link>

        {/* Tab 2: Projects */}
        <Link
          to="/projects"
          onClick={() => {
            playClick();
            setMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all ${
            isCurrent('/projects')
              ? 'text-[#c4ff36] bg-[#c4ff36]/15 font-bold shadow-[0_0_12px_rgba(196,255,54,0.2)]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Code2 className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-code leading-none">Projects</span>
        </Link>

        {/* Tab 3: Apps */}
        <Link
          to="/apps"
          onClick={() => {
            playClick();
            setMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all ${
            isCurrent('/apps')
              ? 'text-[#c4ff36] bg-[#c4ff36]/15 font-bold shadow-[0_0_12px_rgba(196,255,54,0.2)]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Smartphone className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-code leading-none">Apps</span>
        </Link>

        {/* Tab 4: TechScript */}
        <Link
          to="/techscript"
          onClick={() => {
            playClick();
            setMenuOpen(false);
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all ${
            isCurrent('/techscript')
              ? 'text-[#c4ff36] bg-[#c4ff36]/15 font-bold shadow-[0_0_12px_rgba(196,255,54,0.2)]'
              : 'text-white/60 hover:text-white'
          }`}
        >
          <Terminal className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-code leading-none">TechScript</span>
        </Link>

        {/* Tab 5: More / Menu */}
        <button
          type="button"
          onClick={() => {
            playClick();
            setMenuOpen((prev) => !prev);
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all ${
            menuOpen
              ? 'text-[#c4ff36] bg-[#c4ff36]/15 font-bold shadow-[0_0_12px_rgba(196,255,54,0.2)]'
              : 'text-white/60 hover:text-white'
          }`}
          aria-label={menuOpen ? 'Close Navigation Menu' : 'Open Full Menu'}
        >
          {menuOpen ? <X className="w-5 h-5 mb-0.5" /> : <Menu className="w-5 h-5 mb-0.5" />}
          <span className="text-[10px] font-code leading-none">{menuOpen ? 'Close' : 'More'}</span>
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={DRAWER_ITEMS}
      />
    </>
  );
};
