export default function Home() {
  return (
    <main className="container">
      <div className="hero">
        <h1>finalTestAGite</h1>
        <p>Welcome to your Next.js TypeScript application</p>
        <div className="features">
          <div className="feature-card">
            <h3>⚡ Next.js 14</h3>
            <p>Latest version with App Router</p>
          </div>
          <div className="feature-card">
            <h3>🔷 TypeScript</h3>
            <p>Full type safety and IntelliSense</p>
          </div>
          <div className="feature-card">
            <h3>🎨 ESLint + Prettier</h3>
            <p>Code quality and formatting</p>
          </div>
        </div>
        <div className="actions">
          <a
            href="/api/hello"
            className="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Test API Route
          </a>
          <a
            href="https://nextjs.org/docs"
            className="button secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read Docs
          </a>
        </div>
      </div>
    </main>
  );
}