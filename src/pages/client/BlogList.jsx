import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';
import { db } from '../../services/db';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await db.blogs.list();
        setBlogs(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-bgLight">
        <div className="premium-spinner mb-4"></div>
        <p className="font-serif italic text-accent font-medium tracking-wide">Reviewing archives...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 space-y-12">
      
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-accent uppercase tracking-widest text-[10px] font-bold">LensLux Journal</span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary">Photography & Gear Guides</h1>
        <div className="w-12 h-[2px] bg-accent mx-auto mt-2"></div>
        <p className="text-xs text-mediumGray font-light">Technical tutorials, composition tips, and hands-on reviews of mirrorless gear.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {blogs.map((b) => (
          <article 
            key={b.id} 
            className="bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium flex flex-col hover:shadow-premium-hover transition-all duration-300"
          >
            {/* Banner photo */}
            <div className="relative h-60 bg-primary/10 overflow-hidden">
              <img 
                src={b.image_url} 
                alt={b.title} 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Info details */}
            <div className="p-6 md:p-8 flex-grow flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex gap-4 items-center text-[10px] text-mediumGray font-light tracking-wider">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {b.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {b.read_time}</span>
                  <span className="text-accent font-semibold">{b.author}</span>
                </div>
                
                <Link to={`/blog/${b.slug}`}>
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-primary hover:text-accent transition-colors leading-snug">
                    {b.title}
                  </h3>
                </Link>

                <p className="text-xs text-mediumGray font-light leading-relaxed line-clamp-3">
                  {b.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-lightGray/40">
                <Link 
                  to={`/blog/${b.slug}`} 
                  className="text-xs font-semibold text-accent hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-widest font-sans"
                >
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>

          </article>
        ))}
      </div>

    </div>
  );
};

export default BlogList;
