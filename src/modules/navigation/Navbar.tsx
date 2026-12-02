import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSound } from '@/core/audio/SoundManager';
import { MobileMenu } from './MobileMenu';
import { Menu, X, Home, Code2, Smartphone, Terminal, Layers, GitBranch, User, Send } from 'lucide-react';
import { getProfile } from '@/core/content/contentLoader';

const NAV_LINKS = [
  { label: 'Work', path: '/projects' },
  { label: 'Apps', path: '/apps' },
  { label: 'Lab', path: '/techscript' },
  { label: 'About', path: '/about' },
];

const DRAWER_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Work', path: '/projects', icon: Code2 },
  { label: 'Apps', path: '/apps', icon: Smartphone },
  { label: 'TechScript Lab', path: '/techscript', icon: Terminal },
  { label: 'Workflow', path: '/workflow', icon: Layers },
  { label: 'Journey', path: '/journey', icon: GitBranch },
  { label: 'About', path: '/about', icon: User },
  { label: 'Contact', path: '/connect', icon: Send },
];

export const Navbar: React.FC<{ onOpenCli?: () => void }> = ({ onOpenCli }) => {
  const { playClick, playHover } = useSound();
  const location = useLocation();
  const profile = getProfile();
  const [menuOpen, setMenuOpen] = useState(false);

  const isCurrent = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <>
      {/* Minimal Architectural Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#0b0b0d]/90 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 h-16 flex items-center justify-between">
          {/* Left: Pure typographic identity */}
          <Link
            to="/"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="flex items-center gap-3 group"
          >
            <span className="font-body font-semibold text-sm text-[#f4f3ef] tracking-normal">
              {profile.name}
            </span>
            <span className="hidden sm:inline text-xs text-[#6b7280] group-hover:text-[#9ca3af] transition-colors">
              @{profile.handle}
            </span>
          </Link>

          {/* Right: Clean text navigation (zero icon clutter) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isCurrent(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => playClick()}
                  onMouseEnter={() => playHover()}
                  className={`text-sm font-body transition-colors ${
                    active
                      ? 'text-[#f4f3ef] font-medium underline underline-offset-8 decoration-[#455ce9] decoration-2'
                      : 'text-[#9ca3af] hover:text-[#f4f3ef]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {onOpenCli && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  onOpenCli();
                }}
                className="text-xs font-code text-[#6b7280] hover:text-[#f4f3ef] px-2.5 py-1 rounded border border-white/10 transition-colors"
                title="Command Palette (Ctrl+K or `)"
              >
                ⌘K
              </button>
            )}

            <Link
              to="/connect"
              onClick={() => playClick()}
              onMouseEnter={() => playHover()}
              className="text-sm font-body font-medium px-4 py-1.5 rounded-full bg-[#455ce9] hover:bg-[#3b50d4] text-white transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => {
              playClick();
              setMenuOpen((prev) => !prev);
            }}
            className="md:hidden p-2 text-[#f4f3ef]"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={DRAWER_ITEMS}
      />
    </>
  );
};
