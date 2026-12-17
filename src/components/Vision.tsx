import React from 'react';
import SectionLabel from './SectionLabel';

const Vision: React.FC = () => {
  const blogPosts = [
    {
      title: "Why Style Matters in Tech",
      excerpt: "In a world where functionality often overshadows form, I believe that beautiful design isn't just nice to have—it's essential for creating meaningful user experiences.",
      category: "Design Philosophy"
    },
    {
      title: "The Future of AI in Ethiopia",
      excerpt: "Exploring how artificial intelligence can transform healthcare, education, and economic opportunities across Ethiopia while preserving our rich cultural heritage.",
      category: "Technology & Culture"
    },
    {
      title: "Building Meaningful Digital Solutions",
      excerpt: "Every line of code should serve a purpose. Here's how I approach building solutions that don't just solve problems, but create lasting positive impact.",
      category: "Development"
    },
    {
      title: "Women in Fashion-Tech",
      excerpt: "The intersection of fashion and technology offers unprecedented opportunities for women to lead innovation. Let's explore the crossover that's changing both industries.",
      category: "Industry Insights"
    }
  ];

  return (
    <section id="vision" className="py-24 bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel number="04" title="Vision" light />
        <blockquote className="font-playfair italic text-3xl md:text-5xl leading-tight max-w-4xl mb-8">
          "Every problem is a business idea. Let's solve them beautifully."
        </blockquote>
        <p className="text-cream-200 text-lg max-w-2xl mb-16">
          This philosophy drives everything I do. Whether it's building healthcare systems that save lives, 
                creating fashion-tech platforms that empower creativity, or developing AI solutions that preserve culture,
                I believe in the power of elegant solutions to create lasting change.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {blogPosts.map((post) => (
            <article key={post.title} className="border-t border-white/25 py-8">
              <p className="text-xs uppercase tracking-[0.2em] text-vintage-300 mb-3">{post.category}</p>
              <h3 className="font-playfair text-2xl mb-3">{post.title}</h3>
              <p className="text-cream-200 leading-relaxed">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vision;
