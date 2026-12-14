import { NavLink, Route, Routes } from 'react-router-dom';
import { builds } from './builds/registry';

function Home() {
  return (
    <div>
      <h1>Senior frontend builds</h1>
      <p>
        One timed build a day. Each folder has a <code>README.md</code> with the spec, the contract the tests use, the
        time box and the follow-ups interviewers ask.
      </p>
      <ol>
        <li>
          Start the lab: <code>npm run sfe dev</code> (opens on :5174).
        </li>
        <li>Read the README, start a timer, build in the starter file.</li>
        <li>
          Watch the tests: <code>npm run sfe watch -- day-07</code>.
        </li>
        <li>When time is up, stop. Write a 5-line self-review in the README&apos;s retro section, then commit.</li>
      </ol>
      <p>
        Vanilla builds open as separate pages: React is not loaded there, like in Flipkart&apos;s and Atlassian&apos;s
        no-framework rounds. Add packages with <code>npm i -w @iw/sfe-builds &lt;pkg&gt;</code>.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div className="layout">
      <nav className="sidebar" aria-label="Builds">
        <NavLink to="/" end className="brand">
          Senior FE builds
        </NavLink>
        <ul>
          {builds.map((b) => (
            <li key={b.title}>
              {b.Page && b.slug ? (
                <NavLink to={`/builds/${b.slug}`}>
                  <span className="day">Day {b.day}</span>
                  {b.title}
                  <span className="tag">React</span>
                </NavLink>
              ) : (
                <a href={b.href}>
                  <span className="day">Day {b.day}</span>
                  {b.title}
                  <span className="tag">{b.href?.startsWith('http') ? 'tracks/03 ↗' : 'vanilla ↗'}</span>
                </a>
              )}
              <span className="meta">
                {b.askedAt} · {b.timeBox}
              </span>
            </li>
          ))}
        </ul>
      </nav>
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          {builds
            .filter((b) => b.Page && b.slug)
            .map(({ slug, Page }) => (
              <Route key={slug} path={`/builds/${slug}`} element={Page ? <Page /> : null} />
            ))}
        </Routes>
      </main>
    </div>
  );
}
