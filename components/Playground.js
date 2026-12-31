"use client";
import { useState } from "react";
import { GITHUB_PROFILE, PRODUCT_REPOS, PRODUCT_URLS } from "../lib/data";

const SAMPLES = [
  {
    label: "Backend / FastAPI Intern",
    jdSkills: "Python, FastAPI, PostgreSQL, REST APIs, Docker, Git",
    resumeSkills: "Python, FastAPI, SQL, PostgreSQL, Git, React",
  },
  {
    label: "Applied AI Engineer",
    jdSkills: "Python, Gemini API, Prompt Engineering, PDF Parsing, Pydantic, Testing",
    resumeSkills: "Python, Gemini API, Pydantic, pypdf, pytest, FastAPI",
  },
  {
    label: "Data Engineer",
    jdSkills: "SQL, Python, ETL, PySpark, PostgreSQL, Cloud Storage",
    resumeSkills: "SQL, Python, PostgreSQL, Pandas, Docker",
  },
];

function computeSkillMatch(jdText, resumeText) {
  const split = (txt) =>
    txt
      .split(/[,;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  const req = split(jdText);
  const haveLower = new Set(split(resumeText).map((s) => s.toLowerCase()));
  const matched = req.filter((s) => haveLower.has(s.toLowerCase()));
  const missing = req.filter((s) => !haveLower.has(s.toLowerCase()));
  const score = req.length ? Math.round((matched.length / req.length) * 100) : 0;
  return { score, matched, missing };
}

export default function Playground() {
  const [tab, setTab] = useState("api");
  const [probeState, setProbeState] = useState({ status: "idle", latencyMs: null, ready: null, plans: null, error: "" });

  const [sampleIdx, setSampleIdx] = useState(0);
  const [jdSkills, setJdSkills] = useState(SAMPLES[0].jdSkills);
  const [resumeSkills, setResumeSkills] = useState(SAMPLES[0].resumeSkills);
  const [matchResult, setMatchResult] = useState(() => computeSkillMatch(SAMPLES[0].jdSkills, SAMPLES[0].resumeSkills));

  const runLiveProbe = async () => {
    setProbeState({ status: "loading", latencyMs: null, ready: null, plans: null, error: "" });
    const t0 = performance.now();
    try {
      const [readyRes, plansRes] = await Promise.all([
        fetch("https://api.agenticdatalabs.in/api/ready"),
        fetch("https://api.agenticdatalabs.in/api/plans"),
      ]);
      if (!readyRes.ok || !plansRes.ok) {
        throw new Error(`HTTP ${readyRes.status} / ${plansRes.status}`);
      }
      const [readyJson, plansJson] = await Promise.all([readyRes.json(), plansRes.json()]);
      const ms = Math.round(performance.now() - t0);
      setProbeState({
        status: "ok",
        latencyMs: ms,
        ready: readyJson,
        plans: Object.keys(plansJson.plans || {}),
        error: "",
      });
    } catch (err) {
      setProbeState({
        status: "error",
        latencyMs: Math.round(performance.now() - t0),
        ready: null,
        plans: null,
        error: err?.message || "Unable to reach live API endpoint.",
      });
    }
  };

  return (
    <div className="play">
      <div className="tabs" role="tablist" aria-label="Interactive engineering sandbox">
        <button type="button" role="tab" aria-pressed={tab === "api"} onClick={() => setTab("api")}>
          01 / Live API Probe
        </button>
        <button type="button" role="tab" aria-pressed={tab === "matcher"} onClick={() => setTab("matcher")}>
          02 / Skill-Gap Engine
        </button>
        <button type="button" role="tab" aria-pressed={tab === "code"} onClick={() => setTab("code")}>
          03 / GitHub Code &amp; Tests
        </button>
      </div>

      {tab === "api" && (
        <div className="sandbox-panel">
          <div className="sandbox-bar">
            <span>Target: <code>https://api.agenticdatalabs.in/api/ready</code></span>
            <button type="button" className="btn sm" onClick={runLiveProbe} disabled={probeState.status === "loading"}>
              {probeState.status === "loading" ? "Calling Live API..." : "Run Live Health Check"}
            </button>
          </div>
          {probeState.status === "idle" && (
            <p className="note">Click &ldquo;Run Live Health Check&rdquo; to execute a real browser request against the deployed FastAPI + Neon PostgreSQL + Supabase Storage backend.</p>
          )}
          {probeState.status === "ok" && (
            <pre className="sandbox-pre">
              {JSON.stringify({ latency_ms: probeState.latencyMs, ready: probeState.ready, active_plan_ids: probeState.plans }, null, 2)}
            </pre>
          )}
          {probeState.status === "error" && (
            <p className="note">Live request returned: {probeState.error} — open <a className="text-link" href="https://api.agenticdatalabs.in/docs" target="_blank" rel="noopener noreferrer">Swagger Docs ↗</a> directly.</p>
          )}
        </div>
      )}

      {tab === "matcher" && (
        <div className="sandbox-panel">
          <div className="sandbox-samples">
            {SAMPLES.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                className={`sandbox-chip ${sampleIdx === idx ? "active" : ""}`}
                onClick={() => {
                  setSampleIdx(idx);
                  setJdSkills(s.jdSkills);
                  setResumeSkills(s.resumeSkills);
                  setMatchResult(computeSkillMatch(s.jdSkills, s.resumeSkills));
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div className="sandbox-inputs">
            <label>
              <span>Job Required Skills</span>
              <input value={jdSkills} onChange={(e) => setJdSkills(e.target.value)} />
            </label>
            <label>
              <span>Resume Skills</span>
              <input value={resumeSkills} onChange={(e) => setResumeSkills(e.target.value)} />
            </label>
          </div>
          <div className="sandbox-bar" style={{ marginTop: 14 }}>
            <button type="button" className="btn sm" onClick={() => setMatchResult(computeSkillMatch(jdSkills, resumeSkills))}>
              Compute Live Match
            </button>
            <span className="sandbox-score">Match Score: <strong>{matchResult.score}%</strong></span>
          </div>
          <div className="sandbox-chips">
            {matchResult.matched.map((s) => <span key={`m-${s}`} className="chip sandbox-ok">✓ {s}</span>)}
            {matchResult.missing.map((s) => <span key={`g-${s}`} className="chip sandbox-miss">Gap: {s}</span>)}
          </div>
        </div>
      )}

      {tab === "code" && (
        <div className="sandbox-panel">
          <div className="rows" style={{ marginTop: 0 }}>
            <div className="row">
              <h3><a href={PRODUCT_REPOS["Apliora AI"]} target="_blank" rel="noopener noreferrer">jadhavS04/job-email-agent ↗</a></h3>
              <p>Apliora AI backend &amp; SaaS workspace: FastAPI, React + Vite, Gemini Vision, Gmail OAuth (`gmail.send`), Neon Postgres, Supabase private storage, Razorpay webhooks, and 11 pytest integration tests.</p>
              <div className="chips"><a className="chip" href={PRODUCT_URLS["Apliora AI"]} target="_blank" rel="noopener noreferrer">Live App ↗</a><a className="chip" href="https://api.agenticdatalabs.in/docs" target="_blank" rel="noopener noreferrer">API Docs ↗</a></div>
            </div>
            <div className="row">
              <h3><a href={PRODUCT_REPOS["Agentic Data Labs"]} target="_blank" rel="noopener noreferrer">jadhavS04/agentic-data-labs-site ↗</a></h3>
              <p>Independent engineering lab site &amp; sandbox built with Next.js 15, React 19, and OpenNext deployed on Cloudflare Workers with static assets cache.</p>
              <div className="chips"><a className="chip" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">All GitHub Repos ↗</a></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
