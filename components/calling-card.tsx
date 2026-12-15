import { ThemeToggle } from '@/components/theme-toggle'

const LANGUAGES = ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Solidity']
const GITHUB_URL = 'https://github.com/0xalgostech'

export function CallingCard() {
  return (
    <main className="relative flex w-full max-w-[480px] flex-col gap-6 rounded-xl border-t-[6px] border-primary bg-card px-8 pt-9 pb-8 text-card-foreground shadow-card">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <header className="flex flex-col pr-10">
        <h1 className="font-mono text-[clamp(28px,7vw,36px)] font-semibold tracking-tight text-brand-text">
          0xalgostech
        </h1>
        <p className="mt-0.5 text-[15px] font-medium text-muted-foreground">Now on GitHub</p>
        <p className="mt-3 text-[17px] leading-relaxed text-pretty">
          I publish software projects on GitHub.
        </p>
      </header>

      <section aria-label="About">
        <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">
          The public profile has projects in these languages, including{' '}
          <code className="font-mono text-sm text-foreground">finn-banking-platform</code>.
        </p>
      </section>

      <ul aria-label="Languages" className="flex flex-wrap gap-2">
        {LANGUAGES.map((language) => (
          <li
            key={language}
            className="rounded-full border px-2.5 py-1 font-mono text-[13px] text-muted-foreground"
          >
            {language}
          </li>
        ))}
      </ul>

      <section aria-label="How to reach me" className="flex flex-col gap-2 border-t pt-5">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">How to reach me</span>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-3 font-mono text-sm break-all text-primary-foreground transition hover:brightness-110 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground"
        >
          github.com/0xalgostech
        </a>
      </section>
    </main>
  )
}
