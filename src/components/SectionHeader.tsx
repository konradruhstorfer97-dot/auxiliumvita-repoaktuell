type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  invert?: boolean;
};

export default function SectionHeader({ eyebrow, title, text, invert = false }: Props) {
  const eyebrowClass = invert ? 'text-emerald-300' : 'text-slate-500';
  const titleClass = invert ? 'text-white' : 'text-slate-900';
  const textClass = invert ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className="max-w-3xl">
      <div className={`text-sm font-medium uppercase tracking-[0.2em] ${eyebrowClass}`}>{eyebrow}</div>
      <h1 className={`mt-4 text-3xl font-semibold tracking-tight md:text-4xl ${titleClass}`}>{title}</h1>
      {text ? <p className={`mt-5 text-lg leading-8 ${textClass}`}>{text}</p> : null}
    </div>
  );
}
