import React from 'react';
import { blogs } from '../data/blogs';
import { ArrowRight } from '@phosphor-icons/react';

export const Blogs: React.FC = () => {
  return (
    <section id="latest-blogs" className="py-16 bg-[#F7F5F2] border-b border-border-warm">
      <div className="mx-auto max-w-[1200px] px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold uppercase font-serif text-neutral-dark tracking-tight">
            Latest Blogs
          </h2>
          <button
            onClick={() => alert('Viewing all news posts - Page Under Construction')}
            className="bg-accent text-white hover:bg-hover-dark font-medium text-xs uppercase tracking-wider px-5 py-2.5 rounded-button transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span>View All</span>
            <ArrowRight size={12} weight="bold" />
          </button>
        </div>

        {/* 3-Column Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((post) => (
            <article 
              key={post.id}
              className="bg-white rounded-card overflow-hidden shadow-sm hover:shadow-warm hover:-translate-y-0.5 transition-all duration-300 flex flex-col text-left group"
            >
              {/* Blog Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F2ECE4]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Date Badge Overlay */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm shadow-md py-2 px-3 text-center border border-border-warm">
                  <span className="block font-mono text-sm font-bold text-accent leading-none">
                    {post.date.split('.')[0]}
                  </span>
                  <span className="block font-mono text-[9px] uppercase font-semibold text-neutral-muted mt-1 tracking-wider leading-none">
                    {post.date.split('.')[1]?.trim()}
                  </span>
                </div>
              </div>

              {/* Blog Details */}
              <div className="p-6 flex-grow flex flex-col">
                <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-muted mb-2 block">
                  {post.readTime}
                </span>

                <h3 className="font-serif font-bold text-lg text-neutral-dark group-hover:text-accent transition-colors line-clamp-2 mb-3">
                  {post.title}
                </h3>

                <p className="text-sm text-neutral-muted font-light leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <button
                  onClick={() => alert(`Reading article: "${post.title}"`)}
                  className="mt-auto inline-flex items-center gap-1 text-xs font-bold uppercase text-accent group-hover:text-neutral-dark hover:underline transition-colors w-fit"
                >
                  <span>Read More</span>
                  <ArrowRight size={12} weight="bold" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
