import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import { blogPosts } from '../data/blogData';
import { Calendar, ChevronRight, User } from 'lucide-react';

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PageHero
        title="Nambiyappan Pediatric Health & Medical Blog"
        subtitle="Child Health Articles, Parenting Tips, and Expert Advice from Our Specialists"
        breadcrumb={[{ label: 'Blog' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <img src={post.image} alt={post.title} className="w-full h-52 object-cover" />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 rounded-full">{post.category}</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-sky-500" />
                      <span>{post.date}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 line-clamp-2 leading-snug">{post.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 font-medium flex items-center space-x-1">
                  <User className="w-3 h-3 text-sky-500" />
                  <span>{post.author}</span>
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                >
                  <span>Read More</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
