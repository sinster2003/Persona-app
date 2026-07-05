import { useEffect, useState } from "react";
import "./SidebarPanel.css";
import openAICall from "../config/openaiRequest";

declare const chrome: any;

type Persona = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  initial: string;
};

const PERSONAS: Persona[] = [
  { id: "hitesh", name: "Hitesh Choudhary", role: "Instructor", avatar: "/hitesh.png", initial: "H" },
  { id: "piyush", name: "Piyush Garg", role: "Instructor", avatar: "/piyush.webp", initial: "P" },
];

async function getStoredPersona(): Promise<string | null> {
  return (await chrome.storage.local.get("personaId")).personaId ?? null;
}

async function storePersona(personaId: string): Promise<void> {
  await chrome.storage.local.set({ personaId });
}

async function fetchSummary(openAIapiKey: string, personaId: string, text: string) {
  const response = await openAICall(openAIapiKey, personaId, text);
  return response?.content;
}

type Phase = "init" | "choosing" | "loading" | "result" | "error";

const SidebarPanel = ({ getHighlightedText, openAIapiKey } : { getHighlightedText: () => Promise<string>, openAIapiKey: string }) => {
  const [phase, setPhase] = useState<Phase>("init");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [highlightedText, setHighlightedText] = useState("");
  const [summary, setSummary] = useState("");

  const persona =
    PERSONAS.find((p) => p.id === selectedId) ?? PERSONAS[0];

  useEffect(() => {
    (async () => {
      try {
        const [text, storedId] = await Promise.all([
          getHighlightedText(),
          getStoredPersona(),
        ]);
        setHighlightedText(text);

        if (storedId) {
          setSelectedId(storedId);
          runSummary(storedId, text);
        } else {
          setPhase("choosing");
        }
      } catch(error) {
        console.log(error);
        setPhase("error");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runSummary = async (personaId: string, text: string) => {
    setPhase("loading");
    try {
      const result = await fetchSummary(openAIapiKey, personaId, text);
      setSummary(result);
      setPhase("result");
    } catch(error) {
      console.log(error);
      setPhase("error");
    }
  };

  // First-time confirm: save persona, then call the API.
  const handleConfirm = async () => {
    if (!selectedId) return;
    await storePersona(selectedId);
    runSummary(selectedId, highlightedText);
  };

  const activePersona = PERSONAS.find((p) => p.id === selectedId);

  return (
    <div className="persona-sidebar">
      <header className="ps-header">
        <div className="ps-logo">✦</div>
        <div className="ps-header-meta">
          <h1 className="ps-title">Persona</h1>
          <p className="ps-subtitle">
            {phase === "result" && activePersona
              ? `Explained by ${activePersona.name}`
              : "AI that explains highlighted text"}
          </p>
        </div>
        {phase === "result" && (
          <button
            type="button"
            className="ps-switch"
            onClick={() => setPhase("choosing")}
          >
            Switch
          </button>
        )}
      </header>

      {phase === "choosing" && (
        <div className="ps-choose">
          <div className="ps-choose-body">
            <h2 className="ps-choose-title">Who should explain this?</h2>
            <p className="ps-choose-sub">Pick a persona to break it down for you.</p>

            <div className="ps-choice-grid">
              {PERSONAS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`ps-choice${p.id === selectedId ? " is-active" : ""}`}
                  onClick={() => setSelectedId(p.id)}
                >
                  <span className="ps-choice-avatar">
                    {p.avatar ? <img src={p.avatar} alt={p.name} /> : p.initial}
                  </span>
                  <span className="ps-choice-name">{p.name}</span>
                  <span className="ps-choice-role">{p.role}</span>
                </button>
              ))}
            </div>

            <div className="ps-preview">
              <div className="ps-preview-label">Highlighted text</div>
              <p className="ps-preview-text">
                {highlightedText || "Nothing highlighted yet."}
              </p>
            </div>
          </div>

          <div className="ps-choose-footer">
            <button
              type="button"
              className="ps-confirm"
              disabled={!selectedId || !highlightedText}
              onClick={handleConfirm}
            >
              {selectedId
                ? `Explain with ${persona.name.split(" ")[0]}`
                : "Choose a persona"}
            </button>
          </div>
        </div>
      )}

      {(phase === "loading" || phase === "init") && (
        <div className="ps-loading">
          <span className="ps-loading-avatar">
            {activePersona?.avatar ? (
              <img src={activePersona.avatar} alt={activePersona.name} />
            ) : (
              "✦"
            )}
          </span>
          <div className="ps-typing">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="ps-loading-text">
            {activePersona
              ? `${activePersona.name.split(" ")[0]} is thinking…`
              : "Getting ready…"}
          </p>
        </div>
      )}

      {phase === "result" && (
        <div className="ps-thread">
          <div className="ps-row is-user">
            <span className="ps-bubble-avatar">You</span>
            <div className="ps-bubble">{highlightedText}</div>
          </div>
          <div className="ps-row is-bot">
            <span className="ps-bubble-avatar">
              {activePersona?.avatar ? (
                <img src={activePersona.avatar} alt={activePersona.name} />
              ) : (
                activePersona?.initial ?? "✦"
              )}
            </span>
            <div className="ps-bubble">{summary}</div>
          </div>
        </div>
      )}

      {phase === "error" && (
        <div className="ps-empty">
          <div className="ps-empty-icon">!</div>
          <p className="ps-empty-title">Something went wrong</p>
          <p className="ps-empty-text">
            Couldn't generate the explanation. Please try again.
          </p>
        </div>
      )}
    </div>
  );
};

export default SidebarPanel;
