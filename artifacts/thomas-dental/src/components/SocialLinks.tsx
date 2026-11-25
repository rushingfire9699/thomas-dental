import { socialProfiles } from '@/lib/social-links';

type SocialIconName = (typeof socialProfiles)[number]['icon'];
type SocialLinksProps = {
  variant?: 'compact' | 'expanded';
  className?: string;
};

function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === 'facebook') {
    return (
      <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
      </svg>
    );
  }

  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.25" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.6" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

export default function SocialLinks({ variant = 'compact', className = '' }: SocialLinksProps) {
  const isCompact = variant === 'compact';

  return (
    <ul
      aria-label="Thomas Dental social media links"
      className={`flex items-center ${isCompact ? 'gap-3' : 'flex-wrap gap-3 sm:gap-4'} ${className}`}
    >
      {socialProfiles.map((profile) => (
        <li key={profile.name}>
          <a
            href={profile.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Thomas Dental on ${profile.name}`}
            className={`group inline-flex items-center justify-center border transition-all duration-[250ms] ease-out hover:-translate-y-0.5 hover:border-navy-950 hover:bg-navy-950 hover:text-white active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua-400 motion-reduce:transform-none motion-reduce:transition-none ${
              isCompact
                ? 'h-11 w-11 rounded-full border-aqua-300/70 text-aqua-200'
                : 'min-h-11 gap-3 rounded-full border-navy-950 px-5 py-2 text-navy-950'
            }`}
          >
            <SocialIcon name={profile.icon} />
            {isCompact ? <span className="sr-only">{profile.name}</span> : <span className="font-display text-sm font-semibold">{profile.name}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
