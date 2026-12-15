import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mb-7 max-w-3xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D7E0EB] bg-white px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#087EBC]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#16A6C7]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#172B4D] sm:text-4xl lg:text-[2.5rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-[1.7] text-[#526174] sm:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
