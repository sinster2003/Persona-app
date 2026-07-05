import { useEffect, useState } from "react";
import "./Popup.css";

declare const chrome: any;

const Popup = () => {
  const [openAIAPI, setOpenAIAPI] = useState("");
  const [isKeySaved, setIsKeySaved] = useState(false);
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    chrome.storage.local.get("openAIAPI", (result: { openAIAPI?: string }) => {
        if (chrome.runtime.lastError) {
            console.error(chrome.runtime.lastError);
            return;
        }

        if (result.openAIAPI) {
            setOpenAIAPI(result.openAIAPI);
            setIsKeySaved(true);
        } else {
            setOpenAIAPI("");
            setIsKeySaved(false);
        }
    })
  }, []);

  const handleSave = async () => {
    try {
        await chrome.storage.local.set({ openAIAPI });
        setOpenAIAPI(openAIAPI);
        // wip: toast message
    }
    catch(error) {
        console.log(error);
    }
  }

  return (
    <div className="persona-popup">
      <header className="pp-header">
        <div className="pp-logo">✦</div>
        <div>
          <h1 className="pp-title">Persona</h1>
          <p className="pp-subtitle">AI that explains anything you highlight</p>
        </div>
      </header>

      <div className="pp-card">
        <label className="pp-label" htmlFor="pp-key">
          OpenAI API Key
        </label>

        <div className="pp-field">
          <svg
            className="pp-field-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

          <input
            id="pp-key"
            className="pp-input"
            type={reveal ? "text" : "password"}
            placeholder="sk-..."
            value={openAIAPI}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => {setOpenAIAPI(e.target.value)}}
          />

          <button
            type="button"
            className="pp-eye"
            aria-label={reveal ? "Hide key" : "Show key"}
            onClick={() => setReveal((v) => !v)}
          >
            {reveal ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        <button
          type="button"
          className="pp-save"
          disabled={false}
          onClick={handleSave}
        >
          {!isKeySaved ? "Save key" : "Update Key"}
        </button>
      </div>

      <p className="pp-note">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
        Your key stays private and is only used to talk to OpenAI.
      </p>
    </div>
  );
};

export default Popup;
