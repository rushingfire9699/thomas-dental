import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center bg-cream px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="mb-4 font-display text-xs font-bold uppercase tracking-[0.25em] text-aqua-700">
          Thomas Dental · Boca Raton
        </p>
        <h1 className="font-display text-3xl font-bold uppercase tracking-wider text-navy-950 sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-navy-700">
          This page may have moved or is no longer available. Visit our home page
          or explore the dental services we offer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-5">
          <Link
            href="/"
            className="bg-sunrise-400 px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.15em] text-navy-950"
          >
            Back to home
          </Link>
          <Link
            href="/services"
            className="border border-aqua-600 px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.15em] text-navy-950"
          >
            Explore services
          </Link>
        </div>
      </div>
    </div>
  );
}
