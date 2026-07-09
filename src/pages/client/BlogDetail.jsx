import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, User, ChevronRight } from 'lucide-react';
import { db } from '../../services/db';

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogContent = async () => {
      try {
        const item = await db.blogs.get(slug);
        if (!item) {
          navigate('/blog');
          return;
        }
        setBlog(item);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogContent();
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-bgLight">
        <div className="premium-spinner mb-4"></div>
        <p className="font-serif italic text-accent font-medium tracking-wide">Retrieving article drafts...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-10 max-w-3xl space-y-8">
      
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-xs text-mediumGray font-light">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
        <ChevronRight size={12} />
        <span className="text-primary font-normal truncate max-w-[200px]">{blog.title}</span>
      </div>

      <Link to="/blog" className="text-xs font-semibold text-mediumGray hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-wider">
        <ArrowLeft size={14} /> Back to Journal
      </Link>

      <article className="space-y-8 bg-white p-6 md:p-10 rounded-custom border border-lightGray/40 shadow-premium">
        
        {/* Title and metadata */}
        <div className="space-y-4 text-center">
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary leading-tight">
            {blog.title}
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-mediumGray font-light font-mono">
            <span className="flex items-center gap-1"><User size={12} /> {blog.author}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {blog.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={12} /> {blog.read_time}</span>
          </div>
        </div>

        {/* Banner image */}
        <div className="h-96 rounded-custom overflow-hidden shadow-premium">
          <img src={blog.image_url} alt={blog.title} className="w-full h-full object-cover" />
        </div>

        {/* Blog Markdown Content Simulator */}
        <div className="prose max-w-none text-sm text-mediumGray leading-relaxed font-light space-y-6 pt-4 border-t border-lightGray/40">
          {blog.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('###')) {
              // Heading
              return (
                <h3 key={index} className="font-serif text-lg font-bold text-primary pt-4">
                  {paragraph.replace('###', '').trim()}
                </h3>
              );
            }
            if (paragraph.startsWith('-')) {
              // Bullet lists
              return (
                <ul key={index} className="list-disc pl-6 space-y-2 text-xs">
                  {paragraph.split('\n').map((bullet, idx) => (
                    <li key={idx} className="font-light">
                      {bullet.replace('-', '').trim()}
                    </li>
                  ))}
                </ul>
              );
            }
            return <p key={index} className="whitespace-pre-line">{paragraph}</p>;
          })}
        </div>

      </article>

    </div>
  );
};

export default BlogDetail;
