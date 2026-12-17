const contents = [
  { n: '01', label: 'About', href: '#about' },
  { n: '02', label: 'Skills', href: '#skills' },
  { n: '03', label: 'Work', href: '#projects' },
  { n: '04', label: 'Vision', href: '#vision' },
  { n: '05', label: 'Contact', href: '#contact' },
];

const Hero = () => (
  <section className="min-h-screen flex items-center bg-cream-50 pt-24 pb-12">
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
      <div className="lg:col-span-8">
        <p className="text-xs uppercase tracking-[0.3em] text-vintage-600 mb-6">Software engineer &middot; Addis Ababa</p>
        <h1 className="font-playfair text-6xl sm:text-8xl lg:text-9xl font-medium text-navy-900 leading-[0.95]">
          Dagmawit <span className="block italic text-vintage-600">Moges</span>
        </h1>
        <p className="font-playfair text-2xl md:text-3xl text-navy-800 mt-8 max-w-2xl leading-snug">
          Building at the intersection of fashion and technology.
        </p>
        <div className="flex flex-wrap gap-6 items-center mt-10">
          <a href="#projects" className="bg-navy-900 text-white px-8 py-3 font-medium hover:bg-vintage-700 transition-colors">
            See my work
          </a>
          <a
            href="https://drive.google.com/file/d/1hyGskS-AUZMWr_JjePPOUH7bZhq2BcmP/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-900 font-medium underline underline-offset-8 decoration-navy-300 hover:decoration-vintage-600"
          >
            Download CV
          </a>
        </div>
      </div>
      <nav aria-label="Contents" className="lg:col-span-4 border-t border-navy-900">
        {contents.map((c) => (
          <a key={c.n} href={c.href} className="group flex items-baseline justify-between py-4 border-b border-navy-200">
            <span className="font-playfair text-2xl text-navy-900 group-hover:italic group-hover:text-vintage-600">{c.label}</span>
            <span className="text-xs tracking-widest text-navy-500">{c.n}</span>
          </a>
        ))}
      </nav>
    </div>
  </section>
);

export default Hero;
