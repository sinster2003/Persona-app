import "./SidebarPanel.css";

const APIKeyNotFound = () => {
  return (
    <div className="persona-sidebar">
      <header className="ps-header">
        <div className="ps-logo">✦</div>
        <div className="ps-header-meta">
          <h1 className="ps-title">Persona</h1>
          <p className="ps-subtitle">AI that explains highlighted text</p>
        </div>
      </header>

      <div className="ps-nokey">
        <div className="ps-nokey-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>

        <h2 className="ps-nokey-title">Add your OpenAI API key</h2>
        <p className="ps-nokey-text">
          Persona needs your OpenAI API key before it can explain anything.
          You can add it in a few seconds.
        </p>

        <ol className="ps-steps">
          <li className="ps-step">
            <span className="ps-step-num">1</span>
            <span className="ps-step-text">
              Click the <b>Persona</b> icon in your browser toolbar to open the popup.
            </span>
          </li>
          <li className="ps-step">
            <span className="ps-step-num">2</span>
            <span className="ps-step-text">
              Paste your OpenAI API key (starts with <code>sk-</code>) and hit <b>Save</b>.
            </span>
          </li>
          <li className="ps-step">
            <span className="ps-step-num">3</span>
            <span className="ps-step-text">
              Come back here, highlight some text, and you're set.
            </span>
          </li>
        </ol>

        <a
          className="ps-nokey-link"
          href="https://platform.openai.com/api-keys"
          target="_blank"
          rel="noreferrer"
        >
          Get an API key from OpenAI
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </div>

      <p className="ps-note">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        Your key stays on this device and is only used to talk to OpenAI.
      </p>
    </div>
  );
};

export default APIKeyNotFound;
