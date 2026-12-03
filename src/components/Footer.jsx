import { navLinks, profile, socials } from "../constants";
import { useClock } from "../lib/hooks";
import { scrollToId } from "../lib/scroll";

const Footer = () => {
  const time = useClock(profile.timezone);

  return (
    <footer className="border-t border-line">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-3">
        <div>
          <p className="eyebrow mb-3">Local time</p>
          <p className="font-mono text-sm text-fg">
            {time} IST · {profile.location}
          </p>
        </div>
        <div>
          <p className="eyebrow mb-2">Menu</p>
          <ul className="text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(l.id);
                  }}
                  className="inline-flex min-h-[2rem] items-center text-muted transition-colors hover:text-fg"
                >
                  {l.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-2">Socials</p>
          <ul className="text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="me noreferrer" className="inline-flex min-h-[2rem] items-center text-muted transition-colors hover:text-fg">
                  {s.label} ↗
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-[2rem] items-center text-muted transition-colors hover:text-fg">
                Email ↗
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site overflow-hidden">
        {/* Purely decorative: drawn with CSS content so it is not treated as page text */}
        <div
          aria-hidden
          data-text={`${profile.firstName.toUpperCase()} YADAV`}
          className="select-none whitespace-nowrap text-center text-[min(14.5vw,13rem)] font-semibold leading-[0.8] tracking-tightest text-white/[0.04] before:content-[attr(data-text)]"
        />
      </div>

      <div className="container-site flex flex-col items-center justify-between gap-3 border-t border-line py-6 font-mono text-[0.6875rem] uppercase tracking-wider text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed & built by me</span>
        <button onClick={() => scrollToId("top")} className="-my-2 inline-flex min-h-[2rem] items-center py-2 transition-colors hover:text-accent">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
};

export default Footer;
