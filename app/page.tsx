const topics = [
  { number: "01", label: "CI/CD basics", href: "#basics" },
  { number: "02", label: "Your first pipeline", href: "#pipeline" },
  { number: "03", label: "The Jenkinsfile", href: "#jenkinsfile" },
  { number: "04", label: "Ship with confidence", href: "#next-steps" },
];

const stages = [
  { icon: "↧", name: "Checkout", detail: "Get the source", tone: "blue" },
  { icon: "⚙", name: "Build", detail: "Compile the app", tone: "violet" },
  { icon: "✓", name: "Test", detail: "Check every change", tone: "green" },
  { icon: "↑", name: "Deploy", detail: "Ship it safely", tone: "orange" },
];

const lessons = [
  {
    number: "01",
    title: "Understand CI/CD",
    description:
      "Learn how continuous integration and delivery turn small code changes into reliable releases.",
    time: "4 min",
    href: "#basics",
  },
  {
    number: "02",
    title: "Map your pipeline",
    description:
      "See how source control, build agents, and pipeline stages work together in Jenkins.",
    time: "6 min",
    href: "#pipeline",
  },
  {
    number: "03",
    title: "Write a Jenkinsfile",
    description:
      "Create a readable pipeline as code and keep it versioned alongside your application.",
    time: "8 min",
    href: "#jenkinsfile",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Pipeline School home">
          <span className="brand-mark">p</span>
          <span>
            <strong>pipeline</strong>
            <small>school</small>
          </span>
        </a>

        <div className="sidebar-label">YOUR LEARNING PATH</div>
        <nav className="lesson-nav" aria-label="Tutorial chapters">
          {topics.map((topic, index) => (
            <a
              className={`nav-item ${index === 0 ? "active" : ""}`}
              href={topic.href}
              key={topic.number}
            >
              <span className="nav-number">{topic.number}</span>
              <span>{topic.label}</span>
              {index === 0 && <span className="nav-dot" />}
            </a>
          ))}
        </nav>

        <div className="sidebar-card">
          <span className="card-spark">✳</span>
          <p>Small steps.<br />Better releases.</p>
          <span className="card-caption">A practical guide to shipping.</span>
          <div className="progress-track"><span /></div>
          <div className="progress-label"><span>YOUR PROGRESS</span><strong>0 / 4</strong></div>
        </div>

        <div className="sidebar-footer">
          <span className="status-dot" />
          <span>Made for curious builders</span>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumbs"><span>LEARNING PATHS</span><span className="crumb-slash">/</span><strong>JENKINS CI/CD</strong></div>
          <a className="topbar-link" href="#next-steps">All tutorials <span>↗</span></a>
        </header>

        <div className="content">
          <section className="hero" id="basics">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> THE PRACTICAL GUIDE <span className="eyebrow-line" /></div>
              <h1>Ship better.<br /><span>Ship often.</span></h1>
              <p className="hero-description">
                Your friendly introduction to CI/CD with Jenkins. Go from a
                commit on your laptop to a release you can trust.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#basics">Start learning <span>↓</span></a>
                <span className="read-time"><span className="clock-icon">◷</span> 18 min read</span>
              </div>
            </div>
            <div className="hero-art" aria-label="A source change travels through build, test, and deploy stages">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="art-glow" />
              <div className="art-label label-commit"><span className="mini-icon">⌘</span><span><b>commit</b><small>just now</small></span><i>●</i></div>
              <div className="art-label label-build"><span className="mini-icon">⚙</span><span><b>build</b><small>in progress</small></span><i>•••</i></div>
              <div className="art-label label-deploy"><span className="mini-icon">↗</span><span><b>deploy</b><small>ready to ship</small></span><i>✓</i></div>
              <div className="art-core"><div className="core-ring"><span>J</span></div><b>JENKINS</b><small>automation server</small></div>
              <span className="spark spark-one">✳</span><span className="spark spark-two">✦</span><span className="spark spark-three">·</span>
            </div>
            <div className="hero-meta"><span><strong>NO EXPERIENCE NEEDED</strong> Start with the basics</span><span className="meta-divider" /><span><strong>LEARN BY DOING</strong> Real pipeline examples</span></div>
          </section>

          <section className="intro-section">
            <div className="section-heading">
              <div><div className="section-kicker">THE BIG PICTURE</div><h2>From code to <span>confidence.</span></h2></div>
              <p>A good pipeline takes care of the repeatable work, so your team can focus on the interesting stuff.</p>
            </div>
            <div className="pipeline-card" id="pipeline">
              <div className="pipeline-topline"><span>THE JENKINS PIPELINE</span><span className="pipeline-live"><i /> FOUR SIMPLE STAGES</span></div>
              <div className="stage-flow">
                {stages.map((stage, index) => (
                  <div className="stage-wrap" key={stage.name}>
                    <div className={`stage-icon ${stage.tone}`}>{stage.icon}</div>
                    <div className="stage-text"><b>{stage.name}</b><span>{stage.detail}</span></div>
                    {index < stages.length - 1 && <div className="stage-connector"><span>→</span></div>}
                  </div>
                ))}
              </div>
              <div className="pipeline-foot"><span>Every change gets the same careful journey.</span><span className="foot-decoration">● ━━━━━━━ ● ━━━━━━━ ● ━━━━━━━ ●</span></div>
            </div>
          </section>

          <section className="learn-section" id="jenkinsfile">
            <div className="section-heading learn-heading">
              <div><div className="section-kicker">YOUR ROADMAP</div><h2>Four steps to <span>your first pipeline.</span></h2></div>
              <a className="text-link" href="#jenkinsfile">Jump to the Jenkinsfile <span>↘</span></a>
            </div>
            <div className="lesson-list">
              {lessons.map((lesson) => (
                <a className="lesson-row" href={lesson.href} key={lesson.number}>
                  <span className="lesson-number">{lesson.number}</span>
                  <span className="lesson-copy"><b>{lesson.title}</b><span>{lesson.description}</span></span>
                  <span className="lesson-time">◷ {lesson.time}</span>
                  <span className="lesson-arrow">↗</span>
                </a>
              ))}
            </div>
          </section>

          <section className="code-section">
            <div className="code-copy">
              <div className="section-kicker">PIPELINE AS CODE</div>
              <h2>Meet your<br /><span>Jenkinsfile.</span></h2>
              <p>A Jenkinsfile describes your pipeline in plain text. Check it into your repo and every teammate can see how a release gets made.</p>
              <a className="text-link" href="#next-steps">See what each stage does <span>→</span></a>
            </div>
            <div className="code-window">
              <div className="code-titlebar"><div className="window-dots"><i /><i /><i /></div><span>Jenkinsfile</span><span className="code-branch">main</span></div>
              <pre aria-label="Example Jenkinsfile"><code><span className="code-muted">01</span> <span className="code-purple">pipeline</span> <span className="code-plain">{"{"}</span>{"\n"}<span className="code-muted">02</span>   <span className="code-purple">agent</span> <span className="code-orange">any</span>{"\n"}<span className="code-muted">03</span>{"\n"}<span className="code-muted">04</span>   <span className="code-purple">stages</span> <span className="code-plain">{"{"}</span>{"\n"}<span className="code-muted">05</span>     <span className="code-purple">stage</span><span className="code-plain">(</span><span className="code-green">&apos;Build&apos;</span><span className="code-plain">) {"{"}</span>{"\n"}<span className="code-muted">06</span>       <span className="code-purple">steps</span> <span className="code-plain">{"{"}</span>{"\n"}<span className="code-muted">07</span>         <span className="code-orange">sh</span> <span className="code-green">&apos;npm install&apos;</span>{"\n"}<span className="code-muted">08</span>         <span className="code-orange">sh</span> <span className="code-green">&apos;npm test&apos;</span>{"\n"}<span className="code-muted">09</span>       <span className="code-plain">{"}"}</span>{"\n"}<span className="code-muted">10</span>     <span className="code-plain">{"}"}</span>{"\n"}<span className="code-muted">11</span>   <span className="code-plain">{"}"}</span>{"\n"}<span className="code-muted">12</span> <span className="code-plain">{"}"}</span></code></pre>
              <div className="code-status"><span><i /> Pipeline syntax</span><span>Declarative</span></div>
            </div>
          </section>

          <section className="next-section" id="next-steps">
            <div className="next-icon">✳</div>
            <div><div className="section-kicker">READY WHEN YOU ARE</div><h2>Let&apos;s make your next release <span>a little less stressful.</span></h2></div>
            <a className="button button-light" href="#basics">Back to the top <span>↑</span></a>
          </section>

          <footer className="footer"><a className="footer-brand" href="#">pipeline<span>school</span></a><span>A little more confidence in every deploy.</span><span>STATIC TUTORIAL · MADE FOR BUILDERS</span></footer>
        </div>
      </div>
    </main>
  );
}
