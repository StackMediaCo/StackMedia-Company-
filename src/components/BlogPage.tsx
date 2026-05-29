import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight,
  Instagram, 
  Twitter, 
  Dribbble, 
  Github, 
  BookOpen, 
  Calendar,
  User,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  MessageSquare
} from "lucide-react";
import { blogPostsData, BlogPost } from "../data/blog";

interface BlogPageProps {
  onOpenContact: () => void;
}

export default function BlogPage({ onOpenContact }: BlogPageProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(3);

  // Scroll to top when an article is selected or backed out of
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [selectedPost]);

  const categories = ["All", "Product Design", "UX/UI Strategy", "Innovation", "Web Architecture", "Development"];

  const filteredPosts = activeCategory === "All" 
    ? blogPostsData 
    : blogPostsData.filter(post => post.category === activeCategory);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 3, filteredPosts.length));
  };

  return (
    <div id="blog-page-root" className="pt-28 pb-24 bg-white text-zinc-950 font-sans min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          /* ==================== Grid Feed View ==================== */
          <motion.div
            key="feed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-16"
          >
            {/* 1. Header Hero Panel from Mockup */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-8">
              <span className="text-[11px] sm:text-xs font-sans tracking-[0.2em] font-bold text-zinc-400 uppercase block">
                INSIGHTS & INNOVATIONS
              </span>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-[-0.025em] text-neutral-900 leading-[1.12]">
                    Dive into the Latest <br />in Digital Marketing
                  </h1>
                </div>
                <div className="lg:col-span-4 lg:pt-2">
                  <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed tracking-wide font-light">
                    Our team shares valuable insights, expert advice, and practical tips to keep you ahead in the ever-evolving digital landscape. Whether you’re looking to boost your SEO, enhance your brand, or master social media, we’ve got you covered!
                  </p>
                </div>
              </div>

              {/* Interaction Indicators Row: Social circles + Category List */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-150 pb-8 pt-4 gap-6">
                <div className="flex items-center space-x-3">
                  <a 
                    href="https://dribbble.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Dribbble className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://instagram.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://twitter.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Twitter className="w-3.5 h-3.5" />
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-600 hover:text-zinc-950 transition-colors bg-white hover:bg-zinc-50"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex flex-wrap gap-2 items-center">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setVisibleCount(3);
                      }}
                      className={`text-[10px] md:text-xs font-sans tracking-wide px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                        activeCategory === cat
                          ? "bg-[#080808] text-white border-[#080808] font-bold"
                          : "bg-white text-zinc-500 border-zinc-200 hover:border-zinc-500 hover:text-zinc-800"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Blog Posts Grid Layout matching target mockup closely */}
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-20 bg-zinc-50 border border-zinc-150 rounded-2xl">
                  <BookOpen className="w-8 h-8 text-zinc-300 mx-auto mb-3" />
                  <p className="text-zinc-500 text-sm font-light">No articles recorded under this category yet.</p>
                </div>
              ) : (
                <div className="space-y-16">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
                    {filteredPosts.slice(0, visibleCount).map((post, index) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                        className="group cursor-pointer flex flex-col justify-between space-y-4"
                        onClick={() => setSelectedPost(post)}
                      >
                        <div className="space-y-4">
                          {/* Image box frame */}
                          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/50 shadow-sm">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover transform group-hover:scale-[1.04] transition-all duration-700 ease-out"
                              referrerPolicy="no-referrer"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/15 transition-colors duration-300" />
                            
                            {/* Hover cap tags */}
                            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm text-[10px] font-sans font-bold tracking-widest text-neutral-900 uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 border border-zinc-200/40">
                              <span>Read article</span>
                            </div>

                            {/* Floating Category tag */}
                            <div className="absolute bottom-4 left-4 bg-black/85 backdrop-blur-md px-3 py-1 rounded-lg text-[9px] font-mono font-bold tracking-widest text-[#F5F5F5] uppercase">
                              {post.category}
                            </div>
                          </div>

                          {/* Meta & Typography */}
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3 text-[11px] font-mono text-zinc-400">
                              <span>{post.date}</span>
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-350" />
                              <span>{post.readTime}</span>
                            </div>
                            
                            <h3 className="font-sans font-bold text-lg sm:text-xl text-neutral-900 group-hover:text-black transition-colors leading-snug">
                              {post.title}
                            </h3>
                            
                            <p className="text-zinc-500 text-xs sm:text-[13px] leading-relaxed font-light line-clamp-3">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                        {/* Author signature footer line */}
                        <div className="flex items-center space-x-2.5 pt-3 border-t border-zinc-100/80">
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="w-6 h-6 rounded-full object-cover border border-zinc-200"
                            referrerPolicy="no-referrer"
                          />
                          <span className="text-[11px] font-sans font-medium text-zinc-600">
                            By {post.author.name}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Load More trigger aligned matching mockup design */}
                  {visibleCount < filteredPosts.length && (
                    <div className="flex justify-center pt-8">
                      <button
                        type="button"
                        onClick={handleLoadMore}
                        className="inline-flex items-center space-x-2 bg-[#080808] hover:bg-[#151515] active:scale-95 text-white font-sans font-bold tracking-widest text-[11px] uppercase px-8 py-4 rounded-full cursor-pointer transition-all duration-200 shadow-md"
                      >
                        <span>LOAD MORE</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Complete premium CTA edge-to-edge section for absolute layout balance */}
            <div className="w-full bg-[#080808] text-white relative overflow-hidden min-h-[440px] flex items-center py-20 sm:py-28 border-y border-neutral-900 shadow-xl mt-24">
              <div className="absolute inset-0 z-0 select-none opacity-25">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1400"
                  alt="Marketing statistics analysis"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-neutral-950/60 to-transparent" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full">
                <div className="max-w-2xl space-y-8">
                  <div className="space-y-4">
                    <span className="text-[10px] tracking-[0.2em] font-mono font-bold text-zinc-400 uppercase">
                      LATEST NEWSLETTER BROADCAST
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#F5F5F5] leading-tight">
                      Growth Strategies Delivered Under 5 Minutes.
                    </h2>
                    <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed max-w-xl">
                      Subscribe to Compose Broadcast blueprints. We transmit advanced, zero-hype client-gain strategies straight to your team's inbox every Sunday.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                    <input 
                      type="email" 
                      placeholder="Enter team email address..." 
                      className="bg-neutral-900 border border-neutral-800 text-white placeholder-zinc-550 text-xs px-5 py-4 rounded-full flex-grow focus:outline-none focus:border-zinc-500"
                    />
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="bg-[#F5F5F5] text-[#080808] hover:opacity-95 text-xs font-sans uppercase tracking-widest font-extrabold px-6 py-4 rounded-full cursor-pointer select-none transition-all duration-200"
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        ) : (
          /* ==================== Inside BlogPost Article Subview ==================== */
          <motion.div
            key="article-subview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12"
          >
            {/* Back Nav Link */}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 active:scale-95 text-[#080808] font-sans font-bold tracking-wider text-xs px-5 py-3 rounded-full cursor-pointer transition-all border border-neutral-200 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4 text-[#080808]" />
                <span>Back to Blog Feed</span>
              </button>
            </div>

            {/* Article Header block */}
            <div className="space-y-6 pt-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono tracking-widest uppercase font-bold text-[#080808] bg-[#F5F5F5] px-3.5 py-1.5 rounded-full w-fit border border-neutral-200/50">
                <Sparkles className="w-3.5 h-3.5 text-[#080808]" />
                <span>{selectedPost.category} Editorial</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
                {selectedPost.title}
              </h1>

              {/* Author & Read Time block card */}
              <div className="flex items-center justify-between border-y border-zinc-150 py-4.5">
                <div className="flex items-center space-x-3.5">
                  <img
                    src={selectedPost.author.avatar}
                    alt={selectedPost.author.name}
                    className="w-11 h-11 rounded-full object-cover border border-zinc-200 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs sm:text-sm font-sans font-bold text-neutral-900">
                      {selectedPost.author.name}
                    </h4>
                    <p className="text-[10px] font-sans text-neutral-400 font-medium tracking-wide">
                      {selectedPost.author.role}
                    </p>
                  </div>
                </div>

                <div className="text-right text-[11px] font-mono text-zinc-400">
                  <p>{selectedPost.date}</p>
                  <p className="font-semibold text-neutral-700">{selectedPost.readTime}</p>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-md">
              <img
                src={selectedPost.image}
                alt={`${selectedPost.title} conceptual scenery`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Article Narrative content blocks */}
            <div className="space-y-8 text-neutral-800 leading-relaxed font-light text-sm sm:text-base max-w-3xl">
              {selectedPost.content.map((paragraph, pIdx) => (
                <React.Fragment key={pIdx}>
                  <p>
                    {paragraph}
                  </p>
                  {selectedPost.id === "designing-for-user-experience-key-considerations" && pIdx === 0 && (
                    <div className="my-8 space-y-2">
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-200/60 shadow-sm relative group">
                        <img 
                          src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&q=80&w=1000" 
                          alt="Prototyping interface sketches on tablet and desktop wireframes"
                          className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <p className="text-xs text-zinc-400 font-mono italic text-center">
                        Fig 1.1: Cognitive layouts, wireframes, and attention metrics utilized during high-fidelity validation.
                      </p>
                    </div>
                  )}
                </React.Fragment>
              ))}

              <blockquote className="bg-zinc-50 border-l-4 border-[#080808] p-6 rounded-r-xl my-8 italic text-neutral-900 text-sm">
                "Our designs are not merely dynamic visual grids; they are calibrated high-conversion interfaces designed around explicit user criteria."
              </blockquote>

              <p className="text-xs mt-6 text-zinc-400 font-mono italic">
                Published by Compose Digital Marketing Agency under Creative Commons 2026.
              </p>
            </div>

            {/* Call to action partners container */}
            <div className="bg-[#080808] text-[#F5F5F5] rounded-3xl p-8 space-y-5 shadow-xl border border-neutral-800 max-w-3xl">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#F5F5F5] block uppercase">
                  Growth Consulting
                </span>
                <h4 className="text-lg sm:text-xl font-sans font-bold">
                  Deploy high-velocity content systems for your business?
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                Our creative strategies nurture loyal target domains on autopilot. Learn how our editorial systems secure organic pricing authority for top companies.
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="w-full sm:w-auto px-8 bg-[#F5F5F5] hover:opacity-95 text-[#080808] text-xs font-sans uppercase tracking-widest font-extrabold py-4 rounded-full cursor-pointer select-none text-center transition-all duration-200 hover:bg-white inline-block shadow-sm"
              >
                Schedule Strategic Growth Consultation
              </button>
            </div>

            {/* Bottom Nav arrows split row */}
            <div className="flex items-center justify-between border-t border-zinc-100 pt-8 mt-4">
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="inline-flex items-center space-x-2 text-zinc-650 hover:text-[#080808] font-sans text-xs uppercase font-bold tracking-widest transition-colors cursor-pointer text-zinc-600"
              >
                <span>← Back to all posts</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const curIdx = blogPostsData.findIndex(post => post.id === selectedPost.id);
                  const nextIdx = (curIdx + 1) % blogPostsData.length;
                  setSelectedPost(blogPostsData[nextIdx]);
                }}
                className="inline-flex items-center space-x-2 bg-[#F5F5F5] hover:opacity-95 text-[#080808] font-sans text-xs uppercase font-bold tracking-widest px-6 py-3.5 rounded-full transition-all cursor-pointer shadow-sm border border-zinc-200"
              >
                <span>NEXT POST</span>
                <ArrowRight className="w-4 h-4 text-[#080808]" />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
