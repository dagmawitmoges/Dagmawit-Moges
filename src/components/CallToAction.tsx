import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

// Closing band on the home page that points to the other pages.
const CallToAction: React.FC = () => (
  <section className="bg-butter py-16 text-cocoa md:py-24">
    <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-end">
      <div>
        <h2 className="display text-5xl md:text-7xl">
          got a role, an idea
          <br />
          or a <span className="text-ink">problem?</span>
        </h2>
        <p className="mt-4 max-w-md font-medium text-cocoa/75">
          I'm open to roles that fit my background, creative collaborations, and problems worth solving.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/contact" className="btn-flame">
          let's collaborate →
        </Link>
        <Link to="/experience" className="btn-outline text-cocoa hover:bg-cocoa hover:text-butter">
          see my experience
        </Link>
      </div>
    </Reveal>
  </section>
);

export default CallToAction;
