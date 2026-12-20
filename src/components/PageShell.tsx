import type { ReactNode } from 'react';
import MenuBar from '../MenuBar';
import brownianSlateSeed1 from '../assets/brownian-slate-seed1.png';
import '../home.css';
import '../pages.css';

export const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

type PageShellProps = {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
};

/** Shared layout for inner pages: menu, compact banner, centred content column. */
const PageShell = ({ title, subtitle, children }: PageShellProps) => (
  <div
    className="home-page"
    style={{
      backgroundColor: '#f8f9fb',
      backgroundImage: `linear-gradient(rgba(248, 249, 251, 0.9), rgba(248, 249, 251, 0.9)), url(${brownianSlateSeed1})`,
    }}
  >
    <MenuBar />
    <header className="page-banner pg-hero">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
    <main className="home-wrap pg-main">{children}</main>
  </div>
);

export default PageShell;
