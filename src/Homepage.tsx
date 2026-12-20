import profileImage from './assets/recent-me.jpeg';
import MenuBar from './MenuBar';
import brownianSlateSeed1 from './assets/brownian-slate-seed1.png';
import { ChevronDown, Code2, FileText, GraduationCap, Mail, Sigma, Waves } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './home.css';

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const positions = [
  {
    when: '09/2026 – present',
    what: 'Research Fellow, Inria Sophia Antipolis (CALISTO)',
    detail: 'Stochastic models of particles and fibres in turbulent flows, with physicists; with Mireille Bossy.',
  },
  {
    when: '12/2024 – 08/2026',
    what: 'Research Fellow in Stochastic Analysis, University of Leeds (UK)',
    detail: 'Stability of stochastic systems with memory; with Konstantinos Dareiotis and Khoa Lê.',
  },
  {
    when: '2021 – 2024',
    what: 'PhD in Applied Mathematics, Université Paris-Saclay',
    detail: 'Simulation and long-time behaviour of singular stochastic systems; with Ludovic Goudenège and Alexandre Richard.',
  },
  {
    when: '2019 – 2021',
    what: 'Research internships: Osaka University (Japan), University of Alberta (Canada)',
    detail: 'Risk-averse machine learning; statistical estimation for fractional models.',
  },
  {
    when: '2017 – 2021',
    what: 'Engineering degree, CentraleSupélec · M2 Probability & Statistics, Paris-Saclay',
    detail: '',
  },
];

const selectedPubs = [
  {
    title: 'Uniform pathwise stability of additive singular SDEs driven by fractional Brownian motion',
    venue: 'Stochastic Processes and their Applications, 2026 · with K. Dareiotis, K. Lê',
    url: 'https://www.sciencedirect.com/science/article/pii/S0304414926001924',
  },
  {
    title: 'Numerical approximation of the stochastic heat equation with a distributional reaction term',
    venue: 'IMA Journal of Numerical Analysis, 2026 · with L. Goudenège, A. Richard',
    url: 'https://academic.oup.com/imajna/advance-article-abstract/doi/10.1093/imanum/drag007/8660381',
  },
  {
    title: 'Numerical approximation of SDEs with fractional noise and distributional drift',
    venue: 'Stochastic Processes and their Applications, 2025 · with L. Goudenège, A. Richard',
    url: 'https://www.sciencedirect.com/science/article/abs/pii/S0304414924002412',
  },
  {
    title: 'Spectral risk-based learning using unbounded losses',
    venue: 'AISTATS 2022 (PMLR 151) · with M. Holland',
    url: 'https://proceedings.mlr.press/v151/holland22a/holland22a.pdf',
  },
];

const builtProjects = [
  {
    title: 'Maze of Might',
    meta: 'React · TypeScript · WebSockets · Cloudflare · Firebase · Electron',
    text: 'Fantasy strategy board game, designed and built solo: rules, story, game logic and real-time online multiplayer.',
    url: 'https://mazeofmight.com',
    cta: 'Visit mazeofmight.com →',
  },
  {
    title: 'Hana Bella Spa',
    meta: 'React · TypeScript · Firebase · Vercel · Google APIs · React Native',
    text: 'Website and booking platform for a beauty spa: online booking synced with Google Calendar, gift cards by email, admin dashboard and a companion mobile app.',
    url: 'https://www.hanabellaspa.pro/',
    cta: 'Visit the site →',
  },
  {
    title: 'NerdUncover',
    meta: 'React Native · Expo · Firebase · Android',
    text: 'Social deduction party game themed on anime and pop culture, in English and French, built on a curated database of character pairs. Published on Google Play.',
    url: 'https://play.google.com/store/apps/details?id=com.elmehdiharess.nerduncover',
    cta: 'Google Play →',
  },
];

const collaborators: { name: string; where: string; url?: string }[] = [
  { name: 'Mireille Bossy', where: 'Inria, Université Côte d’Azur', url: 'https://www-sop.inria.fr/members/Mireille.Bossy/' },
  { name: 'Héctor Olivero', where: 'Universidad de Valparaíso' },
  { name: 'Kerlyns Martínez', where: 'Universidad de Concepción' },
  { name: 'Konstantinos Dareiotis', where: 'University of Leeds', url: 'https://scholar.google.com/citations?user=fGuEdkYAAAAJ&hl=en' },
  { name: 'Khoa Lê', where: 'University of Leeds', url: 'https://scholar.google.com/citations?user=q8MQahcAAAAJ&hl=en' },
  { name: 'Ludovic Goudenège', where: 'CNRS, Université d’Évry', url: 'https://goudenege.perso.math.cnrs.fr/output/' },
  { name: 'Alexandre Richard', where: 'CNRS, Paris-Saclay', url: 'https://arichard.perso.math.cnrs.fr' },
  { name: 'Matthew Holland', where: 'Kansai University', url: 'https://feedbackward.com' },
  { name: 'Yaozhong Hu', where: 'University of Alberta', url: 'https://sites.ualberta.ca/~yaozhong/' },
  { name: 'Jonathan Naffrichoux', where: 'Université de Pau', url: 'https://theses.fr/s403238' },
];

const LINKEDIN = 'https://www.linkedin.com/in/el-mehdi-haress-67750b3aa/';
const EMAIL = 'el-mehdi.haress@inria.fr';

const CvMenu = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div className="home-cv" ref={ref}>
      <button type="button" className="home-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <FileText size={16} /> CV <ChevronDown size={14} />
      </button>
      {open && (
        <div className="home-cv-menu" role="menu">
          <a role="menuitem" href="/cv/CV_El_Mehdi_Haress_Research.pdf" {...ext} onClick={() => setOpen(false)}>
            <strong>Full CV</strong>
            <span>Research, publications, talks and teaching</span>
          </a>
          <a role="menuitem" href="/cv/CV_El_Mehdi_Haress_Industry.pdf" {...ext} onClick={() => setOpen(false)}>
            <strong>Short CV</strong>
            <span>Two-page summary of experience and skills</span>
          </a>
        </div>
      )}
    </div>
  );
};

const Homepage = () => {
  return (
    <div
      className="home-page"
      style={{
        backgroundColor: '#f8f9fb',
        backgroundImage: `linear-gradient(rgba(248, 249, 251, 0.9), rgba(248, 249, 251, 0.9)), url(${brownianSlateSeed1})`,
      }}
    >
      <MenuBar />

      <header
        className="page-banner home-hero"
        style={{
          width: '100%',
          backgroundColor: '#3880b9',
          borderTop: '2px solid #2e5c8a',
          borderBottom: '2px solid #2e5c8a',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        }}
      >
        <img src={profileImage} alt="El Mehdi Haress" />
        <div>
          <h1>El Mehdi Haress</h1>
          <p className="home-role">Applied mathematician · Research Fellow at Inria</p>
          <p className="home-place">Stochastic modelling, simulation and data · France</p>
        </div>
      </header>

      <main className="home-wrap">
        <p className="home-pitch">
          I build stochastic models of complex systems such as turbulent flows, particles carried by the wind and signals
          with memory, turn them into simulation and estimation code, and check them against data. Alongside research, I
          enjoy designing and shipping web and mobile apps.
        </p>

        <div className="home-actions">
          <a className="home-btn primary" href={`mailto:${EMAIL}`}>
            <Mail size={16} /> Contact me
          </a>
          <CvMenu />
          <a className="home-btn" href={LINKEDIN} {...ext}>
            <LinkedinIcon /> LinkedIn
          </a>
          <a className="home-btn" href="https://scholar.google.com/citations?user=D13FK0EAAAAJ&hl=en" {...ext}>
            <GraduationCap size={16} /> Scholar
          </a>
          <a className="home-btn" href="https://github.com/ElMehdiHaress" {...ext}>
            <GithubIcon /> GitHub
          </a>
        </div>


        <section className="home-section">
          <h2>What I do</h2>
          <div className="home-cards">
            <div className="home-card">
              <h3><Waves size={20} /> Stochastic modelling</h3>
              <p>
                Models of particles and fibres carried by turbulent flows, and of systems driven by noise with memory
                (fractional Brownian motion). Applications to particle resuspension, including nuclear-safety data,
                and fibre-laden flows, in collaboration with experimental physicists.
              </p>
            </div>
            <div className="home-card">
              <h3><Sigma size={20} /> Simulation, statistics & ML</h3>
              <p>
                Numerical schemes with proven error guarantees, Monte Carlo simulation, parameter estimation and
                calibration from discrete data, and risk-aware learning under heavy tails (CVaR, spectral risk),
                with open-source Python code.
              </p>
            </div>
            <div className="home-card">
              <h3><Code2 size={20} /> Software products</h3>
              <p>
                End-to-end web and mobile apps: a real-time multiplayer game, a booking platform for a business and a
                published Android app. TypeScript, React, React Native, Node.js, Firebase, serverless.
              </p>
            </div>
          </div>
        </section>

        <section className="home-section home-two-col">
          <div>
            <h2>Experience & education</h2>
            <ul className="home-timeline">
              {positions.map((p) => (
                <li key={p.when}>
                  <span className="when">{p.when}</span>
                  <span className="what">{p.what}</span>
                  {p.detail && <p style={{ margin: '2px 0 0' }}>{p.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Selected publications</h2>
            <ul className="home-pubs">
              {selectedPubs.map((p) => (
                <li key={p.title}>
                  <a href={p.url} {...ext}>{p.title}</a>
                  <span className="venue">{p.venue}</span>
                </li>
              ))}
            </ul>
            <Link className="home-more" to="/publications">All publications →</Link>
            <br />
            <Link className="home-more" to="/research-intro">My research, explained simply →</Link>
          </div>
        </section>

        <section className="home-section">
          <h2>Things I've built</h2>
          <div className="home-cards">
            {builtProjects.map((p) => (
              <div className="home-card" key={p.title}>
                <h3>{p.title}</h3>
                <span className="home-card-meta">{p.meta}</span>
                <p>{p.text}</p>
                <a className="home-card-link" href={p.url} {...ext}>{p.cta}</a>
              </div>
            ))}
          </div>
          <p className="home-soon">
            <strong>Coming soon:</strong> FirstRun, a running app that coaches beginners to their first 5K, and TellBill, an
            expense tracker you simply talk to. Both are built but not shipped yet.
          </p>
          <Link className="home-more" to="/projects">Research code and other projects →</Link>
        </section>

        <section className="home-section">
          <h2>Skills</h2>
          <dl className="home-skills">
            <dt>Modelling</dt>
            <dd>Stochastic processes, SDEs and SPDEs, Monte Carlo, numerical schemes with error guarantees, time series with memory, risk measures, Malliavin calculus.</dd>
            <dt>Data & ML</dt>
            <dd>Parameter estimation and calibration, statistical inference, robust and risk-averse learning, gradient-based optimisation.</dd>
            <dt>Programming</dt>
            <dd>Python (NumPy, SciPy), MATLAB, R, TypeScript/JavaScript, React, React Native, Node.js, Firebase, Git, LaTeX.</dd>
            <dt>Teaching & people</dt>
            <dd>University lectures and tutorials, supervision of master students, organisation of workshops and conferences.</dd>
            <dt>Languages</dt>
            <dd>French (bilingual), English (fluent), Japanese (beginner).</dd>
          </dl>
        </section>

        <section className="home-section">
          <h2>Collaborators</h2>
          <div className="home-collabs">
            {collaborators.map((c) => (
              <div key={c.name}>
                {c.url ? <a href={c.url} {...ext}>{c.name}</a> : <strong>{c.name}</strong>}{' '}
                <span>({c.where})</span>
              </div>
            ))}
          </div>
        </section>

        <section className="home-section" style={{ textAlign: 'center' }}>
          <h2>Contact</h2>
          <p style={{ fontSize: 16 }}>
            Open to work in modelling, simulation and data science.
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {' · '}
            <a href={LINKEDIN} {...ext}>LinkedIn</a>
          </p>
        </section>
      </main>
    </div>
  );
};

export default Homepage;
