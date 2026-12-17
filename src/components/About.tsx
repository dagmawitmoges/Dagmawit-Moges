import React from 'react';
import SectionLabel from './SectionLabel';

const About: React.FC = () => {
  const highlights = [
    {
      title: "Technical Excellence",
      description: "Software engineering background with a passion for clean, scalable solutions"
    },
    {
      title: "Business Vision",
      description: "Strategic thinking that turns problems into profitable opportunities"
    },
    {
      title: "Creative Innovation",
      description: "Bridging the gap between fashion, technology, and meaningful design"
    },
    {
      title: "Impactful Purpose",
      description: "Building solutions for healthcare, AI advancement, and women in tech"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white text-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel number="01" title="About" />
        <div className="md:columns-2 gap-12 text-lg text-navy-700 leading-relaxed [column-rule:1px_solid_#e2e8f0]">
          <p className="mb-6 first-letter:font-playfair first-letter:text-6xl first-letter:float-left first-letter:mr-2 first-letter:leading-none first-letter:text-vintage-600">
            I'm a software engineer who believes that every problem is a business opportunity waiting to be solved beautifully. My passion lies at the intersection of logic and creativity, where clean code meets elegant design.
          </p>
          <p className="mb-6">
            With a background in software engineering and an eye for timeless style, I specialize in building digital solutions that don't just work, they inspire. From healthcare systems to fashion-tech innovations, I bring both technical expertise and creative vision to every project.
          </p>
          <p className="mb-6">
            When I'm not coding, you'll find me exploring the future of AI in Ethiopia, advocating for women in tech, or crafting the next breakthrough in fashion technology. I believe in building not just for today, but for the elegant tomorrow we all deserve.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-12 border-t border-navy-200 divide-y sm:divide-y-0 sm:divide-x divide-navy-200">
          {highlights.map((item) => (
            <div key={item.title} className="py-6 sm:px-6">
              <h3 className="font-playfair text-xl italic mb-2">{item.title}</h3>
              <p className="text-sm text-navy-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
