import { useState } from 'react';
import { FiArrowUpRight, FiCheck, FiCode, FiPause, FiPlay } from 'react-icons/fi';
import './BuildAnimation.css';

export default function BuildAnimation() {
  const [paused, setPaused] = useState(false);

  return (
    <figure className="build-animation" data-paused={paused} aria-label="Animated illustration of an API request being processed successfully">
      <div className="build-kicker"><span><span className="status-dot" /> FROM IDEA TO EXECUTION</span><span>01 / ENGINEERING</span></div>
      <div className="build-window">
        <div className="build-titlebar"><span className="build-window-dots" aria-hidden="true"><i /><i /><i /></span><span><FiCode aria-hidden="true" /> service.py</span><span>PYTHON</span></div>
        <div className="build-editor" aria-hidden="true">
          <div className="build-code-line"><span>01</span><code><b>from</b> fastapi <b>import</b> FastAPI</code></div>
          <div className="build-code-line"><span>02</span><code>app = <em>FastAPI</em>()</code></div>
          <div className="build-code-line"><span>03</span><code>&nbsp;</code></div>
          <div className="build-code-line"><span>04</span><code><em>@app.get</em>(<q>/api/ideas</q>)</code></div>
          <div className="build-code-line"><span>05</span><code><b>async def</b> <em>build</em>():</code></div>
          <div className="build-code-line"><span>06</span><code>    idea = <b>await</b> <em>create</em>()</code></div>
          <div className="build-code-line"><span>07</span><code>    <b>return</b> {'{'}<q>impact</q>: idea{'}'}<span className="build-cursor">▎</span></code></div>
        </div>
        <div className="build-console">
          <div className="build-console-label"><span>REQUEST PREVIEW</span><span>ILLUSTRATIVE</span></div>
          <div className="build-request"><span>GET</span><code>/api/ideas</code><FiArrowUpRight aria-hidden="true" /></div>
          <ol className="build-stages" aria-label="Request processing stages">
            {['Receive', 'Process', 'Respond'].map((step, index) => <li key={step} style={{ '--stage': index }}><span className="build-stage-dot" />{step}</li>)}
          </ol>
          <div className="build-result"><span className="build-result-icon"><FiCheck aria-hidden="true" /></span><div><strong>Good idea. Successfully built.</strong><span>200 OK <span aria-hidden="true">·</span> {'{ "impact": "real" }'}</span></div></div>
        </div>
        <div className="build-window-footer"><span><span className="status-dot" /> BUILT WITH PURPOSE</span><span>Rust / Python / APIs</span></div>
      </div>
      <figcaption className="build-caption"><span>A little logic. A lot of possibility.</span><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} aria-label={paused ? 'Resume code animation' : 'Pause code animation'}>{paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />} {paused ? 'Resume' : 'Pause'}</button></figcaption>
    </figure>
  );
}
