import React from 'react';
import SectionLabel from './SectionLabel';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript",  "Framer Motion"]
    },
    {
      title: "Backend & Database",
      skills: ["Node.js", "Express", "Supabase", "PostgreSQL", "REST APIs"]
    },
    {
      title: "Design & UX",
      skills: ["UI/UX Design", "Figma", "Adobe Creative Suite", "Responsive Design", "Design Systems"]
    },
    {
      title: "Business & Leadership",
      skills: ["Project Management", "Technical Writing", "Team Leadership", "Strategic Planning"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-cream-50 text-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionLabel number="02" title="Skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="font-playfair text-xl italic mb-4">{category.title}</h3>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill} className="py-3 border-t border-navy-200 text-navy-700">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
