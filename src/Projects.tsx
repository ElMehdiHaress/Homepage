import { Link } from 'react-router-dom';
import PageShell, { ext } from './components/PageShell';
import { photoCount } from './photos';
import sirtaImg from './assets/projects/sirta.jpg';
import fibresImg from './assets/projects/fibres.jpg';
import resuspensionImg from './assets/projects/resuspension.jpg';
import mazeImg from './assets/projects/maze-of-might.jpg';
import hanaImg from './assets/projects/hana-bella-spa.jpg';
import nerdImg from './assets/projects/nerduncover.jpg';
import firstRunImg from './assets/projects/firstrun.jpg';
import tellBillImg from './assets/projects/tellbill.jpg';

interface ProjectCard {
  title: string;
  when: string;
  text: string;
  skills: string[];
  image: string;
  imageAlt: string;
  links?: { label: string; url: string }[];
}

const researchProjects: ProjectCard[] = [
  {
    title: 'SIRTA atmospheric data',
    when: '2026 – now',
    text: 'I supervise master-level engineering students (Polytech Nice Sophia) analysing wind and temperature time series from the SIRTA atmospheric observatory: data cleaning, statistical modelling and reproducible Python code.',
    skills: ['Time series', 'Statistics', 'Python', 'Git', 'Supervision'],
    image: sirtaImg,
    imageAlt: 'Time series paths in shades of blue',
  },
  {
    title: 'Fibres in turbulent flows',
    when: '2026 – now',
    text: 'Simple stochastic models for how small fibres move and rotate in turbulence, developed with physicists in Nice and compared with experiments. Also the topic of master projects I co-supervise in Chile.',
    skills: ['Stochastic modelling', 'Simulation', 'Fluid mechanics'],
    image: fibresImg,
    imageAlt: 'Curved fibres scattered on a dark background',
  },
  {
    title: 'Particle resuspension',
    when: '2026 – now',
    text: 'When does a flow lift particles off a surface? Stochastic models and parameter estimation from experimental data, with applications to air quality and safety.',
    skills: ['Statistical inference', 'Stochastic modelling', 'Data analysis'],
    image: resuspensionImg,
    imageAlt: 'Particles lifted from the ground along random paths',
  },
];

const builtProjects: ProjectCard[] = [
  {
    title: 'Maze of Might',
    when: 'In progress',
    text: 'Fantasy strategy board game I designed and built solo, from the rules and story to real-time online multiplayer.',
    skills: ['Game design', 'TypeScript', 'React', 'WebSockets', 'Firebase'],
    image: mazeImg,
    imageAlt: 'Maze of Might cover art',
    links: [{ label: 'mazeofmight.com', url: 'https://mazeofmight.com' }],
  },
  {
    title: 'Hana Bella Spa',
    when: 'Client project',
    text: 'Website, online booking synced with Google Calendar, gift cards and a companion mobile app for a beauty spa, from first brief to production.',
    skills: ['Full-stack', 'React', 'Firebase', 'React Native'],
    image: hanaImg,
    imageAlt: 'Hana Bella Beauty & Spa logo on a flower wall',
    links: [{ label: 'hanabellaspa.pro', url: 'https://www.hanabellaspa.pro' }],
  },
  {
    title: 'NerdUncover',
    when: 'Published',
    text: 'Anime-themed party game for Android, in English and French, built on a curated database of character pairs.',
    skills: ['React Native', 'Expo', 'Firebase', 'Mobile'],
    image: nerdImg,
    imageAlt: 'NerdUncover feature graphic',
    links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.elmehdiharess.nerduncover' }],
  },
  {
    title: 'FirstRun',
    when: 'Coming soon',
    text: 'Running app for beginners: a progressive walk–run plan up to a first 5K, adapted to your level, with voice coaching in your ear during each session. Not shipped yet.',
    skills: ['React Native', 'Expo', 'Firebase', 'Audio', 'Mobile'],
    image: firstRunImg,
    imageAlt: 'FirstRun app icon: a runner under an arc',
  },
  {
    title: 'TellBill',
    when: 'Coming soon',
    text: 'Expense tracker you talk to: say what you spent, speech recognition and a language model turn it into a categorised expense. Shared household budgets, in English and French. Not shipped yet.',
    skills: ['React Native', 'Expo', 'Firebase', 'OpenAI API', 'Mobile'],
    image: tellBillImg,
    imageAlt: 'TellBill app icon: a microphone with a dollar sign',
  },
];

const code = [
  {
    title: 'estimation-for-SDEs',
    text: 'Estimators for the drift, Hurst and diffusion parameters of additive fractional SDEs.',
    url: 'https://github.com/ElMehdiHaress/estimation-for-SDEs',
  },
  {
    title: 'ergodicfBm',
    text: 'Approximating Gibbs measures with fractional SDEs (with A. Mayorcas).',
    url: 'https://github.com/ElMehdiHaress/ergodicfBm',
  },
  {
    title: 'MalliavinRegression',
    text: 'Gradient-descent algorithms based on Malliavin calculus (with J. Samaran).',
    url: 'https://github.com/ElMehdiHaress/MalliavinRegression',
  },
  {
    title: 'Beyond-CVaR · Risk-averse-feedback',
    text: 'Code for the two AISTATS papers on risk-averse learning.',
    url: 'https://github.com/ElMehdiHaress/Beyond-CVaR',
    second: 'https://github.com/ElMehdiHaress/Risk-averse-feedback',
  },
];

const service = [
  {
    when: '09/2026',
    title: 'FRSSD 2026: Fractional, Rough and Singular Stochastic Dynamics',
    meta: 'University of Leeds · co-organiser with K. Dareiotis and K. Lê: website, speaker invitations and logistics.',
    url: 'https://conferences.leeds.ac.uk/frssd2026/',
  },
  {
    when: '09/2023',
    title: 'CJC-MA 2023: national congress of young researchers in mathematics',
    meta: 'Université Paris-Saclay · one of five organisers: funding, programme, research workshops and a careers roundtable.',
    url: 'https://cjcma2023.sciencesconf.org/',
  },
  {
    when: '2025',
    title: 'Editor of the CJC-MA 2023 proceedings',
    meta: 'ESAIM: Proceedings and Surveys, with four co-editors.',
  },
  {
    when: 'since 2026',
    title: 'Referee',
    meta: 'Stochastic Processes and their Applications; Journal of Computational and Applied Mathematics.',
  },
  {
    when: 'since 2026',
    title: 'Research networks',
    meta: 'ECOS Sud France–Chile project TIDE; COST Action STOCHASTICA.',
  },
];

const Card = ({ p }: { p: ProjectCard }) => (
  <article className="home-card">
    <img className="pg-card-img" src={p.image} alt={p.imageAlt} loading="lazy" />
    <div className="pg-card-top">
      <h3>{p.title}</h3>
      <span className={`pg-tag ${p.when === 'Coming soon' ? 'soon' : 'muted'}`}>{p.when}</span>
    </div>
    <p>{p.text}</p>
    <div className="pg-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {p.skills.map((s) => (
        <span className="pg-tag" key={s}>{s}</span>
      ))}
    </div>
    {p.links && (
      <div className="pg-links">
        {p.links.map((l) => (
          <a key={l.url} href={l.url} {...ext}>{l.label} →</a>
        ))}
      </div>
    )}
  </article>
);

const Projects = () => (
  <PageShell
    title="Projects"
    subtitle="Research projects at Inria, apps I have designed and shipped, open-source research code and community work."
  >
    <section className="home-section">
      <h2>Research projects</h2>
      <div className="home-cards">
        {researchProjects.map((p) => <Card p={p} key={p.title} />)}
      </div>
    </section>

    <section className="home-section">
      <h2>Things I've built</h2>
      <div className="home-cards">
        {builtProjects.map((p) => <Card p={p} key={p.title} />)}
      </div>
    </section>

    <section className="home-section">
      <h2 className="pg-h2">
        Research code
        <small><a href="https://github.com/ElMehdiHaress" {...ext}>GitHub profile</a></small>
      </h2>
      <div className="home-cards two">
        {code.map((c) => (
          <article className="home-card" key={c.title}>
            <h3 style={{ fontFamily: 'Consolas, "Courier New", monospace', fontSize: 16 }}>{c.title}</h3>
            <p>{c.text}</p>
            <div className="pg-links">
              <a href={c.url} {...ext}>View on GitHub →</a>
              {c.second && <a href={c.second} {...ext}>Second repository →</a>}
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="home-section">
      <h2>Organisation and service</h2>
      <ul className="pg-list">
        {service.map((s) => (
          <li className="pg-item" key={s.title}>
            <span className="pg-when">{s.when}</span>
            <div>
              {s.url ? (
                <a className="pg-title" href={s.url} {...ext}>{s.title}</a>
              ) : (
                <span className="pg-title">{s.title}</span>
              )}
              <span className="pg-meta">{s.meta}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="home-section">
      <h2>Outside work</h2>
      <div className="home-cards two">
        <article className="home-card">
          <h3>Photography</h3>
          <p>Long exposures, light and quiet moments from travels.</p>
          <div className="pg-links">
            <Link to="/photography">View the gallery{photoCount > 0 ? ` (${photoCount})` : ''} →</Link>
          </div>
        </article>
        <article className="home-card">
          <h3>Music and sketches</h3>
          <p>Lo-fi music and drawings.</p>
          <div className="pg-links">
            <a href="https://www.youtube.com/@sonosketchy" {...ext}>YouTube channel →</a>
          </div>
        </article>
      </div>
    </section>
  </PageShell>
);

export default Projects;
