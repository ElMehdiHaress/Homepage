import { Link } from 'react-router-dom';
import PageShell from './components/PageShell';

const toc = [
  { id: 'in-short', title: 'In short' },
  { id: 'now', title: 'Current work at Inria' },
  { id: 'contributions', title: 'Contributions so far' },
  { id: 'background', title: 'The mathematics behind it' },
  { id: 'newton-langevin', title: 'From Newton to Langevin', sub: true },
  { id: 'singular-interactions', title: 'Singular interactions', sub: true },
  { id: 'beyond-physics', title: 'Sampling and optimisation', sub: true },
  { id: 'sdes-spdes', title: 'From SDEs to SPDEs', sub: true },
  { id: 'fractional-brownian', title: 'Fractional Brownian motion', sub: true },
  { id: 'estimation-numerical', title: 'Estimation and simulation', sub: true },
];

const ResearchIntro = () => (
  <PageShell
    title="Research"
    subtitle="What I work on, why it matters, and the mathematics behind it."
  >
    <div className="pg-article-layout">
      <nav className="pg-toc" aria-label="On this page">
        <strong>On this page</strong>
        {toc.map((t) => (
          <a key={t.id} href={`#${t.id}`} className={t.sub ? 'sub' : undefined}>{t.title}</a>
        ))}
      </nav>

      <article className="pg-article">
        <h2 id="in-short">In short</h2>
        <blockquote>
          How do we describe something pushed by clear forces but constantly shaken by small, random kicks?
        </blockquote>
        <p>
          Dust lifted by the wind, fibres tumbling in a turbulent flow, a signal that remembers its past: all of these
          follow rules, but they are also shaken by randomness. I build mathematical models of such systems, prove that
          the models behave well, write code to simulate them, and estimate their parameters from real measurements.
        </p>
        <div className="home-cards" style={{ margin: '18px 0 6px' }}>
          <div className="home-card">
            <h3>Model</h3>
            <p>Stochastic differential equations for particles, fibres and signals with memory.</p>
          </div>
          <div className="home-card">
            <h3>Simulate</h3>
            <p>Numerical schemes with proven accuracy, even when the forces are very irregular.</p>
          </div>
          <div className="home-card">
            <h3>Estimate</h3>
            <p>Recovering the parameters of a model from data, with guarantees on the error.</p>
          </div>
        </div>

        <h2 id="now">Current work at Inria</h2>
        <p>
          Since September 2026 I am a research fellow in the CALISTO team at Inria (Sophia Antipolis), working with
          Mireille Bossy and with physicists of the Institut de Physique de Nice.
        </p>
        <ul>
          <li>
            <strong>Particle resuspension.</strong> When does a flow lift particles that have settled on a surface? This
            matters for air quality and for safety, for example for dust deposited inside industrial facilities. We model
            it with <em>sticky diffusions</em>: random paths that can stick to a wall for a while before leaving it.
          </li>
          <li>
            <strong>Fibres in turbulence.</strong> Small rigid or flexible fibres carried by a turbulent flow, and fibres
            attached to a stem, as in plants or sensors. The goal is simple models that still match experiments.
          </li>
          <li>
            <strong>Atmospheric data.</strong> With students, statistical analysis of wind and temperature measurements
            from the SIRTA observatory, used to calibrate these models.
          </li>
        </ul>
        <p>
          This work is also carried out with colleagues in Chile (Universidad de Valparaíso and Universidad de
          Concepción), within a France–Chile research project.
        </p>

        <h2 id="contributions">Contributions so far</h2>
        <h3>Stability and long-time behaviour</h3>
        <p>
          With Konstantinos Dareiotis and Khoa Lê, I showed that systems driven by fractional Brownian motion and by very
          irregular forces remain stable under perturbations, uniformly in time, and extended this to strongly
          dissipative systems. See the <Link to="/publications">publications</Link> from 2026.
        </p>
        <h3>Estimation</h3>
        <p>
          With Yaozhong Hu, I built estimators for all the parameters of the fractional Ornstein–Uhlenbeck model and
          proved their rates of convergence, including a central limit theorem. With Alexandre Richard, I developed
          estimation procedures for additive fractional SDEs based on their long-time behaviour.
        </p>
        <h3>Numerical approximation</h3>
        <p>
          With Ludovic Goudenège and Alexandre Richard, I analysed Euler-type schemes for SDEs and reaction–diffusion
          SPDEs with distributional drifts, proving convergence rates in this singular setting. With Ludovic Goudenège
          and Jonathan Naffrichoux, I now study schemes that stay accurate over long time horizons and preserve the
          invariant measure.
        </p>
        <h3>Learning and optimisation</h3>
        <p>
          With Matthew Holland, I studied gradient-based learning that controls risk beyond the average loss (CVaR and
          spectral risk), published at AISTATS. With Avi Mayorcas and Jules Samaran, I work on calibrating fractional
          SDEs to target distributions and on gradient methods built on Malliavin calculus.
        </p>

        <h2 id="background">The mathematics behind it</h2>
        <p>
          The rest of this page is a more technical introduction to the objects I work with, for readers with some
          background in probability.
        </p>

        <h3 id="newton-langevin">From Newton to Langevin</h3>
        <p>
          In a frictionless world, Newton's law <em>m∂²X<sub>t</sub> = −∇V(X<sub>t</sub>)</em> rules the motion of a
          particle in a potential landscape <em>V</em>. Real particles live in a thermal environment: they experience
          random collisions with surrounding molecules, and the medium produces a drag force. Accounting for these
          effects leads to the <strong>Langevin equation</strong>
        </p>
        <div className="pg-eq">
          <em>m∂²X<sub>t</sub> = −γ∂X<sub>t</sub> − ∇V(X<sub>t</sub>) + √(2γk<sub>B</sub>T) ∂W<sub>t</sub></em>
        </div>
        <p>
          where <em>m</em> is the mass, <em>γ</em> a friction coefficient, <em>T</em> the temperature, <em>k<sub>B</sub></em>{' '}
          Boltzmann's constant and <em>W<sub>t</sub></em> a Brownian motion modelling microscopic kicks. When inertia is
          negligible one arrives at the overdamped dynamics
        </p>
        <div className="pg-eq">
          <em>dX<sub>t</sub> = −∇V(X<sub>t</sub>) dt + √(2β<sup>−1</sup>) dW<sub>t</sub>, &nbsp; β = (k<sub>B</sub>T)<sup>−1</sup></em>
        </div>
        <p>
          The drift <em>−∇V</em> pushes the system towards low energy, while the noise keeps it exploring. When <em>V</em>{' '}
          is regular and confining, the dynamics settles as <em>t → ∞</em> into the <strong>Gibbs distribution</strong>
        </p>
        <div className="pg-eq">
          <em>π(dx) = Z<sup>−1</sup> e<sup>−βV(x)</sup> dx</em>
        </div>
        <p>
          Formally, the law <em>ρ<sub>t</sub></em> of <em>X<sub>t</sub></em> solves the <strong>Fokker–Planck equation</strong>{' '}
          <em>∂<sub>t</sub>ρ<sub>t</sub> = ∇·(ρ<sub>t</sub>∇V) + β<sup>−1</sup>Δρ<sub>t</sub></em>, and the Gibbs density
          is a stationary solution. For smooth, growing <em>V</em> one can prove convergence to it; for rough or merely
          distributional drifts, even identifying a meaningful invariant measure is a delicate problem.
        </p>

        <h3 id="singular-interactions">Singular interactions and dissipative confinement</h3>
        <p>
          In many models the potential splits as <em>V = V<sub>sing</sub> + V<sub>conf</sub></em>: a singular part
          encoding strong local interactions (Coulomb or Riesz-type forces, like <em>|x|<sup>−α</sup></em> or{' '}
          <em>−log|x|</em>), and a confining part that prevents escape to infinity. This combination appears in
          interacting particle systems (plasmas, vortices), in log-gases and random matrices, and in mean-field limits of
          large populations.
        </p>

        <h3 id="beyond-physics">Beyond physics: sampling and optimisation</h3>
        <p>
          The same dynamics is central in data science. In Bayesian statistics and machine learning one often needs to
          sample from <em>π(dx) ∝ e<sup>−V(x)</sup> dx</em>, and the Langevin equation is tailor-made for this.
          Discretising it gives algorithms such as ULA and MALA, which combine gradient descent with random exploration.
          When <em>V</em> contains singular terms, proving that these algorithms are stable and converge becomes much
          harder.
        </p>

        <h3 id="sdes-spdes">From SDEs to SPDEs</h3>
        <p>
          Some deterministic equations are so irregular that they have many solutions: <em>y′(t) = √y(t), y(0) = 0</em>{' '}
          is a classic example. Adding a small Brownian noise, <em>dy<sub>t</sub> = √y<sub>t</sub> dt + dW<sub>t</sub></em>,
          restores <strong>uniqueness</strong>. This <strong>regularisation by noise</strong> lets us make rigorous sense
          of equations whose drift is singular or even a distribution; for instance{' '}
          <em>dX<sub>t</sub> = δ<sub>0</sub>(X<sub>t</sub>) dt + dW<sub>t</sub></em> is solved by a reflected Brownian
          motion.
        </p>
        <p>
          The same “singular + dissipative” structure drives many <strong>stochastic PDEs</strong>, such as the
          stochastic Allen–Cahn and Cahn–Hilliard equations for phase separation. There the noise is rough in both space
          and time, and the balance between the singular term (handled by regularisation by noise) and the dissipative
          term (which prevents blow-up and gives long-time ergodicity) is the heart of the analysis.
        </p>

        <h3 id="fractional-brownian">Fractional Brownian motion</h3>
        <p>
          Standard Brownian motion has independent increments, but many real systems remember their past: turbulent
          flows, financial markets, biological materials. Fractional Brownian motion <em>B<sup>H</sup></em> with Hurst
          parameter <em>H ∈ (0,1)</em> models this memory: its increments are correlated, positively when{' '}
          <em>H &gt; 1/2</em> and negatively when <em>H &lt; 1/2</em>.
        </p>
        <p>
          Driving a Langevin-type equation with fBm makes it non-Markovian: there is no semigroup in the classical sense,
          ergodic properties depend on <em>H</em>, and regularisation by noise can be stronger or weaker depending on the
          roughness of the path. These models are used for anomalous diffusion, volatility with memory and network
          traffic, and they call for tools such as Young integrals, rough paths and Malliavin calculus.
        </p>

        <h3 id="estimation-numerical">Estimation and simulation</h3>
        <p>
          In applications the coefficients of the drift are rarely known and must be inferred from data. Because the
          Gibbs measure is the long-time law of the dynamics, statistics collected along long trajectories carry
          information about the potential and the physical parameters, so good estimation requires a precise
          understanding of the long-time behaviour.
        </p>
        <p>
          On the computational side, numerical schemes must stay stable over long times and reproduce the right
          invariant measure, or approximate it with a controlled bias. With a singular drift, step-size restrictions,
          regularity of the invariant law and robustness to noise all interact, which is what makes these questions
          mathematically interesting.
        </p>
      </article>
    </div>
  </PageShell>
);

export default ResearchIntro;
