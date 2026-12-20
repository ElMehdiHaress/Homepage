import PageShell, { ext } from './components/PageShell';

interface Course {
  when: string;
  course: string;
  kind: string;
  where: string;
  audience: string;
  upcoming?: boolean;
}

const courses: Course[] = [
  {
    when: '2027',
    course: 'Numerical Methods',
    kind: 'Lectures and tutorials · course leader',
    where: 'IUT, Université Côte d’Azur',
    audience: 'First-year BUT Informatique, work-study programme. Sole person in charge of the course.',
    upcoming: true,
  },
  {
    when: 'Sep–Oct 2026',
    course: 'Statistics',
    kind: 'Lectures',
    where: 'Université Côte d’Azur, Nice',
    audience: 'Second-year undergraduates in economics (L2).',
  },
  {
    when: 'Fall 2025',
    course: 'Stochastic Processes',
    kind: 'Problem-solving workshops',
    where: 'University of Leeds, UK',
    audience: 'Undergraduates, taught in English.',
  },
  {
    when: '2021–2024',
    course: 'Partial Differential Equations',
    kind: 'Tutorials',
    where: 'CentraleSupélec',
    audience: 'First year of engineering school.',
  },
  {
    when: '2022–2024',
    course: 'Convergence, Integration and Probability',
    kind: 'Tutorials',
    where: 'CentraleSupélec',
    audience: 'First year of engineering school.',
  },
  {
    when: '2022–2023',
    course: 'Stochastic Finance and Risk Modelling',
    kind: 'Tutorials',
    where: 'CentraleSupélec',
    audience: 'Master level.',
  },
  {
    when: '2023–2024',
    course: 'Oral examiner in mathematics (colles)',
    kind: 'Examiner',
    where: 'Lycée Chaptal, Paris',
    audience: 'Classes préparatoires.',
  },
  {
    when: '2017–2023',
    course: 'Tutoring of first-year students',
    kind: 'Small-group tutoring',
    where: 'CentraleSupélec',
    audience: 'Support for students in difficulty.',
  },
];

interface Student {
  when: string;
  who: string;
  where: string;
  topic: string;
}

const students: Student[] = [
  {
    when: '2026 – now',
    who: 'Engineering students, master level',
    where: 'Polytech Nice Sophia',
    topic: 'Statistical analysis of wind and temperature time series from the SIRTA atmospheric observatory, with shared Python code under Git.',
  },
  {
    when: 'from 01/2027',
    who: 'Benjamín Andrés Mendieta Bustos, master student',
    where: 'Universidad de Concepción, Chile',
    topic: 'Simulation of rooted rigid fibres with quaternion methods.',
  },
  {
    when: 'from 03/2027',
    who: 'Sebastián Contreras González, student',
    where: 'Universidad de Valparaíso, Chile',
    topic: 'Statistical methods for the SIRTA atmospheric data: calibration and parameter estimation.',
  },
  {
    when: '2025 – now',
    who: 'Jonathan Naffrichoux, PhD student (co-mentoring)',
    where: 'Université de Pau et des Pays de l’Adour',
    topic: 'Numerical methods for stochastic PDEs with singular coefficients. Advisors: Ludovic Goudenège and Charles-Edouard Bréhier.',
  },
];

const Teaching = () => (
  <PageShell
    title="Teaching & supervision"
    subtitle="Courses in French and English, from first-year engineering students to master level, and the students I supervise."
  >
    <section className="home-section">
      <h2>Courses</h2>
      <ul className="pg-list">
        {courses.map((c) => (
          <li className="pg-item" key={c.when + c.course}>
            <span className="pg-when">{c.when}</span>
            <div>
              <span className="pg-title">{c.course}</span>
              <span className="pg-meta">{c.where}</span>
              <span className="pg-meta">{c.audience}</span>
              <div className="pg-row">
                <span className="pg-tag">{c.kind}</span>
                {c.upcoming && <span className="pg-tag soon">Upcoming</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="home-section">
      <h2>Supervision and mentoring</h2>
      <ul className="pg-list">
        {students.map((s) => (
          <li className="pg-item" key={s.who}>
            <span className="pg-when">{s.when}</span>
            <div>
              <span className="pg-title">{s.who}</span>
              <span className="pg-meta">{s.where}</span>
              <span className="pg-meta">{s.topic}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="home-section">
      <h2>Outreach</h2>
      <ul className="pg-list">
        <li className="pg-item">
          <span className="pg-when">2017–2020</span>
          <div>
            <span className="pg-title">Science and maths activities for high-school students</span>
            <span className="pg-meta">
              With the <a href="https://oser-cs.fr" {...ext}>OSER</a> association (CentraleSupélec), for students from underprivileged areas.
            </span>
          </div>
        </li>
        <li className="pg-item">
          <span className="pg-when">2018</span>
          <div>
            <span className="pg-title">A week of maths outreach at the Palais de la Découverte, Paris</span>
            <span className="pg-meta">Ending with a public talk on predator–prey (Lotka–Volterra) models.</span>
          </div>
        </li>
      </ul>
    </section>
  </PageShell>
);

export default Teaching;
