export default function SectionHeading({ eyebrow, title, description }) {
  return (<div className="max-w-2xl">{eyebrow && <p className="text-xs font-bold uppercase tracking-widest text-tomato">{eyebrow}</p>}<h2 className="section-title mt-3">{title}</h2>{description && <p className="mt-3 text-charcoal/65">{description}</p>}</div>)
}
