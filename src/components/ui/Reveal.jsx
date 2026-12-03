import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/** Fades + lifts its children in when scrolled into view. */
export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  );
};

/**
 * Splits text into words that slide up from behind a mask.
 * Pass `animate` to trigger immediately (e.g. hero) instead of on scroll.
 */
export const SplitWords = ({ text, className = "", delay = 0, stagger = 0.06, animate, instant = false }) => {
  const words = text.split(" ");
  const trigger = animate === undefined ? { whileInView: "show", viewport: { once: true, margin: "-10% 0px" } } : { animate: animate ? "show" : "hidden" };

  return (
    <motion.span
      className={className}
      // `instant`: start fully visible (used when the intro covers the hero, so the
      // headline is painted on the first frame and counts for Largest Contentful Paint)
      initial={instant ? "show" : "hidden"}
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top">
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1, ease } },
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

// The small label is part of the <h2>, so search engines read a descriptive
// heading ("About Rohitkumar Yadav …") rather than only the slogan.
export const SectionHeading = ({ index, eyebrow, title, accent, className = "" }) => (
  <h2 className={`flex flex-col gap-5 ${className}`}>
    <Reveal as="span" className="flex items-center gap-3">
      <span aria-hidden data-n={index} className="font-mono text-[0.6875rem] font-normal text-accent before:content-[attr(data-n)]" />
      <span aria-hidden className="h-px w-10 bg-line" />
      <span className="eyebrow font-normal">{eyebrow}</span>
    </Reveal>{" "}
    <span className="block text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[0.95] tracking-tightest">
      <SplitWords text={title} />
      {accent && (
        <>
          {" "}
          <SplitWords text={accent} className="serif-accent text-accent" delay={0.15} />
        </>
      )}
    </span>
  </h2>
);
