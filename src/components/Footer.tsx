import type { SiteConfig } from '../types/kkm';

interface FooterProps {
  site: SiteConfig;
}

export function Footer({ site }: FooterProps) {
  const email = site.contactEmail?.trim();

  return (
    <footer className="relative z-10 border-t border-[#16241C]/12 bg-[#ECEBE4]/95 py-8 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#1E5631]/15 bg-white shadow-xs">
            <img
              src="/images/logo/logo.jpeg"
              alt={`Logo ${site.brandShort}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full scale-[1.46] object-cover"
            />
          </span>
          <p className="text-[#52665A]">{site.footerText}</p>
        </div>
        {email ? (
          <a
            href={`mailto:${email}`}
            className="font-mono text-[#1E5631] transition hover:text-[#164225] hover:underline"
          >
            {email}
          </a>
        ) : (
          <span className="font-sans text-[#52665A]">Periode Januari 2027</span>
        )}
      </div>
    </footer>
  );
}
