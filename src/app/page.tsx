import { CopyButton } from "@/components/CopyButton";
import { Faq } from "@/components/Faq";
import { FlagIndex } from "@/components/FlagIndex";
import { Nav } from "@/components/Nav";
import { flagFileSize } from "@/lib/fileSize";
import { FLAGS_JSON_URL, GITHUB, ISSUES_URL, REGIONS, SITE, counts, flagUrl, flags, total } from "@/lib/flags";

const STRIP = ["FR", "BR", "KR", "NG", "SE", "MX", "IN", "ZA"];

const B = ({ children }: { children: React.ReactNode }) => <span className="ink">{children}</span>;
const Code = ({ children }: { children: React.ReactNode }) => <code>{children}</code>;

function Flag({ code, className }: { code: string; className?: string }) {
  // Plain <img>: the whole point of the site is that a URL is enough.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={flagUrl(code)} alt="" />;
}

const SNIPPETS = [
  {
    label: "HTML",
    flag: "FR",
    text: `<img src="${SITE}/FR" alt="France">`,
    code: <>&lt;img src=&quot;{SITE}/<B>FR</B>&quot; alt=&quot;France&quot;&gt;</>,
  },
  {
    label: "React",
    flag: "KR",
    text: `<img src={\`${SITE}/\${code}\`} />`,
    code: <>&lt;img src=&#123;`{SITE}/$&#123;<B>code</B>&#125;`&#125; /&gt;</>,
  },
  {
    label: "CSS",
    flag: "SE",
    text: `background-image: url(${SITE}/SE);`,
    code: <>background-image: url({SITE}/<B>SE</B>);</>,
  },
  {
    label: "Markdown",
    flag: "BR",
    text: `![Brazil](${SITE}/BR)`,
    code: <>![Brazil]({SITE}/<B>BR</B>)</>,
  },
];

const JSON_SAMPLE = `{
  "US": {
    "name": "United States",
    "officialName": "United States of America",
    "type": "country",
    "region": "Americas"
  },
  "GB-SCT": {
    "name": "Scotland",
    "officialName": "Scotland",
    "type": "subdivision",
    "region": "Europe",
    "parent": "GB"
  }
}`;

/** Darkens the keys' values and the two flag codes, as in the design. */
function JsonSample() {
  const parts = JSON_SAMPLE.split(/("(?:US|GB-SCT)"(?=: \{)|(?<=: )"[^"]*")/g);
  return (
    <pre className="json">
      {parts.map((p, i) => (i % 2 ? <B key={i}>{p}</B> : p))}
    </pre>
  );
}

export default function Home() {
  const coverage = [
    { label: "Countries", n: counts.countries, text: "Every ISO 3166-1 code, territories included." },
    { label: "Subdivisions", n: counts.subdivisions, text: "England, Scotland, Wales, Catalonia and more." },
    { label: "Organisations", n: counts.organizations, text: "EU, UN, Arab League, EAC and CEFTA." },
    { label: "Other codes", n: counts.other, text: "Kosovo, Canary Islands, Diego Garcia, Clipperton." },
    { label: "Placeholder", n: counts.placeholder, text: <><Code>XX</Code>, for when you don&apos;t know the flag.</> },
  ];

  const specs = [
    { label: "Format", text: "SVG. Sharp at 16px or 1600px." },
    {
      label: "Codes",
      text: <>ISO 3166-1 alpha-2 for countries (<Code>/US</Code>), ISO 3166-2 for subdivisions (<Code>/GB-SCT</Code>). Capitals only.</>,
    },
    { label: "File size", text: "Typically under 1 kB. Flags with detailed coats of arms are larger, up to about 180 kB." },
    { label: "Errors", text: <>Unknown or lowercase codes return <Code>404</Code>.</> },
    { label: "Caching", text: "Served through Cloudflare, with an ETag on every flag." },
    { label: "Price", text: "Free. No key, no sign-up." },
  ];

  const faq = [
    {
      q: "Which codes are supported?",
      a: (
        <>
          All {counts.countries} ISO 3166-1 country codes, plus Kosovo (XK), {counts.subdivisions} subdivisions such as
          Scotland (GB-SCT) and Catalonia (ES-CT), {counts.organizations} organisations such as the EU and UN, and an XX
          placeholder. {total} in total, all listed in flags.json.
        </>
      ),
    },
    {
      q: "Why does /us return a 404?",
      a: (
        <>
          Codes are case-sensitive and always in capitals, so <Code>/US</Code> works and <Code>/us</Code> doesn&apos;t.
          Uppercase the code before you build the URL.
        </>
      ),
    },
    {
      q: "Can I use these in commercial projects?",
      a: (
        <>
          Yes. The service is free for any project, commercial or not. Some countries have their own rules about how
          their flag may be displayed, so check those if it matters for your use.
        </>
      ),
    },
    {
      q: "Can I self-host the flags?",
      a: (
        <>
          Yes. Every SVG is in the <a href={GITHUB} target="_blank" rel="noreferrer">worldflags-source</a> repository on GitHub, alongside flags.json.
          Clone it and serve the files from your own domain.
        </>
      ),
    },
    {
      q: "A flag looks wrong. How do I report it?",
      a: (
        <>
          <a href={ISSUES_URL} target="_blank" rel="noreferrer">Open an issue on GitHub</a> with the flag&apos;s code and what looks off.
        </>
      ),
    },
  ];

  return (
    <div className="page" id="top">
      <Nav github={GITHUB} />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <h1>Every flag,<br />one URL away.</h1>
            <p className="lede">
              Crisp SVG flags for all {counts.countries} countries and territories, plus places like Scotland and groups
              like the EU. No API key, no package, no build step.
            </p>
            <div className="url-group">
              <div className="url-bar">
                <span className="url"><span className="muted">{SITE}/</span>JP</span>
                <CopyButton text={flagUrl("JP")} className="pill pill-solid pill-40" />
              </div>
              <p className="url-note">
                Use capitals. <Code>/JP</Code> and <Code>/JP.svg</Code> both work; <Code>/jp</Code> returns 404.
              </p>
            </div>
          </div>
          <figure className="hero-flag">
            <Flag code="JP" />
            <figcaption>
              <span>Japan</span>
              <span className="mono muted">JP · 3:2 · {flagFileSize("JP")}</span>
            </figcaption>
          </figure>
        </section>

        <div className="strip">
          <div className="strip-flags">
            {STRIP.map((c) => <Flag key={c} code={c} />)}
            <span className="strip-more">
              + <span className="n-wide">{total - STRIP.length}</span>
              <span className="n-mobile">{total - STRIP.length + 2}</span> more
            </span>
          </div>
          <p>{total} flags · ISO 3166 codes · SVG</p>
        </div>

        <section className="section split" id="usage">
          <div className="intro">
            <p className="eyebrow">01 — Usage</p>
            <h2>Works anywhere a link does.</h2>
            <p className="body">
              Nothing to install. Put a code on the end of the URL, in capitals. Adding .svg is optional.
            </p>
          </div>
          <div className="rows">
            {SNIPPETS.map((s) => (
              <div className="snippet" key={s.label}>
                <span className="snippet-label">{s.label}</span>
                <code className="snippet-code">{s.code}</code>
                <span className="snippet-flag"><Flag code={s.flag} /></span>
                <CopyButton text={s.text} className="snippet-copy" />
              </div>
            ))}
          </div>
        </section>

        <section className="section index" id="index">
          <FlagIndex flags={flags} regions={REGIONS} site={SITE} github={GITHUB} />
        </section>

        <section className="section split" id="data">
          <div className="intro">
            <p className="eyebrow">03 — Data</p>
            <h2>Names and regions, in one file.</h2>
            <p className="body">
              flags.json lists every code with its short name, official name, type and region. Use it to build country
              pickers, search or region filters.
            </p>
            <p className="intro-link"><a className="text-link strong" href={FLAGS_JSON_URL} target="_blank" rel="noreferrer">View flags.json on GitHub</a></p>
          </div>
          <div className="data-detail">
            <div className="rows">
              <div className="json-head">
                <span className="mono muted">flags.json</span>
                <CopyButton text={JSON_SAMPLE} className="snippet-copy" />
              </div>
              <JsonSample />
            </div>
            <dl className="rows">
              {coverage.map((c) => (
                <div className="coverage" key={c.label}>
                  <dt>{c.label}</dt>
                  <dd className="coverage-n">{c.n}</dd>
                  <dd className="coverage-text">{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section split" id="specs">
          <div className="intro">
            <p className="eyebrow">04 — Specs</p>
            <h2>Plain SVGs.</h2>
          </div>
          <dl className="rows">
            {specs.map((s) => (
              <div className="spec" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="section split" id="questions">
          <div className="intro">
            <p className="eyebrow">05 — Questions</p>
            <h2>Fair questions.</h2>
          </div>
          <Faq items={faq} />
        </section>

        <section className="closing">
          <p className="closing-url" aria-label="worldflags.io slash any code">
            worldflags.io/<span className="blank">__</span>
          </p>
          <div className="closing-row">
            <p className="lede">Fill in the blank with any country code and you&apos;ll get its flag.</p>
            <div className="closing-actions">
              <a className="pill pill-solid pill-52" href="#index">Browse all flags</a>
              <a className="pill pill-outline pill-52" href={GITHUB} target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="footer-mark">worldflags.io</span>
        <nav className="footer-links" aria-label="Footer">
          <a href="#index">Browse</a>
          <a href="#usage">Docs</a>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={ISSUES_URL} target="_blank" rel="noreferrer">Report a flag</a>
        </nav>
        <div className="footer-right">
          <span className="powered">
            Powered by{" "}
            <a href="https://www.linkedin.com/company/nutrl/home/" target="_blank" rel="noreferrer">
              <span>Nutrl</span>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M4 2.5h5.5V8M9.5 2.5L3 9" fill="none" stroke="#0A0A0A" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
