import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import { blogPosts } from '../data/blogData';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug || p.id.toString() === slug) || blogPosts[0];

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PageHero
        title={post.title}
        subtitle={`Written by ${post.author} (${post.authorRole})`}
        breadcrumb={[{ label: 'Blog', path: '/blog' }, { label: post.title }]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-slate-100 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 font-bold rounded-full">{post.category}</span>
              <span className="flex items-center space-x-1">
                <User className="w-4 h-4 text-sky-500" />
                <span className="font-semibold text-slate-700">{post.author}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-4 h-4 text-sky-500" />
                <span>{post.date}</span>
              </span>
            </div>
          </div>

          <img src={post.image} alt={post.title} className="w-full h-96 object-cover rounded-2xl shadow-md" />

          <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
            <p className="font-semibold text-base text-slate-900">{post.excerpt}</p>
            <div className="whitespace-pre-line text-slate-600">
              {post.content}
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
            <Link to="/blog" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
