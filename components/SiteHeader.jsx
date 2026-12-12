import ThemeToggle from './ThemeToggle';

// Top bar on every page. The home page links to its own sections; other pages link back to them.
export default function SiteHeader({ home = false }) {
  return (
    <header className="sitehead">
      <div className="in">
        <a className="logo" href="/" aria-label="MarginPlate home"><img src="/assets/logo.svg" alt="" width="30" height="30" />MarginPlate</a>
        <nav aria-label="Site">
          {home && <a className="opt" href="#how">How it works</a>}
          <a className="opt" href="/guides/">Guides</a>
          <ThemeToggle />
          <a className="go" href={home ? '#checker' : '/#checker'}>Check my menu</a>
        </nav>
      </div>
    </header>
  );
}
