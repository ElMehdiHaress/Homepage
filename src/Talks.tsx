import { useState } from 'react';
import PageShell, { ext } from './components/PageShell';

type Kind = 'invited' | 'seminar' | 'contributed' | 'poster';

interface Talk {
  date: string; // MM/YYYY
  event: string;
  place: string;
  kind: Kind;
  url?: string;
  title?: string;
}

const kindLabels: Record<Kind, string> = {
  invited: 'Invited talk',
  seminar: 'Seminar',
  contributed: 'Contributed talk',
  poster: 'Poster',
};

const SLIDES = 'https://drive.google.com/drive/folders/163cXtYFTNoGqRiKSQYpnL68oSywI6IW4?usp=share_link';

const talks: Talk[] = [
  { date: '01/2027', kind: 'seminar', event: 'Séminaire de Probabilités et Statistique', place: 'Laboratoire J.-A. Dieudonné, Université Côte d’Azur, Nice', url: 'https://math.univ-cotedazur.fr/laboratoire/seminaires/s%C3%A9minaires-de-l%C3%A9quipe-probabilit%C3%A9s-statistiques' },
  { date: '12/2026', kind: 'invited', event: 'Jornada Franco Chilena de Estadística', place: 'Universidad de Valparaíso, Chile', url: 'https://mathamsud-stand-up.uv.cl/workshop' },
  { date: '12/2026', kind: 'seminar', event: 'Chilean Probability Seminar', place: 'CMM, Universidad de Chile, Santiago', url: 'https://www.cmm.uchile.cl/events/chilean-probability-seminar/' },
  { date: '09/2026', kind: 'seminar', event: 'CALISTO team seminar', place: 'Inria, Université Côte d’Azur' },
  { date: '03/2026', kind: 'seminar', event: 'Probability Seminar', place: 'University of Warwick, UK', url: 'https://warwick.ac.uk/fac/sci/maths/research/events/seminars/areas/stochastic/' },
  { date: '12/2025', kind: 'invited', event: 'Mesures de Gibbs, turbulence d’onde et EDP stochastiques', place: 'Université d’Évry', url: 'https://indico.math.cnrs.fr/event/15230/', title: 'Singular and dissipative stochastic differential equations' },
  { date: '12/2025', kind: 'seminar', event: 'Séminaire d’analyse numérique', place: 'IRMAR, Université de Rennes', url: 'https://irmar.univ-rennes.fr/seminaire-analyse-numerique-et-modelisation', title: 'Singular and dissipative stochastic differential equations' },
  { date: '11/2025', kind: 'invited', event: 'Journées PASTA', place: 'Inria Nancy – Grand Est', url: 'https://team.inria.fr/pasta/fr/', title: 'Singular and dissipative S(P)DEs' },
  { date: '05/2025', kind: 'contributed', event: 'Moroccan–Swedish Conference on Stochastic Analysis', place: 'Marrakech, Morocco', url: 'https://moscsa2025.com', title: 'Long-time behaviour of singular SDEs and SPDEs' },
  { date: '04/2025', kind: 'contributed', event: 'Workshop on Regularisation by Noise', place: 'TU Wien, Austria', url: 'http://regbynoise2025.conf.tuwien.ac.at/', title: 'Long-time behaviour of SPDEs and SDEs' },
  { date: '10/2024', kind: 'seminar', event: 'Probability Seminar', place: 'University of Leeds, UK', url: 'https://mathsseminars.leeds.ac.uk/seminarseries/probability/' },
  { date: '05/2024', kind: 'invited', event: 'Les probabilités de demain', place: 'Institut Henri Poincaré, Paris', url: 'https://indico.math.cnrs.fr/event/11805/', title: 'Numerical approximation of the stochastic heat equation with distributional drift: towards an invariant measure' },
  { date: '05/2024', kind: 'contributed', event: 'SPDEvent 2024', place: 'Bielefeld University, Germany', url: 'https://www.uni-bielefeld.de/fakultaeten/mathematik/ag/hofmanova/conferences-and-workshops/spdevent-2024/', title: 'Numerical approximation of the stochastic heat equation with distributional drift: towards an invariant measure' },
  { date: '03/2024', kind: 'poster', event: 'Stochastic Dynamics and Stochastic Equations', place: 'EPFL, Lausanne, Switzerland', url: 'https://bernoulli.epfl.ch/programs/workshop-on-stochastic-dynamics-and-stochastic-equations/', title: 'Numerical approximation of SDEs with distributional drift' },
  { date: '10/2023', kind: 'contributed', event: 'Colloque Jeunes Probabilistes et Statisticiens', place: 'Île d’Oléron', url: 'https://jps-2023.sciencesconf.org/', title: 'Numerical approximation of SDEs and SPDEs with distributional drift' },
  { date: '06/2023', kind: 'contributed', event: 'GDR TRAG – Trajectoires rugueuses', place: 'Université Paris Dauphine', url: 'https://trag2023.sciencesconf.org/', title: 'Tamed-Euler scheme for SDEs and SPDEs with distributional drift' },
  { date: '06/2023', kind: 'poster', event: 'International Conference on Malliavin Calculus and Related Topics', place: 'University of Luxembourg', url: 'https://math.uni.lu/icmcrt/', title: 'Tamed-Euler scheme for SDEs with distributional drift' },
  { date: '02/2023', kind: 'poster', event: 'Numerical Analysis of Stochastic PDEs (NASPDE)', place: 'Eindhoven University of Technology, Netherlands', title: 'Tamed-Euler scheme for SDEs with distributional drift' },
  { date: '09/2022', kind: 'invited', event: 'Congrès des jeunes chercheuses et chercheurs en mathématiques et applications', place: 'Calais', url: 'https://lmpa.univ-littoral.fr/conferences/jcm2022/CJC-MA-2022.html', title: 'Numerical approximation of SDEs with distributional drift' },
  { date: '09/2022', kind: 'contributed', event: 'SPDEvent 2022', place: 'Bielefeld University, Germany', url: 'https://www.uni-bielefeld.de/fakultaeten/mathematik/ag/hofmanova/conferences-and-workshops/spdevent-2022-1/', title: 'Numerical approximation of SDEs with distributional drift' },
  { date: '11/2021', kind: 'poster', event: 'Numerical Analysis of Stochastic PDEs', place: 'CIRM, Marseille', url: 'https://conferences.cirm-math.fr/2408.html', title: 'Estimation of several parameters in discretely-observed SDEs with additive fractional noise' },
  { date: '04/2021', kind: 'poster', event: 'AISTATS 2021', place: 'Online', url: 'https://virtual.aistats.org/virtual/2021/poster/1611', title: 'Learning with risk-averse feedback under potentially heavy tails' },
];

const TODAY = new Date();
const isUpcoming = (date: string) => {
  const [m, y] = date.split('/').map(Number);
  return y > TODAY.getFullYear() || (y === TODAY.getFullYear() && m > TODAY.getMonth() + 1);
};

const years = Array.from(new Set(talks.map((t) => t.date.split('/')[1])));

const Talks = () => {
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const shown = talks.filter((t) => kind === 'all' || t.kind === kind);

  return (
    <PageShell
      title="Talks"
      subtitle={
        <>
          Conferences, seminars and posters, most recent first.{' '}
          <a className="pg-hero-link" href={SLIDES} {...ext}>Slides are available here.</a>
        </>
      }
    >
      <div className="pg-filters" role="group" aria-label="Filter by type">
        <button className="pg-chip" aria-pressed={kind === 'all'} onClick={() => setKind('all')}>All</button>
        {(Object.keys(kindLabels) as Kind[]).map((k) => (
          <button key={k} className="pg-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {kindLabels[k]}s
          </button>
        ))}
      </div>

      {years.map((year) => {
        const list = shown.filter((t) => t.date.endsWith(year));
        if (!list.length) return null;
        return (
          <section className="home-section" key={year}>
            <h2>{year}</h2>
            <ul className="pg-list">
              {list.map((t) => (
                <li className="pg-item" key={t.date + t.event}>
                  <span className="pg-when">{t.date}</span>
                  <div>
                    {t.url ? (
                      <a className="pg-title" href={t.url} {...ext}>{t.event}</a>
                    ) : (
                      <span className="pg-title">{t.event}</span>
                    )}
                    <span className="pg-meta">{t.place}</span>
                    {t.title && <span className="pg-meta"><em>“{t.title}”</em></span>}
                    <div className="pg-row">
                      <span className={`pg-tag${t.kind === 'poster' ? ' muted' : ''}`}>{kindLabels[t.kind]}</span>
                      {isUpcoming(t.date) && <span className="pg-tag soon">Upcoming</span>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="home-section">
        <h2>Schools</h2>
        <ul className="pg-list">
          <li className="pg-item">
            <span className="pg-when">07/2025</span>
            <div>
              <a className="pg-title" href="https://warwick.ac.uk/fac/sci/statistics/news/patw_summer_school/" {...ext}>
                P@W Summer School: Recent Trends in Probability and Statistics
              </a>
              <span className="pg-meta">University of Warwick, UK</span>
            </div>
          </li>
        </ul>
      </section>
    </PageShell>
  );
};

export default Talks;
