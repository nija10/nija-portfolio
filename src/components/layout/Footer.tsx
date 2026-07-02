import { footer, meta } from '../../data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-accent-magenta/10 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <span className="font-mono text-xs text-text-muted">{footer.text}</span>
        <a
          href={meta.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-text-muted transition-colors hover:text-accent-magenta"
        >
          {meta.site.replace(/^https?:\/\//, '')}
        </a>
      </div>
    </footer>
  );
}
