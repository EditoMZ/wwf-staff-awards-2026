// Local preview only (open index.html?mock): in-memory data, no server.
export async function makeMockApi() {
  const store = { voted: {}, ballots: {}, state: { phase: "open" }, secret: null };
  const L = { voted: [], state: [], ballots: [] };
  const emit = () => { L.voted.forEach(f => f({ ...store.voted })); L.state.forEach(f => f({ ...store.state })); L.ballots.forEach(f => f(Object.values(store.ballots))); };
  const me = "device-" + Math.random().toString(36).slice(2);
  let admin = false;
  const deny = () => { const e = new Error("denied"); e.code = "permission-denied"; throw e; };
  if (/[?&]demo/.test(location.search)) { // demo data for local preview of results
    const { STAFF, CATS } = await import("./data.js"); let k = 0;
    const pick = (arr, i) => arr[Math.floor(Math.pow(((i * 7919 + k++ * 104729) % 1000) / 1000, 2.2) * arr.length)];
    STAFF.slice(0, 30).forEach((s, i) => { const votes = {}; CATS.forEach(c => { votes[c.id] = i % 9 == 0 ? "x" : pick(c.ids.filter(x => x != s.id), i); });
      if (i < 4) { votes.c1 = CATS[0].ids[1]; } if (i >= 4 && i < 8) votes.c1 = CATS[0].ids[2];
      store.ballots["d" + i] = { voter: s.id, votes, example: "" }; store.voted[s.id] = { at: 1 }; });
  }
  setTimeout(emit, 30);
  return {
    onVoted: f => { L.voted.push(f); }, onState: f => { L.state.push(f); }, onBallots: f => { L.ballots.push(f); emit(); },
    myBallotExists: async () => !!store.ballots[me], nameTaken: async id => !!store.voted[id],
    submit: async (voter, b) => {
      if (store.ballots[me] || store.voted[voter] || store.state.phase != "open" || Date.now() >= (store.state.closesAt ? +store.state.closesAt : Date.parse("2026-12-18T11:00:00+02:00"))) deny();
      if (store.secret && b.code != store.secret) deny();
      store.ballots[me] = { ...b, at: new Date().toISOString() }; store.voted[voter] = { at: 1 }; emit();
    },
    setState: async p => { Object.assign(store.state, p); emit(); },
    setCode: async c => { store.secret = c || null; store.state.codeRequired = !!c; emit(); },
    onTies: f => { L.ties = L.ties || []; L.ties.push(f); f({ ...(store.ties || {}) }); },
    setTie: async (cid, ids) => { store.ties = { ...(store.ties || {}), [cid]: ids || [] }; (L.ties || []).forEach(f => f({ ...store.ties })); },
    getCode: async () => store.secret,
    resetAll: async () => { store.voted = {}; store.ballots = {}; store.ties = {}; (L.ties || []).forEach(f => f({})); Object.assign(store.state, { phase: "open", step: 0, results: [] }); emit(); },
    isAdminAlready: async () => admin, signInAdmin: async () => (admin = true), signOutAdmin: async () => { admin = false; },
    pinLogin: async p => (admin = p == "teste123"), checkPin: async p => p == "teste123",
  };
}
