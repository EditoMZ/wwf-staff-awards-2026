import { initializeApp } from "./vendor/firebase-app.js";
import { connectAuthEmulator, getAuth, onAuthStateChanged, signInAnonymously, signInWithPopup, GoogleAuthProvider, signOut } from "./vendor/firebase-auth.js";
import { connectFirestoreEmulator, getFirestore, collection, doc, onSnapshot, getDoc, getDocs, setDoc, deleteDoc, writeBatch, serverTimestamp, query, limit } from "./vendor/firebase-firestore.js";

export async function makeFirebaseApi(config) {
  if (!config || !config.apiKey || String(config.apiKey).startsWith("COLE")) throw new Error("config");
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  if (config.emulator) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8080); }
  await new Promise(r => { const off = onAuthStateChanged(auth, () => { off(); r(); }); });
  if (!auth.currentUser) await signInAnonymously(auth);
  const uid = () => auth.currentUser.uid;
  const stateRef = doc(db, "config", "state"), secretRef = doc(db, "config", "secret"), tiesRef = doc(db, "config", "ties");
  const iso = v => v && v.toDate ? v.toDate().toISOString() : (v || "");
  let offBallots = null;
  async function canReadBallots() {
    try { await getDocs(query(collection(db, "ballots"), limit(1))); return true; } catch (e) { return false; }
  }
  const api = {
    onVoted: cb => onSnapshot(collection(db, "voted"), s => cb(Object.fromEntries(s.docs.map(d => [d.id, d.data()]))), () => {}),
    onState: cb => onSnapshot(stateRef, s => cb(s.exists() ? s.data() : null), () => {}),
    onBallots: cb => { offBallots?.(); offBallots = onSnapshot(collection(db, "ballots"), s => cb(s.docs.map(d => ({ ...d.data(), at: iso(d.data().at) }))), () => {}); },
    myBallotExists: async () => (await getDoc(doc(db, "ballots", uid()))).exists(),
    nameTaken: async id => (await getDoc(doc(db, "voted", id))).exists(),
    submit: async (voter, b) => {
      const batch = writeBatch(db);
      batch.set(doc(db, "ballots", uid()), { ...b, at: serverTimestamp() });
      batch.set(doc(db, "voted", voter), { at: serverTimestamp() });
      await batch.commit();
    },
    setState: p => setDoc(stateRef, p, { merge: true }),
    setCode: async c => {
      if (c) await setDoc(secretRef, { code: c }); else await deleteDoc(secretRef);
      await setDoc(stateRef, { codeRequired: !!c }, { merge: true });
    },
    onTies: f => onSnapshot(tiesRef, s => f(s.exists() ? s.data() : {}), () => f({})),
    setTie: (cid, ids) => setDoc(tiesRef, { [cid]: ids || [] }, { merge: true }),
    getCode: async () => { const s = await getDoc(secretRef); return s.exists() ? s.data().code : null; },
    resetAll: async () => {
      const [bs, vs] = await Promise.all([getDocs(collection(db, "ballots")), getDocs(collection(db, "voted"))]);
      const all = [...bs.docs, ...vs.docs];
      await deleteDoc(tiesRef).catch(() => {});
      for (let i = 0; i < all.length; i += 400) {
        const batch = writeBatch(db);
        all.slice(i, i + 400).forEach(d => batch.delete(d.ref));
        await batch.commit();
      }
      await setDoc(stateRef, { phase: "open", step: 0, results: [] }, { merge: true });
    },
    isAdminAlready: async () => await canReadBallots(),
    pinLogin: async pin => {
      const ref = doc(db, "admins", uid());
      if (!(await getDoc(ref)).exists()) {
        try { await setDoc(ref, { pin: String(pin), at: serverTimestamp() }); } catch (e) { return false; }
      }
      return await canReadBallots();
    },
    checkPin: async pin => {
      const ref = doc(db, "pinchecks", uid());
      try { await setDoc(ref, { pin: String(pin) }); } catch (e) { return false; }
      await deleteDoc(ref).catch(() => {});
      return true;
    },
    signInAdmin: async () => {
      await signInWithPopup(auth, new GoogleAuthProvider());
      if (await canReadBallots()) return true;
      await signOut(auth); await signInAnonymously(auth); return false;
    },
    signOutAdmin: async () => {
      offBallots?.(); offBallots = null;
      if (auth.currentUser.isAnonymous) { await deleteDoc(doc(db, "admins", uid())).catch(() => {}); return; }
      await signOut(auth); await signInAnonymously(auth);
    },
  };
  return api;
}
