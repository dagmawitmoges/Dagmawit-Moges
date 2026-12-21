import { Link } from 'react-router-dom';

const NotFound = () => (
  <section className="grid min-h-[70vh] place-items-center bg-cocoa px-5 text-center">
    <div>
      <p className="display text-[30vw] text-flame md:text-[12rem]">404</p>
      <p className="mt-2 text-lg text-cream/80">This page doesn't exist.</p>
      <Link to="/" className="btn-flame mt-8">
        back home →
      </Link>
    </div>
  </section>
);

export default NotFound;
