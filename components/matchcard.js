/* MatchCard — profiles as data, decisions as state.
   One card at a time. Pass and Like both advance; a Like on a profile that
   also liked you pauses the deck on a match banner until you keep browsing.
   The counter and the history derive from the same state that renders. */
(function (global) {
  function initials(name) {
    return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  }

  function MatchCard(root, profiles, { onDecision } = {}) {
    let index = 0;
    let decisions = [];
    let matchPending = null;
    const stage = root.querySelector("[data-stage]");
    const count = root.querySelector("[data-count]");
    const history = root.querySelector("[data-history]");

    function cardHTML(p, cls) {
      return `
      <div class="mc-card ${cls || ""}">
        <div class="mc-card__art" style="background:linear-gradient(135deg,${p.from},${p.to})">
          <div class="mc-card__initials">${initials(p.name)}</div>
          ${p.photo ? `<img class="mc-card__photo" src="${p.photo}" alt="Portrait of ${p.name} — AI-generated portrait of a fictional person" loading="lazy" onerror="this.remove()">` : ""}
        </div>
        <div class="mc-card__body">
          <p class="mc-card__name">${p.name}, <span>${p.age}</span></p>
          <p class="mc-card__dist">${p.distance} away</p>
          <p class="mc-card__bio">${p.bio}</p>
          <div class="mc-chips">${p.interests.map((i) => `<span class="mc-chip">${i}</span>`).join("")}</div>
        </div>
      </div>`;
    }

    function render() {
      const total = profiles.length;
      if (count) count.textContent = index < total ? `${index + 1} of ${total}` : `${total} of ${total}`;
      if (history) {
        history.innerHTML = decisions.length
          ? `<b>History:</b> ` + decisions.map((d) =>
              d.action === "like" ? `Liked ${d.name} ♥` : `Passed on ${d.name}`).join(" · ")
          : "No decisions yet — the first card is yours to judge.";
      }

      if (index >= total) {
        stage.innerHTML = `
          <div class="mc-end">
            <h4>You've seen everyone nearby</h4>
            <p>Check back later — new people join all the time.</p>
            <button class="mc-restart" data-restart>Restart</button>
          </div>`;
        stage.querySelector("[data-restart]").addEventListener("click", () => {
          index = 0; decisions = []; matchPending = null;
          render();
        });
        return;
      }

      const p = profiles[index];
      const next = profiles[index + 1];
      stage.innerHTML = `
        <div class="mc-stack">
          ${next ? cardHTML(next, "mc-peek") : ""}
          ${cardHTML(p, "")}
        </div>
        ${matchPending ? `
        <div class="mc-match" data-match>
          <h4>It's a match!</h4>
          <p>You and ${matchPending.name} liked each other.</p>
          <p class="mc-match__say">Say hi: “${matchPending.opener}”</p>
          <button class="mc-keep" data-keep>Keep browsing</button>
        </div>` : `
        <div class="mc-actions">
          <button class="mc-btn pass" data-act="pass" aria-label="Pass on ${p.name}">✕</button>
          <button class="mc-btn like" data-act="like" aria-label="Like ${p.name}">♥</button>
        </div>
        <div class="mc-actions__labels"><span>Pass</span><span>Like</span></div>`}`;

      const keep = stage.querySelector("[data-keep]");
      if (keep) keep.addEventListener("click", () => { matchPending = null; index++; render(); });

      stage.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
        const action = b.dataset.act;
        decisions.push({ action, name: p.name });
        if (onDecision) onDecision(action, p);
        if (action === "like" && p.match) { matchPending = p; render(); return; }
        index++;
        render();
      }));
    }

    render();
    return { render };
  }
  global.MatchCard = { MatchCard };
})(window);
