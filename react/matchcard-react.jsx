/* MatchCard — React sketch: the deck as state, decisions as transitions,
   counter and history derived — never stored separately. A Like on a profile
   that liked you back pauses the deck on the match banner. Pair with
   components/matchcard.css. */
import React, { useState } from "react";

const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function Card({ p, peek }) {
  return (
    <div className={`mc-card${peek ? " mc-peek" : ""}`}>
      <div className="mc-card__art" style={{ background: `linear-gradient(135deg,${p.from},${p.to})` }}>
        <div className="mc-card__initials">{initials(p.name)}</div>
        {p.photo ? <img className="mc-card__photo" src={p.photo} alt={`Portrait of ${p.name} — AI-generated portrait of a fictional person`} loading="lazy" /> : null}
      </div>
      <div className="mc-card__body">
        <p className="mc-card__name">{p.name}, <span>{p.age}</span></p>
        <p className="mc-card__dist">{p.distance} away</p>
        <p className="mc-card__bio">{p.bio}</p>
        <div className="mc-chips">{p.interests.map((i) => <span className="mc-chip" key={i}>{i}</span>)}</div>
      </div>
    </div>
  );
}

export function MatchCard({ profiles }) {
  const [index, setIndex] = useState(0);
  const [decisions, setDecisions] = useState([]);
  const [match, setMatch] = useState(null);
  const total = profiles.length;
  const p = profiles[index];

  const decide = (action) => {
    setDecisions((d) => [...d, { action, name: p.name }]);
    if (action === "like" && p.match) { setMatch(p); return; }
    setIndex((i) => i + 1);
  };
  const restart = () => { setIndex(0); setDecisions([]); setMatch(null); };

  return (
    <div className="matchcard">
      <div className="matchcard__head"><h3>Discover</h3>
        <span className="matchcard__count">{index < total ? `${index + 1} of ${total}` : `${total} of ${total}`}</span></div>
      <p className="matchcard__note">Sample profiles — concept component</p>
      <div className="matchcard__stage">
        {index >= total ? (
          <div className="mc-end">
            <h4>You've seen everyone nearby</h4>
            <p>Check back later — new people join all the time.</p>
            <button className="mc-restart" onClick={restart}>Restart</button>
          </div>
        ) : (
          <>
            <div className="mc-stack">
              {profiles[index + 1] && <Card p={profiles[index + 1]} peek />}
              <Card p={p} />
            </div>
            {match ? (
              <div className="mc-match">
                <h4>It's a match!</h4>
                <p>You and {match.name} liked each other.</p>
                <p className="mc-match__say">Say hi: “{match.opener}”</p>
                <button className="mc-keep" onClick={() => { setMatch(null); setIndex((i) => i + 1); }}>Keep browsing</button>
              </div>
            ) : (
              <>
                <div className="mc-actions">
                  <button className="mc-btn pass" aria-label={`Pass on ${p.name}`} onClick={() => decide("pass")}>✕</button>
                  <button className="mc-btn like" aria-label={`Like ${p.name}`} onClick={() => decide("like")}>♥</button>
                </div>
                <div className="mc-actions__labels"><span>Pass</span><span>Like</span></div>
              </>
            )}
          </>
        )}
      </div>
      <div className="matchcard__history">
        {decisions.length
          ? <><b>History:</b> {decisions.map((d) => d.action === "like" ? `Liked ${d.name} ♥` : `Passed on ${d.name}`).join(" · ")}</>
          : "No decisions yet — the first card is yours to judge."}
      </div>
    </div>
  );
}
