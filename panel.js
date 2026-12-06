// owlbear-extension/src/rules/wounds.js
function woundState(hp, max) {
  if (!Number.isFinite(hp) || !Number.isFinite(max) || max <= 0) return null;
  if (hp < 1) return "mortally";
  if (hp < Math.ceil(max / 2)) return "seriously";
  if (hp < max) return "lightly";
  return "healthy";
}

// owlbear-extension/src/rules/tips.js
var TIPS = {
  // ── Overlays
  "overlay.range": {
    title: "Range readout",
    text: "Distance between the two selected tokens in squares and metres (1 square = 2 m). Diagonals count as one square. The band sets the attack DV.",
    source: "core p.172; vault ground-combat.md; diagonals: Justin ruling 2026-12-06"
  },
  "overlay.move": {
    title: "Move reach",
    text: "One Move Action covers MOVE squares and may go diagonally. You cannot stop between squares. Mortally Wounded: MOVE -6, minimum 1.",
    source: "core p.169 (Move Action); vault ground-combat.md (Wound States)"
  },
  "overlay.suppress": {
    title: "Suppressive fire zone",
    text: "Costs an Action and 10 bullets. Everyone on foot, out of cover, in line of sight within 25 m (12 squares here) rolls WILL + Concentration against your REF + Autofire. A loser must spend their next Move getting into cover.",
    source: "core p.174; vault ground-combat.md; 12-square limit: Justin ruling 2026-12-06"
  },
  "overlay.blast": {
    title: "Explosive blast",
    text: "Hits everything in a 10 m by 10 m area (5 by 5 squares) centred on the target square. Damage is rolled once for all. A miss lets the GM shift where it lands. REF 8+ targets may dodge out of the area.",
    source: "core p.174; vault ground-combat-reference.md (Explosives & Area Effects)"
  },
  // ── Range bands and DV
  "dv.single": {
    title: "Range DV",
    text: "The DV to hit depends on weapon type and distance band. A defender with REF 8+ may dodge (DEX + Evasion + 1d10) instead. Ties go to the defender.",
    source: "core p.172; vault _system/config/tables/land-dv-table.md"
  },
  "dv.autofire": {
    title: "Autofire",
    text: "One Action and 10 bullets, using the Autofire skill and its own range table. Damage is 2d6 times how much you beat the DV, capped at x3 (SMG) or x4 (assault rifle). Cannot be an Aimed Shot. Autofire has no DV past 100 m.",
    source: "core p.173 with errata p.173; vault ground-combat.md"
  },
  "dv.thrown": {
    title: "Thrown weapons",
    text: "Always ROF 1, REF + Athletics vs a range DV, max 25 m. The printed DV is 16 at 0-6 m and 15 at 7-25 m (possible misprint, kept as printed).",
    source: "vault cemk-humanity-crits-thrown-weapon-types.md (CEMK p.11)"
  },
  "attack.aimed": {
    title: "Aimed shot",
    text: "-8 to the attack, ROF 1, uses the whole Other Action. Head hits do double damage after armour; a leg hit that gets through armour breaks the leg; a held-item hit makes them drop it.",
    source: "vault ground-combat.md (Aimed Shots)"
  },
  // ── Wound states
  "wound.lightly": {
    title: "Lightly Wounded",
    text: "Below full HP. No penalty.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.seriously": {
    title: "Seriously Wounded",
    text: "HP below half of max (rounded up). -2 to all Actions and Checks.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.mortally": {
    title: "Mortally Wounded",
    text: "HP below 1. -4 to all Actions and Checks, MOVE -6 (minimum 1), and a Death Save at the start of each Turn.",
    source: "vault ground-combat.md (Wound States)"
  },
  "wound.deathsave": {
    title: "Death Save",
    text: "Roll 1d10 plus your Death Save Penalty. Below BODY lives; BODY or higher, or a natural 10, dies. The penalty rises by 1 each save. Stabilising clears the roll-based increase.",
    source: "vault ground-combat.md (Death Saves)"
  },
  "wound.stabilize": {
    title: "Stabilisation",
    text: "TECH + First Aid or Paramedic + 1d10, one Action. DV 10 Lightly, 13 Seriously, 15 Mortally Wounded.",
    source: "vault ground-combat.md (Stabilization)"
  },
  // ── Cover
  "cover.binary": {
    title: "Cover is all or nothing",
    text: "You are in cover only if fully behind something that stops bullets. If an enemy has line of sight to you, you are not in cover. Enemies can move to get line of sight.",
    source: "vault _system/config/cover-rules (1).md; core p.182"
  },
  "cover.hp": {
    title: "Cover HP",
    text: "Material and thickness set how much damage cover takes before it is destroyed. Thin plaster, foam or plastic is not cover. Exact values are in the rules tables.",
    source: "core p.182; vault cover-rules (1).md"
  },
  "cover.explosive": {
    title: "Explosives vs cover",
    text: "Normal shots lose their excess damage when they break cover. If an explosive breaks the cover, the target takes the full damage.",
    source: "vault cover-rules (1).md; ground-combat-reference.md"
  },
  "cover.concealment": {
    title: "Concealment",
    text: "Smoke, darkness and fog give -4 to attacks against you but do not stop bullets.",
    source: "vault cover-rules (1).md; ground-combat.md (Stealth Infiltration)"
  },
  // ── Turn structure
  "turn.economy": {
    title: "A Turn",
    text: "One Move Action plus one other Action. ROF 2 weapons can split two attacks around the move; ROF 1 uses the whole Action.",
    source: "vault ground-combat.md (Action Economy)"
  },
  "turn.initiative": {
    title: "Initiative",
    text: "REF + 1d10, highest first. Ties re-roll. The order repeats each Round (3 seconds).",
    source: "vault ground-combat.md (Initiative)"
  },
  "turn.ambush": {
    title: "Ambush",
    text: "Every attacker must beat every defender (DEX + Stealth vs INT + Perception). One defender winning blows it and everyone rolls Initiative. If it works, attackers get one free ROF 1 attack each, and melee auto-hits.",
    source: "vault ground-combat.md (Combat Scenarios); CEMK p.11"
  },
  // ── Actions
  "action.shell": {
    title: "Shotgun shell",
    text: "One attack against DV13. If it hits, every target you can see in a 3 by 3 square directly in front of you takes 3d6, rolled once. REF 8+ targets can dodge individually. No Aimed Shot.",
    source: "core p.174; vault ground-combat-reference.md"
  },
  "action.grab": {
    title: "Grab",
    text: "DEX + Brawling, opposed. Win to grab the person or take an item from their hands. Both of you take -2 to all Actions while grappling. The grabbed one cannot Move and is dragged along. Only the grabber can let go for free.",
    source: "core p.177; vault ground-combat.md"
  },
  "action.choke": {
    title: "Choke",
    text: "Needs you as the grappler. Deals your BODY straight to HP, ignoring armour, but cannot take a target above 1 HP below 0 (they drop to 1 HP, Unconscious). Three Rounds in a row knocks them out regardless of HP.",
    source: "core p.177; vault ground-combat.md"
  },
  "action.throw": {
    title: "Throw",
    text: "A grappled person: your BODY straight to HP, armour ignored, grapple ends, they are Prone. Thrown weapons and grenades use REF + Athletics against DV16 (0-6 m) or DV15 (7-25 m), ROF 1, max 25 m. Melee weapons keep their damage but do not halve SP.",
    source: "core p.177 (person); CEMK p.11 via vault cemk-humanity-crits-thrown-weapon-types.md (objects; CEMK overrides Core)"
  },
  "action.hold": {
    title: "Hold Action",
    text: "Pick one Action and a trigger (an event or an initiative number). It cannot carry past the Round, the trigger cannot change, and you may choose not to act. Move and NET Actions cannot be held.",
    source: "core p.169"
  },
  "action.run": {
    title: "Run",
    text: "Spend your Action for a second Move Action. Only possible if you have already used your Move this Turn.",
    source: "core p.169"
  },
  "action.reload": {
    title: "Reload",
    text: "One Action to fully reload with a single ammo type; you cannot mix types in a magazine. Bows and crossbows never need reloading.",
    source: "core p.170"
  },
  "action.stabilize": {
    title: "Stabilize",
    text: "TECH + First Aid or Paramedic + 1d10 against DV10, 13 or 15 by wound state. A Mortally Wounded success returns them to 1 HP and Unconscious for a minute. You can do it to yourself.",
    source: "core p.186, p.222"
  },
  "action.martial": {
    title: "Martial Arts special moves",
    text: "Each form is its own skill. A special move has a requirement and a DV, and rolls like a normal attack. Some need WILL 8+ and use the whole Action. Full list is in the rules tables.",
    source: "vault martial-arts.md"
  },
  // ── Space and zero-G
  "zerog.move": {
    title: "Zero-G movement",
    text: "No normal Move Action. Push off an adjacent surface to travel at half ground speed, and keep drifting that way each turn until you anchor, push off again, or use thrust.",
    source: "vault zero-g-mechanics.md"
  }
};
var tip = (id) => TIPS[id] ?? null;
var woundTipId = (state) => ["lightly", "seriously", "mortally"].includes(state) ? `wound.${state}` : null;

// owlbear-extension/src/panel.js
var tipText = (id) => {
  const t = id && tip(id);
  return t ? `${t.title}: ${t.text} (${t.source})` : "";
};
function tipButton(host, getText) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tipbtn";
  b.textContent = "?";
  b.setAttribute("aria-label", "Explain this rule");
  const box = document.createElement("div");
  box.className = "tipbox";
  box.hidden = true;
  b.onclick = () => {
    const t = getText();
    box.textContent = t || "No rule note for this.";
    box.hidden = !box.hidden;
  };
  host.append(b);
  host.after(box);
}
var bridge = window.codeLockBridge;
var itemId = new URLSearchParams(location.search).get("item");
var $ = (id) => document.getElementById(id);
var GROUPS = [
  ["Body", ["prone", "grappled", "unconscious", "bleeding", "bleeding_out", "on_fire", "blinded", "deafened", "suppressed", "intoxicated", "poisoned"]],
  ["Cyber / Net", ["jacked_in", "hacked", "puppeted", "lured", "slowed", "impaired_movement", "sonic_shocked", "short_circuited", "cyberware_malfunction", "shard_ejected", "emp_stunned"]],
  ["Other", ["off_kilter"]]
];
var labelOf = (id) => id.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
if (!bridge || !itemId) {
  $("name").textContent = "No tracker here";
  $("msg").textContent = "This panel only works inside the GWS tracker.";
} else {
  const send = (extra) => bridge.send({ type: "edit-request", itemId, ...extra });
  for (const d of [-5, -1, 1, 5]) {
    const b = document.createElement("button");
    b.textContent = (d > 0 ? "+" : "") + d;
    b.onclick = () => send({ op: "hp", delta: d });
    $("hpbtns").appendChild(b);
  }
  const condBtns = {};
  for (const [group, ids] of GROUPS) {
    const h = document.createElement("div");
    h.className = "label";
    h.textContent = group;
    const row = document.createElement("div");
    row.className = "grid";
    for (const id of ids) {
      const b = document.createElement("button");
      b.textContent = labelOf(id);
      b.onclick = () => send({ op: "condition", condition: id });
      row.appendChild(b);
      condBtns[id] = b;
    }
    $("conds").append(h, row);
  }
  $("acted").title = tipText("turn.economy");
  let tipWound = null;
  tipButton($("sub"), () => tipText(tipWound) || tipText("wound.lightly").replace(/^[^:]*: /, "Wound states: "));
  $("acted").onclick = () => send({ op: "acted" });
  bridge.onMessage((msg) => {
    if (msg?.type !== "combatant-state" || msg.itemId !== itemId) return;
    if (msg.error) {
      $("name").textContent = "Not linked";
      $("msg").textContent = msg.error;
      return;
    }
    $("name").textContent = msg.name;
    $("msg").textContent = "";
    $("hp").innerHTML = `${msg.hp}<small> / ${msg.hpMax} HP</small>`;
    const r = Math.max(0, Math.min(1, msg.hp / (msg.hpMax || 1)));
    const col = r > 0.5 ? "var(--green)" : r > 0.25 ? "var(--amber)" : "var(--danger)";
    $("fill").style.width = `${r * 100}%`;
    $("fill").style.background = col;
    $("fill").style.color = col;
    const ws = woundState(msg.hp, msg.hpMax);
    const wid = woundTipId(ws);
    $("hp").title = tipText(wid) || tipText("wound.lightly").replace(/^[^:]*: /, "Wound states: ");
    tipWound = wid;
    $("sub").title = tipText(wid);
    $("subtext").textContent = (wid ? `${ws} wounded \xB7 ` : "") + (msg.conditions.length ? `${msg.conditions.length} condition${msg.conditions.length > 1 ? "s" : ""}` : "no conditions");
    $("dot").classList.add("on");
    for (const [id, b] of Object.entries(condBtns)) b.classList.toggle("on", msg.conditions.includes(id));
    const list = (el, rows) => {
      el.replaceChildren(...(rows.length ? rows : ["none"]).map((t) => {
        const d = document.createElement("div");
        d.textContent = t;
        return d;
      }));
    };
    list($("weapons"), (msg.weapons ?? []).map((w) => `${w.name}${w.dmg ? ` \xB7 ${w.dmg}` : ""}${w.ammo ? ` \xB7 ${w.ammo}` : ""}`));
    list($("gear"), msg.gear ?? []);
    $("acted").textContent = msg.actionDone ? "Acted \u2713 (click to undo)" : "Mark acted";
  });
  bridge.send({ type: "hello", role: "popover" });
  send({ op: "get" });
}
