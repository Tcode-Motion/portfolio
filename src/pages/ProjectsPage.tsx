import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/core/seo/SeoHead';
import { getAllProjects, getSecondaryProjects, getGithubSnapshot } from '@/core/content/contentLoader';
import { ArrowUpRight, Search, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const showcaseProjects = getAllProjects();
  const secondaryProjects = getSecondaryProjects();
  const gh = getGithubSnapshot();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(showcaseProjects[0]?.id ?? null);

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'compiler', label: 'Compiler & Rust' },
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

      const cat = p.category.toLowerCase();
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'compiler') return cat.includes('compiler') || cat.includes('rust') || cat.includes('desktop');
      if (selectedCategory === 'mobile') return cat.includes('mobile') || cat.includes('android');
      if (selectedCategory === 'web') return cat.includes('web') || cat.includes('os') || cat.includes('networking') || cat.includes('tool');
      if (selectedCategory === '3d') return cat.includes('3d') || cat.includes('graphics') || cat.includes('design');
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
      const cat = p.category.toLowerCase();
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'compiler') return cat.includes('rust') || cat.includes('systems');
      if (selectedCategory === 'mobile') return cat.includes('mobile') || cat.includes('android');
      if (selectedCategory === 'web') return cat.includes('web') || cat.includes('ai') || cat.includes('tool');
      if (selectedCategory === '3d') return cat.includes('3d') || cat.includes('ar');
      return true;
    });
  }, [secondaryProjects, searchQuery, selectedCategory]);

  return (
    <>
      <SeoHead
        title="Projects & Case Studies | Tanmoy Majumder"
        description="Engineering case studies and open-source repositories by Tanmoy Majumder: TechScript, DeskMac Pro, Satvora AI, KinotiX, LynqDrop, and NovOS."
        slug="projects"
        breadcrumbs={[{ name: 'Projects', item: 'https://tanmoy.is-a.dev/projects/' }]}
      />

      <div className="min-h-screen bg-[#0b0b0d] text-[#f4f3ef]">
        {/* Header */}
        <header className="pt-28 pb-10 max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 space-y-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-xs text-[#9ca3af]">
            <Link to="/" className="hover:text-[#f4f3ef] transition-colors">Home</Link>
            <span className="text-white/25">/</span>
            <span className="text-[#f4f3ef]">Projects</span>
          </nav>

          <h1 className="font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-[-0.035em] text-[#f4f3ef]">
            Engineering Index
          </h1>

          <p className="font-body text-[#9ca3af] max-w-2xl text-base sm:text-lg leading-relaxed">
            {gh.publicRepoCount} public repositories across Rust compilers, Windows desktop environments, native Android apps, and WebGL systems.
          </p>
        </header>

        {/* Search & Filter Bar */}
        <section aria-label="Project filters" className="sticky top-16 z-20 bg-[#0b0b0d]/95 backdrop-blur-md border-y border-white/[0.08] py-3.5">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
              <input
                type="text"
                placeholder="Filter by name, language, or stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#121317] border border-white/10 text-[#f4f3ef] font-body text-xs placeholder:text-[#6b7280] focus:outline-none focus:border-[#455ce9] transition-colors"
                aria-label="Filter projects"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full font-body text-xs transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#455ce9] text-white font-medium'
                      : 'border border-white/10 text-[#9ca3af] hover:text-[#f4f3ef] bg-[#121317]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Architectural Index Rows */}
        <main className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-12 space-y-20">
          <section>
            <div className="flex items-baseline justify-between pb-4 border-b border-white/[0.09]">
              <h2 className="font-bold text-xl sm:text-2xl text-[#f4f3ef]">
                Architectural Case Studies
              </h2>
              <span className="font-code text-xs text-[#6b7280]">
                {filteredShowcase.length} / {showcaseProjects.length}
              </span>
            </div>

            {filteredShowcase.length === 0 ? (
              <p className="py-12 text-sm text-[#9ca3af]">
                No projects match &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                {filteredShowcase.map((p, idx) => {
                  const isOpen = expandedId === p.id;
                  return (
                    <article key={p.id} className="py-5 sm:py-6 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                          <span className="font-code text-xs text-[#6b7280] tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <h3 className="font-body font-semibold text-lg sm:text-xl text-[#f4f3ef]">
                                <Link to={`/projects/${p.id}`} className="hover:text-[#455ce9] transition-colors">
                                  {p.title}
                                </Link>
                              </h3>
                              <span className="text-xs text-[#9ca3af]">{p.category}</span>
                              {p.liveUrl && (
                                <span className="inline-flex items-center gap-1 text-[11px] text-[#10b981] font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                                  Live
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#9ca3af] max-w-2xl">
                              {p.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pl-8 lg:pl-0 shrink-0">
                          {p.liveUrl && (
                            <a
                              href={p.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-body text-[#10b981] hover:underline"
                            >
                              <span>Live</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {p.githubUrl && (
                            <a
                              href={p.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-body text-[#9ca3af] hover:text-[#f4f3ef]"
                            >
                              GitHub ↗
                            </a>
                          )}
                          <Link
                            to={`/projects/${p.id}`}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-white/10 hover:border-[#455ce9] text-xs font-body text-[#f4f3ef] transition-colors"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? null : p.id)}
                            className="p-1.5 text-[#6b7280] hover:text-[#f4f3ef] transition-colors"
                            aria-label={`Toggle details for ${p.title}`}
                          >
                            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="mt-5 pl-8 sm:pl-10 grid grid-cols-1 lg:grid-cols-3 gap-6 pt-5 border-t border-white/[0.06] text-xs text-[#9ca3af]">
                          <div className="lg:col-span-2 space-y-2">
                            <p className="text-[#f4f3ef]/90 leading-relaxed">{p.description}</p>
                            {p.architecture && (
                              <p className="font-code text-[11px] text-[#e4ded3] pt-1">
                                Architecture: {p.architecture}
                              </p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="text-[#6b7280] font-medium">Stack</div>
                            <div className="flex flex-wrap gap-1.5">
                              {p.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2.5 py-0.5 rounded-full bg-[#121317] border border-white/[0.08] text-[11px] text-[#9ca3af]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Secondary Open Source Repositories (Clean 2-Col Ledger) */}
          {filteredSecondary.length > 0 && (
            <section className="space-y-6">
              <div className="pb-4 border-b border-white/[0.09]">
                <h2 className="font-bold text-xl sm:text-2xl text-[#f4f3ef]">
                  Additional Repositories &amp; Live Tools
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y md:divide-y-0 border-b border-white/[0.08]">
                {filteredSecondary.map((proj) => {
                  const liveUrl = (proj as { liveUrl?: string }).liveUrl;
                  return (
                    <div
                      key={proj.id}
                      className="py-5 border-b border-white/[0.08] flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <h3 className="font-body font-semibold text-base text-[#f4f3ef]">
                            {proj.title}
                          </h3>
                          <span className="text-xs text-[#6b7280]">{proj.category}</span>
                        </div>
                        <p className="text-xs text-[#9ca3af] leading-relaxed">
                          {proj.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 pt-0.5 text-xs">
                        {liveUrl && (
                          <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#10b981] hover:underline font-medium"
                          >
                            Live ↗
                          </a>
                        )}
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#9ca3af] hover:text-[#f4f3ef]"
                        >
                          Source ↗
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>
      </div>
    </>
  );
};
