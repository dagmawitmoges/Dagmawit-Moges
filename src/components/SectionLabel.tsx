const SectionLabel = ({ number, title, light = false }: { number: string; title: string; light?: boolean }) => (
  <div className={`border-t pt-4 mb-12 ${light ? 'border-white/25' : 'border-navy-900'}`}>
    <p className={`text-xs uppercase tracking-[0.3em] mb-3 ${light ? 'text-vintage-300' : 'text-vintage-600'}`}>{number}</p>
    <h2 className="font-playfair text-4xl md:text-6xl font-medium">{title}</h2>
  </div>
);

export default SectionLabel;
