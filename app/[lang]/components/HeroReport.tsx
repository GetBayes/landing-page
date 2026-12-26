import type { Dictionary } from "../dictionaries";

type HeroReportProps = {
  preview: Dictionary["heroPreview"];
};

// Excerpt of the fictional study on the sample-report page. The numbers must
// stay in step with content/topics/sample-report.ts. The interval is drawn to
// scale on a 0-15 point axis: 3.5 -> 23.3%, 7.4 -> 49.3%, 11.3 -> 75.3%.
export default function HeroReport({ preview }: HeroReportProps) {
  return (
    <figure className="w-full max-w-[440px] shrink-0 bg-white border border-border-dark rounded-lg shadow-sm p-6 md:p-7">
      <figcaption className="flex items-baseline justify-between gap-4 text-xs font-sans text-foreground-muted mb-5">
        <span>{preview.label}</span>
        <span>{preview.note}</span>
      </figcaption>

      <p className="font-serif font-semibold text-foreground mb-3">{preview.title}</p>
      <table className="w-full text-sm font-sans text-foreground border-y border-foreground">
        <thead>
          <tr className="border-b border-border-dark text-left">
            <th scope="col" className="py-2 font-medium">{preview.group}</th>
            <th scope="col" className="py-2 font-medium text-right italic">n</th>
            <th scope="col" className="py-2 font-medium text-right">{preview.mean}</th>
          </tr>
        </thead>
        <tbody>
          {preview.rows.map(([group, n, mean]) => (
            <tr key={group}>
              <td className="py-2">{group}</td>
              <td className="py-2 text-right tabular-nums">{n}</td>
              <td className="py-2 text-right tabular-nums">{mean}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-3 text-sm font-sans">
          <span className="text-foreground-muted">{preview.difference}</span>
          <span className="font-medium text-foreground tabular-nums whitespace-nowrap">
            {preview.estimate}
          </span>
        </div>
        <div className="relative h-10 mt-2 border-b border-border-dark" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 border-l border-dashed border-foreground-muted" />
          <span className="hero-interval absolute top-1/2 h-0.5 -translate-y-1/2 bg-foreground left-[23.3%] w-[52%]" />
          <span className="absolute top-1/2 left-[49.3%] w-3 h-3 -translate-x-1/2 -translate-y-1/2 bg-foreground" />
        </div>
        <div className="flex justify-between text-xs font-sans text-foreground-muted tabular-nums mt-1" aria-hidden="true">
          <span>0</span>
          <span>5</span>
          <span>10</span>
          <span>15</span>
        </div>
      </div>

      <p className="mt-5 text-sm font-sans font-medium text-foreground">{preview.stats}</p>
      <p className="mt-1 text-sm font-sans text-foreground-muted leading-relaxed">
        {preview.interpretation}
      </p>
    </figure>
  );
}
