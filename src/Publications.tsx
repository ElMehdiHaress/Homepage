import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell, { ext } from './components/PageShell';

type Topic = 'singular' | 'numerical' | 'inference';
type Kind = 'preprint' | 'journal' | 'conference';

interface Pub {
  title: string;
  authors: string;
  venue: string;
  year: number;
  kind: Kind;
  topics: Topic[];
  url: string;
  summary: string;
}

const topicLabels: Record<Topic, string> = {
  singular: 'Singular & dissipative dynamics',
  numerical: 'Numerical approximation',
  inference: 'Statistics & learning',
};

const kindLabels: Record<Kind, string> = {
  preprint: 'Preprint',
  journal: 'Journal',
  conference: 'Conference',
};

const pubs: Pub[] = [
  {
    title: 'Regularising flows and singular fractional SDEs with superlinear dissipation',
    authors: 'K. Dareiotis, E. M. Haress, K. Lê',
    venue: 'arXiv:2610.23113',
    year: 2026,
    kind: 'preprint',
    topics: ['singular'],
    url: 'https://arxiv.org/abs/2610.23113',
    summary: 'Stability results for systems driven by noise with memory, extended to very strong restoring forces.',
  },
  {
    title: 'Uniform pathwise stability of additive singular SDEs driven by fractional Brownian motion',
    authors: 'K. Dareiotis, E. M. Haress, K. Lê',
    venue: 'Stochastic Processes and their Applications',
    year: 2026,
    kind: 'journal',
    topics: ['singular'],
    url: 'https://doi.org/10.1016/j.spa.2026.105060',
    summary: 'Systems driven by noise with memory stay stable under perturbations of their parameters, uniformly in time.',
  },
  {
    title: 'Numerical approximation of the stochastic heat equation with a distributional reaction term',
    authors: 'L. Goudenège, E. M. Haress, A. Richard',
    venue: 'IMA Journal of Numerical Analysis',
    year: 2026,
    kind: 'journal',
    topics: ['numerical', 'singular'],
    url: 'https://doi.org/10.1093/imanum/drag007',
    summary: 'A simulation scheme with a proven convergence rate for a stochastic PDE with a very irregular reaction term.',
  },
  {
    title: 'Numerical approximation of SDEs with fractional noise and distributional drift',
    authors: 'L. Goudenège, E. M. Haress, A. Richard',
    venue: 'Stochastic Processes and their Applications',
    year: 2025,
    kind: 'journal',
    topics: ['numerical', 'singular'],
    url: 'https://doi.org/10.1016/j.spa.2024.104533',
    summary: 'A simulation scheme with a proven convergence rate for systems pushed by very irregular forces.',
  },
  {
    title: 'Long-time Hurst regularity of fractional SDEs and their ergodic means',
    authors: 'E. M. Haress, A. Richard',
    venue: 'Journal of Theoretical Probability',
    year: 2024,
    kind: 'journal',
    topics: ['inference', 'singular'],
    url: 'https://doi.org/10.1007/s10959-024-01389-3',
    summary: 'How regular the long-time behaviour of systems with memory is, and what it implies for long-run averages.',
  },
  {
    title: 'Estimation of several parameters in discretely-observed stochastic differential equations with additive fractional noise',
    authors: 'E. M. Haress, A. Richard',
    venue: 'Statistical Inference for Stochastic Processes',
    year: 2024,
    kind: 'journal',
    topics: ['inference'],
    url: 'https://doi.org/10.1007/s11203-024-09311-8',
    summary: 'Recovering all the parameters of a system driven by noise with memory from discrete observations.',
  },
  {
    title: 'Spectral risk-based learning using unbounded losses',
    authors: 'M. Holland, E. M. Haress',
    venue: 'AISTATS 2022, PMLR 151',
    year: 2022,
    kind: 'conference',
    topics: ['inference'],
    url: 'https://proceedings.mlr.press/v151/holland22a.html',
    summary: 'Learning algorithms that control tail risk and stay reliable with unbounded, heavy-tailed losses.',
  },
  {
    title: 'Estimation of all parameters in the fractional Ornstein–Uhlenbeck model under discrete observations',
    authors: 'E. M. Haress, Y. Hu',
    venue: 'Statistical Inference for Stochastic Processes',
    year: 2021,
    kind: 'journal',
    topics: ['inference'],
    url: 'https://doi.org/10.1007/s11203-020-09235-z',
    summary: 'Estimators, with convergence rates, for a classic model of mean-reverting signals with memory.',
  },
  {
    title: 'Learning with risk-averse feedback under potentially heavy tails',
    authors: 'M. Holland, E. M. Haress',
    venue: 'AISTATS 2021, PMLR 130',
    year: 2021,
    kind: 'conference',
    topics: ['inference'],
    url: 'https://proceedings.mlr.press/v130/holland21b.html',
    summary: 'Optimising a risk-averse criterion (CVaR) reliably when the data are heavy-tailed.',
  },
];

const Authors = ({ text }: { text: string }) => {
  const parts = text.split('E. M. Haress');
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <strong style={{ color: '#1f2937' }}>E. M. Haress</strong>}
        </span>
      ))}
    </>
  );
};

const Publications = () => {
  const [topic, setTopic] = useState<Topic | 'all'>('all');
  const shown = useMemo(() => pubs.filter((p) => topic === 'all' || p.topics.includes(topic)), [topic]);

  return (
    <PageShell
      title="Publications"
      subtitle="Journal articles, machine-learning conference papers and preprints."
    >
      <div className="pg-filters" role="group" aria-label="Filter by topic">
        <button className="pg-chip" aria-pressed={topic === 'all'} onClick={() => setTopic('all')}>All</button>
        {(Object.keys(topicLabels) as Topic[]).map((t) => (
          <button key={t} className="pg-chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {topicLabels[t]}
          </button>
        ))}
      </div>

      {shown.length > 0 && (
        <section className="home-section">
          <h2 className="pg-h2">
            Published and submitted
            <small>
              <a href="https://scholar.google.com/citations?user=D13FK0EAAAAJ&hl=en" {...ext}>Google Scholar profile</a>
            </small>
          </h2>
          <ol className="pg-list">
            {shown.map((p) => (
              <li className="pg-item" key={p.title}>
                <span className="pg-when">{p.year}</span>
                <div>
                  <a className="pg-title" href={p.url} {...ext}>{p.title}</a>
                  <span className="pg-meta"><Authors text={p.authors} /> · <em>{p.venue}</em></span>
                  <span className="pg-meta">{p.summary}</span>
                  <div className="pg-row">
                    <span className={`pg-tag${p.kind === 'preprint' ? ' soon' : ''}`}>{kindLabels[p.kind]}</span>
                    {p.topics.map((t) => (
                      <span className="pg-tag muted" key={t}>{topicLabels[t]}</span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className="pg-note" style={{ marginTop: 10 }}>
            In probability papers, authors are listed alphabetically. In the two machine-learning papers, the order reflects contribution.
          </p>
        </section>
      )}


      <section className="home-section">
        <h2>PhD thesis</h2>
        <ul className="pg-list">
          <li className="pg-item">
            <span className="pg-when">2024</span>
            <div>
              <a className="pg-title" href="https://theses.hal.science/tel-05056625" {...ext}>
                Numerical approximation and long-time behaviour of some singular stochastic (partial) differential equations
              </a>
              <span className="pg-meta">Université Paris-Saclay · supervised by Ludovic Goudenège and Alexandre Richard</span>
            </div>
          </li>
        </ul>
        <Link className="home-more" to="/research-intro">What this research is about, explained simply →</Link>
      </section>
    </PageShell>
  );
};

export default Publications;
