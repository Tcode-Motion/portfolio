import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SeoHead } from '@/core/seo/SeoHead';
import { getAllProjects, getSecondaryProjects, getGithubSnapshot } from '@/core/content/contentLoader';
import { Github, ArrowUpRight, Search, ExternalLink, Home } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const showcaseProjects = getAllProjects();
  const secondaryProjects = getSecondaryProjects();
  const gh = getGithubSnapshot();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'compiler', label: 'Compiler & Languages' },
    { id: 'mobile', label: 'Mobile & Android' },
    { id: 'web', label: 'Web & Systems' },
    { id: '3d', label: '3D & Graphics' },
  ];

  const filteredShowcase = useMemo(() => {
    return showcaseProjects.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'compiler') return p.category.toLowerCase().includes('compiler') || p.category.toLowerCase().includes('language');
      if (selectedCategory === 'mobile') return p.category.toLowerCase().includes('mobile') || p.category.toLowerCase().includes('android');
      if (selectedCategory === 'web') return p.category.toLowerCase().includes('web') || p.category.toLowerCase().includes('os');
      if (selectedCategory === '3d') return p.category.toLowerCase().includes('3d') || p.category.toLowerCase().includes('graphics');
      return true;
    });
  }, [showcaseProjects, searchQuery, selectedCategory]);

  const filteredSecondary = useMemo(() => {
    return secondaryProjects.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'compiler') return false;
      if (selectedCategory === 'mobile') return p.category.toLowerCase().includes('mobile');
      if (selectedCategory === 'web') return p.category.toLowerCase().includes('web');
      if (selectedCategory === '3d') return p.category.toLowerCase().includes('3d') || p.category.toLowerCase().includes('ar');
      return true;
    });
  }, [secondaryProjects, searchQuery, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Open Source Projects & Case Studies by Tanmoy Majumder (Tcode-Motion)"
        description="Comprehensive project knowledge base and case studies by Tanmoy Majumder. Featuring TechScript (Rust compiler), Satvora AI, KinotiX 4K live wallpaper on Google Play, NovOS web operating system, and open source repositories."
        slug="projects"
        breadcrumbs={[{ name: 'Projects', item: 'https://tanmoy.is-a.dev/projects' }]}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': 'https://tanmoy.is-a.dev/projects#collection',
            name: 'Open Source Projects by Tanmoy Majumder',
            description: 'Engineering case studies and repositories built by Tanmoy Majumder (Tcode-Motion).',
            url: 'https://tanmoy.is-a.dev/projects',
            author: { '@id': 'https://tanmoy.is-a.dev/#person' },
            hasPart: showcaseProjects.map((p) => ({
              '@type': 'SoftwareSourceCode',
              name: p.title,
              description: p.tagline,
              url: `https://tanmoy.is-a.dev/projects/${p.id}`,
              codeRepository: p.githubUrl || undefined,
              programmingLanguage: p.techStack.join(', '),
              author: { '@id': 'https://tanmoy.is-a.dev/#person' },
            })),
          },
        ]}
      />

      <div className="min-h-screen text-[#f5f5f7]">
        {/* Header */}
        <header className="pt-28 pb-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 space-y-5">
          {/* Navigation Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-xs text-[#9ca3af]">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#455ce9]" />
              <span>Home</span>
            </Link>
            <span className="text-white/25">/</span>
            <span className="text-[#f5f5f7]">Projects</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.03em] text-[#f5f5f7]"
          >
            Engineering Projects &amp; <br />
            <span className="text-[#e4ded3]">Architectural Case Studies</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-body text-[#9ca3af] max-w-2xl text-base sm:text-lg leading-relaxed"
          >
            Every project listed here is built from scratch by Tanmoy Majumder (@Tcode-Motion), documented with system architectures, source repositories, and live deployments.
          </motion.p>

          {/* Clean inline stats */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-body text-[#9ca3af]">
            <span><strong className="text-[#f5f5f7] font-semibold">{gh.publicRepoCount}</strong> Public Repositories</span>
            <span className="text-white/20">·</span>
            <span><strong className="text-[#f5f5f7] font-semibold">{gh.totalStars}+</strong> GitHub Stars</span>
            <span className="text-white/20">·</span>
            <span>Stack: <strong className="text-[#f5f5f7] font-medium">Rust, Kotlin, TypeScript, Python</strong></span>
          </div>
        </header>

        {/* Search & Filter Bar */}
        <section aria-label="Project filters and search" className="sticky top-20 z-20 bg-[#0a0a0c]/90 backdrop-blur-xl border-y border-white/[0.08] py-4">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="text"
                placeholder="Search by title, tech, or concept..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#121317] border border-white/10 text-white font-body text-xs placeholder:text-[#6b7280] focus:outline-none focus:border-[#455ce9] transition-colors"
                aria-label="Filter projects by keyword"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-white text-xs font-code"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full font-body text-xs transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#455ce9] text-white font-medium'
                      : 'border border-white/10 text-[#9ca3af] hover:text-white hover:border-white/25 bg-[#121317]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12 space-y-16">
          {/* Flagship & Architectural Case Studies */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Architectural Case Studies
                </h2>
                <p className="font-body text-xs text-content-secondary mt-1">
                  In-depth architectural breakdowns with verified repositories, design decisions, and live runtimes.
                </p>
              </div>
              <span className="font-code text-xs text-content-tertiary">
                Showing {filteredShowcase.length} of {showcaseProjects.length}
              </span>
            </div>

            {filteredShowcase.length === 0 ? (
              <div className="text-center py-16 rounded-2xl border border-dashed border-white/10 bg-[#121520]/40">
                <p className="font-body text-content-secondary text-sm">
                  No showcase projects match "{searchQuery}" in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredShowcase.map((p, idx) => (
                      <motion.article
                        key={p.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        className="group relative rounded-2xl bg-[#121317] border border-white/[0.08] hover:border-[#455ce9]/60 p-6 flex flex-col justify-between transition-all"
                      >
                        <div>
                          {/* Category & Badge */}
                          <div className="flex items-center justify-between gap-2 mb-4">
                            <span className="font-body text-xs text-[#9ca3af]">
                              {p.category}
                            </span>
                            <div className="flex items-center gap-2">
                              {p.liveUrl && (
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-[#10b981] font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                                  Live
                                </span>
                              )}
                              {p.featured && (
                                <span className="font-body text-[11px] text-[#e4ded3] px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10">
                                  Flagship
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Title & Tagline */}
                          <h3 className="font-body font-semibold text-xl text-[#f5f5f7] group-hover:text-[#455ce9] transition-colors mb-2">
                            <Link to={`/projects/${p.id}`}>
                              {p.title}
                            </Link>
                          </h3>

                          <p className="font-body text-content-secondary text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                            {p.description || p.tagline}
                          </p>

                          {/* Tech stack badges */}
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {p.techStack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded font-code text-[10px] text-content-tertiary bg-white/[0.03] border border-white/5"
                              >
                                {tech}
                              </span>
                            ))}
                            {p.techStack.length > 4 && (
                              <span className="px-1.5 py-0.5 rounded font-code text-[10px] text-content-tertiary">
                                +{p.techStack.length - 4}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Card Footer Actions */}
                        <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-2">
                          <Link
                            to={`/projects/${p.id}`}
                            className="inline-flex items-center gap-1.5 font-body font-semibold text-xs text-white hover:text-accent-cyan transition-colors"
                          >
                            <span>Read Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {p.liveUrl && (
                              <a
                                href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-content-secondary hover:text-white transition-colors"
                                title="Open Live Site / Demo"
                                aria-label={`${p.title} live link`}
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {p.githubUrl && (
                              <a
                                href={p.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-content-secondary hover:text-white transition-colors"
                                title="View GitHub Repository"
                                aria-label={`${p.title} GitHub repository`}
                              >
                                <Github className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Secondary Open Source Repositories */}
          {filteredSecondary.length > 0 && (
            <section className="pt-8 border-t border-white/5">
              <div className="mb-6">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                  Additional Open Source Repositories &amp; Experiments
                </h2>
                <p className="font-body text-xs text-content-secondary mt-1">
                  Public experiments, graphics shaders, computer vision prototypes, and utility tools on GitHub.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSecondary.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-5 rounded-xl bg-[#0c0d12] border border-white/6 hover:border-white/15 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-code text-[10px] text-slate-400">
                          {proj.category}
                        </span>
                        <div className="flex items-center gap-2.5">
                          {(proj as { liveUrl?: string }).liveUrl && (
                            <a
                              href={(proj as { liveUrl?: string }).liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] font-code text-emerald-400 hover:text-emerald-300"
                              aria-label={`${proj.title} live site`}
                            >
                              <span>Live</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white"
                            aria-label={`${proj.title} on GitHub`}
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                      <h4 className="font-display font-bold text-base text-white mb-1">
                        {proj.title}
                      </h4>
                      <p className="font-body text-xs text-content-secondary leading-relaxed mb-3">
                        {proj.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-3 border-t border-white/5">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded font-code text-[9px] text-content-tertiary bg-white/[0.02]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Engineering Reference */}
          <section className="p-8 sm:p-10 rounded-2xl bg-[#121317] border border-white/[0.08] space-y-6">
            <h2 className="font-bold text-lg text-[#e4ded3]">
              Architecture &amp; Open Source Notes
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h4 className="font-display font-bold text-sm text-white">
                  What open source projects does Tanmoy Majumder maintain?
                </h4>
                <p className="font-body text-xs text-content-secondary leading-relaxed">
                  Tanmoy Majumder (Tcode-Motion) maintains TechScript (a compiled programming language toolchain in Rust), NovOS (a browser-based desktop operating system), KinotiX (live wallpaper engine), and various systems/audio utilities hosted publicly on GitHub.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-display font-bold text-sm text-white">
                  What is TechScript?
                </h4>
                <p className="font-body text-xs text-content-secondary leading-relaxed">
                  TechScript is an open-source programming language engineered in Rust by Tanmoy Majumder. It features a custom lexer, recursive-descent parser, Abstract Syntax Tree representation, and stack-based bytecode virtual machine. Read the full documentation at{' '}
                  <Link to="/techscript" className="text-accent-cyan hover:underline">
                    /techscript
                  </Link>.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-display font-bold text-sm text-white">
                  Are these projects open to contributions?
                </h4>
                <p className="font-body text-xs text-content-secondary leading-relaxed">
                  Yes, public repositories on GitHub (<a href="https://github.com/Tcode-Motion" target="_blank" rel="noopener noreferrer" className="text-accent-indigo hover:underline">@Tcode-Motion</a>) are licensed under open-source licenses (primarily Apache 2.0 and MIT) and welcome pull requests and issue discussions.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-display font-bold text-sm text-white">
                  Where can I find Android apps built by Tanmoy?
                </h4>
                <p className="font-body text-xs text-content-secondary leading-relaxed">
                  All Android projects including KinotiX and Satvora AI are indexed on the dedicated{' '}
                  <Link to="/apps" className="text-accent-cyan hover:underline">
                    /apps
                  </Link>{' '}
                  hub, as well as on the official Google Play Developer profile (ID: 8946471561851740040).
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};
