import { NavLink, Route, Routes } from 'react-router-dom';
import { builds } from './builds/registry';

function Home() {
  return (
    <div className="home">
      <h1>Machine-coding lab</h1>
      <p>
        Pick a build on the left. Each one has a <code>README.md</code> next to its component with the full spec, the
        component contract the tests use, and the time box.
      </p>
      <ol>
        <li>
          Start the servers once: <code>npm run dev</code> at the repo root (UI on :5173, mock API on :4000).
        </li>
        <li>Open the build&apos;s README, start a timer, and build in its starter component.</li>
        <li>
          Watch its tests: <code>npm run ui watch -- day-01-autocomplete</code>.
        </li>
      </ol>
      <p>Install any package you would use in a real round, e.g. <code>npm i -w @iw/mc-ui clsx</code>.</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="layout">
      <nav className="sidebar" aria-label="Builds">
        <NavLink to="/" end className="brand">
          Interview Wart
        </NavLink>
        <ul>
          {builds.map((b) => (
            <li key={b.slug}>
              <NavLink to={`/builds/${b.slug}`}>
                <span className="day">Day {b.day}</span> {b.title}
                <span className="meta">
                  {b.playbookRef} · {b.timeBox}
                </span>
              </NavLink>
              {b.vanillaHref && (
                <a className="vanilla" href={b.vanillaHref}>
                  vanilla JS version ↗
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          {builds.map(({ slug, Page }) => (
            <Route key={slug} path={`/builds/${slug}`} element={<Page />} />
          ))}
        </Routes>
      </main>
    </div>
  );
}
