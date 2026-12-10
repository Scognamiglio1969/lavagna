// SCHOOL · Banco — sotto ogni video, una riga di grandi icone con tutto quello che serve per studiare:
// trascrizione, appunti, spiegamelo semplice, altri che ne parlano, chi parla e fonti, il contrario,
// sottotitoli in due lingue, modalità studio, il percorso dell'argomento. Ogni icona apre il suo pannello sotto la riga.
// Qui anche livello e tappa di un video (per i Percorsi e il filtro per livello nelle pagine argomento).

const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tempo = (x) => { x = Math.max(0, Math.floor(Number(x) || 0)); const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), s = String(x % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`; };

const P = {
  en: {
    entraT: "SCHOOL is for those who have their own Lavagna", entraSotto: "Create it here in one tap, then add your free Gemini key and everything works.",
    chiaveT: "Your Gemini key (free)", chiaveSotto: "SCHOOL's tools use Gemini, Google's AI. Everyone uses their own key: it is free and takes a minute.",
    passi: ["Open <a href=\"https://aistudio.google.com/apikey\" target=\"_blank\" rel=\"noopener\">Google AI Studio ↗</a> and sign in with your Google account.", "Press «Create API key».", "If it asks, choose «Create API key in new project».", "Press «Copy key» (the key is one long line: it starts with «AQ.» or «AIza») and paste it here."],
    incollaChiave: "Paste your key (AIza… or AQ.…)", salvaChiave: "Save and continue", verifico: "Checking the key with Google…",
    chiaveNote: "No credit card: Google's free plan is enough to study every day. Your key is kept in your Lavagna, encrypted: it works on all your devices and you won't be asked again. Lavagna uses it only for your requests to Gemini, and keeps a fingerprint to check that each key belongs to one person only. On the free plan Google may use what you send to improve its services. «Remove» deletes it completely.",
    errFormato: "This does not look like a key: it is one long line that starts with AIza or AQ., with no spaces.", errNonValida: "Google says this key does not work: check you copied all of it.",
    errGiaUsata: "This key is already linked to another Lavagna: everyone must use their own.", errQuota: "Your key has used up today's free requests: try again tomorrow.",
    chiaveOk: "Gemini key: ready", cambiaChiave: "change", togliChiave: "remove", chiaveAltroDispositivo: "On this device your key is missing: paste it again (the same as before is fine).",
    giaPronto: "Already made for this video", schema: "outline", aspetto: "Still waiting for:", esportatoSenza: (x) => `Done, the file is in your downloads, but without: ${x} (Gemini did not answer in time; try again later and they will be ready).`,
    rispostaGoogle: "Google answered:", lento: "Gemini is slow right now. I keep going: you can close this, the answer will be ready next time you open it.",
    esporta: "Export", esportaSotto: "Choose what to put in the document. What is not ready yet gets made now (it can take half a minute).", preparo: "Preparing…",
    esportato: "Done: the file is in your downloads.", erroreEsporta: "The export did not work: try again.", pdfTipo: "Study sheet", creatoIl: "Created on",
    audio: "Study audio", soloaudio: "Audio only", scarica: "Download",
    audioSotto: "A spoken recap of this video, read by Gemini's voice: the main ideas and a few questions with their answers. Download it and listen offline.",
    scaricaAudio: "Download the audio (.wav)", copione: "Read the script", soloSotto: "The video is hidden: you only hear it. The chapters (§) help you jump around.", tornaVideo: "Show the video",
    indietro10: "Back 10 seconds", avanti10: "Forward 10 seconds", archivioSotto: "This video is on Internet Archive: you can download it. Check its licence first.", licenza: "Licence", nessunFile: "No downloadable file found.", paginaArchivio: "Its page on Internet Archive",
    chiedi: "Ask the video", capitoli: "Chapters", carte: "Flashcards", chieste: "Your questions to the video",
    chiediPh: "Ask anything about this video…", chiediB: "Ask", chiediNota: "Gemini answers only with what the video says, and tells you the minute. If the video does not talk about it, it says so.",
    nonNelVideo: "Not in this video", pensoRisposta: "Looking for the answer in the video…", errDomanda: "Write a slightly longer question.",
    gira: "Turn over", mescola: "Shuffle", prec: "Previous", succ: "Next", fronte: "Front", retro: "Back", scaricaAnki: "Download for Anki (.txt)", toccaGira: "Tap the card to turn it over",
    tre: "3 key points", mappa: "Mind map", domande: "Review questions", tempo: "Timeline", scaricaMappa: "Download the map (SVG)", ingrandisci: "Tap to enlarge, tap again to close", mostraRisposta: "Show the answer",
    nessunaData: "This video does not talk about dates: no timeline here.", vaiAlMinuto: "Play from here",
    banco: "Desk", tr: "Transcript", ap: "Notes", semplice: "Explain it simply", simili: "Others who talk about it", chi: "Who is speaking", contrario: "The other side",
    lingue: "Two languages", studio: "Study mode", percorso: "Topic path",
    attesa: "Reading the video…", attesaAI: "Reading the video… the first time takes about 20 seconds, then it is instant for everyone.", controlla: "Made by AI from the transcript: check the facts (AI can be wrong).", riassunto: "In short", punti: "Key ideas", glossario: "Words to know",
    troppe: "Enough for today from here: try again tomorrow.", erroreAI: "It did not work now: try again in a while.",
    nessunSimile: "No other transcribed video talks about this yet. The archive grows every day.", parlanoDi: "Moments in other videos about:",
    canale: "Channel", fonti: "Sources cited in the description", nessunaFonte: "The description cites no sources. That does not mean it is wrong: it means you can't check from here.",
    altriLink: (n) => `${n} other links (social, shop, sponsors) left out.`, ente: "Institution", sceltoAMano: "Lavagna's channels are chosen by hand; here you see what the video itself declares.",
    tesi: "What this video holds", opposta: "The other side", altraParte: "Videos in Lavagna on the other side", nessunaAltra: "No video in Lavagna holds this position yet.", cercaAltrove: "Search it →",
    lingueSotto: "Under the video: the words as they are said, and the translation. Choose the second language:", spegni: "Turn off", senzaTr: "This video has no transcript yet.",
    studioSotto: "Only the video, the transcript and your notes. Press Esc or the button to come back.", esciStudio: "✕ Leave study mode",
    percorsoVai: (n) => `Open the path of «${n}» →`,
  },
  it: {
    entraT: "SCHOOL è per chi ha la sua Lavagna", entraSotto: "La crei qui con un tocco, poi aggiungi la tua chiave Gemini gratuita e funziona tutto.",
    chiaveT: "La tua chiave Gemini (gratuita)", chiaveSotto: "Gli strumenti di SCHOOL usano Gemini, l'intelligenza artificiale di Google. Ognuno usa la sua chiave: è gratuita e si fa in un minuto.",
    passi: ["Apri <a href=\"https://aistudio.google.com/apikey\" target=\"_blank\" rel=\"noopener\">Google AI Studio ↗</a> ed entra con il tuo account Google.", "Premi «Create API key» (Crea chiave API).", "Se te lo chiede, scegli «Create API key in new project» (in un nuovo progetto).", "Premi «Copy key» (la chiave è una riga lunga che comincia con «AQ.» oppure «AIza») e incollala qui."],
    incollaChiave: "Incolla la tua chiave (AIza… o AQ.…)", salvaChiave: "Salva e continua", verifico: "Controllo la chiave con Google…",
    chiaveNote: "Niente carta di credito: il piano gratuito di Google basta per studiare ogni giorno. La chiave resta nella tua Lavagna, cifrata: funziona su tutti i tuoi dispositivi e non te la chiediamo più. Lavagna la usa solo per le tue richieste a Gemini, e tiene un'impronta per controllare che ogni chiave sia di una sola persona. Con il piano gratuito Google può usare i testi inviati per migliorare i suoi servizi. «Togli» la cancella del tutto.",
    errFormato: "Non sembra una chiave: è una riga lunga che comincia con AIza oppure con AQ., senza spazi.", errNonValida: "Google dice che questa chiave non funziona: controlla di averla copiata tutta.",
    errGiaUsata: "Questa chiave è già collegata a un'altra Lavagna: ognuno deve usare la sua.", errQuota: "La tua chiave ha finito le richieste gratuite di oggi: riprova domani.",
    chiaveOk: "Chiave Gemini: pronta", cambiaChiave: "cambia", togliChiave: "togli", chiaveAltroDispositivo: "Su questo dispositivo la tua chiave non c'è: incollala di nuovo (va bene la stessa di prima).",
    giaPronto: "Già fatto per questo video", schema: "schema", aspetto: "Aspetto ancora:", esportatoSenza: (x) => `Fatto, il file è nei tuoi download, ma senza: ${x} (Gemini non ha risposto in tempo; riprova più tardi e saranno pronti).`,
    rispostaGoogle: "Risposta di Google:", lento: "Gemini in questo momento è lento. Vado avanti: puoi anche chiudere, la risposta sarà pronta la prossima volta che lo apri.",
    esporta: "Esporta", esportaSotto: "Scegli cosa mettere nel documento. Quello che non è ancora pronto si prepara adesso (può volerci mezzo minuto).", preparo: "Preparo…",
    esportato: "Fatto: il file è nei tuoi download.", erroreEsporta: "L'export non è riuscito: riprova.", pdfTipo: "Scheda di studio", creatoIl: "Creata il",
    audio: "Audio del ripasso", soloaudio: "Solo audio", scarica: "Scarica",
    audioSotto: "Un ripasso parlato di questo video, letto dalla voce di Gemini: le idee principali e qualche domanda con la sua risposta. Scaricalo e ascoltalo anche senza rete.",
    scaricaAudio: "Scarica l'audio (.wav)", copione: "Leggi il copione", soloSotto: "Il video è nascosto: lo senti soltanto. I Capitoli (§) aiutano a saltare da una parte all'altra.", tornaVideo: "Mostra il video",
    indietro10: "Indietro di 10 secondi", avanti10: "Avanti di 10 secondi", archivioSotto: "Questo video è su Internet Archive: si può scaricare. Controlla prima la licenza.", licenza: "Licenza", nessunFile: "Nessun file da scaricare.", paginaArchivio: "La sua pagina su Internet Archive",
    chiedi: "Chiedi al video", capitoli: "Capitoli", carte: "Flashcard", chieste: "Le tue domande al video",
    chiediPh: "Chiedi qualcosa su questo video…", chiediB: "Chiedi", chiediNota: "Gemini risponde solo con quello che dice il video, e ti dice il minuto. Se il video non ne parla, te lo dice.",
    nonNelVideo: "Non è nel video", pensoRisposta: "Cerco la risposta nel video…", errDomanda: "Scrivi una domanda un po' più lunga.",
    gira: "Gira", mescola: "Mescola", prec: "Precedente", succ: "Successiva", fronte: "Davanti", retro: "Dietro", scaricaAnki: "Scarica per Anki (.txt)", toccaGira: "Tocca la carta per girarla",
    tre: "Tre punti", mappa: "Mappa mentale", domande: "Domande per ripassare", tempo: "Linea del tempo", scaricaMappa: "Scarica la mappa (SVG)", ingrandisci: "Tocca per ingrandire, tocca di nuovo per chiudere", mostraRisposta: "Mostra la risposta",
    nessunaData: "Questo video non parla di date: qui non c'è una linea del tempo.", vaiAlMinuto: "Guarda da qui",
    banco: "Banco", tr: "Trascrizione", ap: "Appunti", semplice: "Spiegamelo semplice", simili: "Altri che ne parlano", chi: "Chi parla", contrario: "Il contrario",
    lingue: "Due lingue", studio: "Modalità studio", percorso: "Percorso",
    attesa: "Leggo il video…", attesaAI: "Leggo il video… la prima volta ci vogliono circa 20 secondi, poi è subito pronto per tutti.", controlla: "Fatto dall'AI sulla trascrizione: controlla i fatti (l'AI può sbagliare).", riassunto: "In breve", punti: "Le idee chiave", glossario: "Parole da sapere",
    troppe: "Per oggi basta da qui: riprova domani.", erroreAI: "Ora non è riuscito: riprova fra un po'.",
    nessunSimile: "Nessun altro video trascritto ne parla ancora. L'archivio cresce ogni giorno.", parlanoDi: "Momenti di altri video su:",
    canale: "Canale", fonti: "Fonti citate nella descrizione", nessunaFonte: "La descrizione non cita fonti. Non vuol dire che sia sbagliato: vuol dire che da qui non lo puoi controllare.",
    altriLink: (n) => `${n} altri link (social, negozio, sponsor) lasciati fuori.`, ente: "Istituzione", sceltoAMano: "I canali di Lavagna sono scelti a mano; qui vedi cosa dichiara il video stesso.",
    tesi: "Cosa sostiene questo video", opposta: "L'altra parte", altraParte: "Video di Lavagna dall'altra parte", nessunaAltra: "Nessun video di Lavagna sostiene ancora questa posizione.", cercaAltrove: "Cercala →",
    lingueSotto: "Sotto il video: le parole come vengono dette, e la traduzione. Scegli la seconda lingua:", spegni: "Spegni", senzaTr: "Questo video non ha ancora la trascrizione.",
    studioSotto: "Solo il video, la trascrizione e i tuoi appunti. Premi Esc o il pulsante per tornare.", esciStudio: "✕ Esci dalla modalità studio",
    percorsoVai: (n) => `Apri il percorso di «${n}» →`,
  },
};
const NOMI_LINGUE = { it: "Italiano", en: "English", es: "Español", de: "Deutsch", fr: "Français" };

// ——— livello e tappa: dal titolo, dal canale, dalla descrizione e dalla durata ———
export const LIVELLI = ["medie", "liceo", "universita", "divulgazione"];
export function livello(v) {
  const x = `${v.titolo || ""} ${v.nomeCanale || ""} ${(v.descrizione || "").slice(0, 300)}`.toLowerCase();
  if (/scuola media|scuole medie|per bambini|bambini|kids|for kids|elementari|primaria|grundschule|niños|enfants|\beli5\b|to a 5 year old/.test(x)) return "medie";
  if (/universit|lecture|vorlesung|cours magistral|clase magistral|professor|seminar|colloquium|opencourseware|\bmit\b|stanford|harvard|yale|oxford|cambridge|lezione universitaria|corso di laurea/.test(x) || (v.durata || 0) > 3000) return "universita";
  if (/liceo|maturit|high school|a-level|gcse|\bap\b|abitur|bachillerato|selectividad|esame di stato|interrogazione|ripasso|per la scuola|lezione di|spiegazione/.test(x)) return "liceo";
  return "divulgazione";
}
// quanto è «da primi passi» (negativo) o «da approfondire» (positivo) un video: serve a ordinare i Percorsi
export function peso(v) {
  const x = `${v.titolo || ""}`.toLowerCase(), d = v.durata || 0, l = livello(v);
  let p = 0;
  if (/introduz|intro\b|cos'?è|che cos|what is|what are|explained|spiegat|in \d+ minut|basics|le basi|for beginners|principianti|semplice|easy|simple|qu'est-ce|was ist|qué es|in breve|in pillole|why do|perché|how does|come funziona/.test(x)) p -= 2;
  if (/approfond|deep dive|in depth|in-depth|lecture|corso|completa|full course|documentar|storia completa|seminar|vorlesung|conferenza/.test(x)) p += 2;
  if (d) p += d <= 480 ? -1 : d >= 2700 ? 2 : d >= 1500 ? 1 : 0;
  if (l === "universita") p += 2; if (l === "medie") p -= 2;
  return p;
}
// le tre tappe: dai più introduttivi ai più approfonditi, divisi in tre parti uguali (così nessuna resta vuota)
export function tappe(lista, quanti = 12) {
  const ord = [...lista].sort((a, b) => peso(a) - peso(b) || (a.durata || 0) - (b.durata || 0));
  const terzo = Math.ceil(ord.length / 3);
  return [0, 1, 2].map((i) => ord.slice(i * terzo, (i + 1) * terzo).sort((a, b) => (b.viste || 0) - (a.viste || 0)).slice(0, quanti));
}

// ——— la riga e i pannelli ———
export function banco(dove, v, A) {
  const p = (k, ...a) => { const x = P[A.ui()]?.[k] ?? P.en[k]; return typeof x === "function" ? x(...a) : x; };
  const yt = /^[\w-]{11}$/.test(v.id), ia = v.fonte === "ia" || String(v.id).startsWith("ia:");
  const ICONE = [
    yt && ["tr", "☰"], yt && ["ap", "✎"], yt && ["chiedi", "¿"], yt && ["semplice", "✧"], yt && ["tre", "③"], yt && ["mappa", "✺"], yt && ["capitoli", "§"], yt && ["domande", "?"], yt && ["carte", "▭"], yt && ["tempo", "⟿"],
    yt && ["audio", "♫"], yt && ["soloaudio", "♪"], ia && ["scarica", "⇩"],
    yt && ["simili", "⇄"], yt && ["dibattiti", "attualita", "filosofia"].includes(v.cat) && ["contrario", "⚖"], yt && ["esporta", "⤓"], ["studio", "◐"],
  ].filter(Boolean);
  const AI = ["semplice", "tre", "mappa", "domande", "tempo", "contrario", "capitoli", "carte", "chiedi", "audio"];
  let aperto = null, chiudiPannello = () => {};
  dove.innerHTML = `<section class="banco" aria-label="SCHOOL · ${p("banco")}">
    <h2 class="banco-t"><b>SCHOOL</b> · ${p("banco")}</h2>
    <div class="banco-riga" role="toolbar">${ICONE.map(([k, ic]) => `<button class="bi" data-k="${k}" aria-pressed="false"><span class="bi-ic" aria-hidden="true">${ic}</span><span class="bi-n">${p(k)}</span></button>`).join("")}</div>
    <div class="banco-pannello" id="bancoP" hidden></div></section>`;
  const pannello = dove.querySelector("#bancoP");
  const inStudio = () => document.body.classList.contains("modo-studio");
  const segna = () => dove.querySelectorAll(".bi").forEach((b) => {
    const on = b.dataset.k === aperto || (b.dataset.k === "studio" && inStudio()) || (b.dataset.k === "soloaudio" && !!soloAudio.attivo);
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
  });
  const apri = async (k, forza = false) => {
    if (aperto === k && !forza) { chiudiPannello(); chiudiPannello = () => {}; aperto = null; pannello.hidden = true; pannello.innerHTML = ""; segna(); return; }
    chiudiPannello(); chiudiPannello = () => {};
    aperto = k; pannello.hidden = false; segna();
    pannello.innerHTML = k === "chiedi" ? "" : `<p class="sotto bp-attesa">${p(AI.includes(k) ? "attesaAI" : "attesa")}</p>`;
    // se Gemini è lento lo si dice, invece di far girare la rotellina all'infinito
    if (AI.includes(k)) setTimeout(() => { const w = pannello.querySelector(".bp-attesa"); if (aperto === k && w && !w.dataset.lento) { w.dataset.lento = "1"; w.insertAdjacentHTML("afterend", `<p class="bp-nota">${p("lento")}</p>`); } }, 45000);
    if (k === "tr" || k === "ap") { A.memo.set("schedaStudio", k); const x = A.pannelloVideo(pannello, { id: v.id, titolo: v.titolo, nomeCanale: v.nomeCanale, durata: v.durata }, A.lettore); x.video?.(v); chiudiPannello = () => x.chiudi(); return; }
    return ({ semplice, tre, mappa, domande, tempo: lineaTempo, simili, contrario, esporta, capitoli, carte, chiedi: chiediVideo, audio: audioRipasso, scarica: scaricaArchivio })[k]?.();
  };
  // la porta di SCHOOL: prima la propria Lavagna (passkey), poi la propria chiave Gemini per gli strumenti con l'AI
  const CON_AI = [...AI, "esporta"];
  const chiaveQui = () => A.memo.get("chiaveGemini", "");
  const pronta = () => !!A.io()?.gemini; // la chiave è salvata (cifrata) nella propria Lavagna: vale su ogni dispositivo
  function porta(k) {
    if (!A.io()) { mostraEntra(k); return false; }
    if (CON_AI.includes(k) && !pronta()) { mostraChiave(k); return false; }
    return true;
  }
  function apriPannello(k) { chiudiPannello(); chiudiPannello = () => {}; aperto = k; pannello.hidden = false; segna(); }
  function mostraEntra(k) {
    apriPannello(k);
    pannello.innerHTML = `<div class="bp-porta"><h3>🔑 ${p("entraT")}</h3><p>${p("entraSotto")}</p><div id="bpConto"></div></div>`;
    A.moduloConto(pannello.querySelector("#bpConto"), async () => { await A.caricaIo(); disegnaStato(); aperto = null; if (porta(k)) apri(k); });
  }
  function mostraChiave(k, avviso = "") {
    apriPannello(k);
    const altrove = false;
    pannello.innerHTML = `<div class="bp-porta"><h3>✦ ${p("chiaveT")}</h3><p>${p("chiaveSotto")}</p>
      ${altrove || avviso ? `<p class="bp-avviso">${avviso || p("chiaveAltroDispositivo")}</p>` : ""}
      <ol class="bp-passi">${p("passi").map((x) => `<li>${x}</li>`).join("")}</ol>
      <form class="bp-chiave"><input type="password" autocomplete="off" spellcheck="false" placeholder="${p("incollaChiave")}" aria-label="${p("incollaChiave")}" required>
        <button class="bott on">${p("salvaChiave")}</button></form><p class="msg" role="status"></p>
      <p class="bp-nota">${p("chiaveNote")}</p></div>`;
    const f = pannello.querySelector(".bp-chiave"), msg = pannello.querySelector(".msg");
    f.onsubmit = async (e) => {
      e.preventDefault();
      const chiave = f.querySelector("input").value.replace(/\s+/g, "");
      if (!/^[\w.-]{30,200}$/.test(chiave)) { msg.textContent = p("errFormato"); return; }
      msg.textContent = p("verifico"); f.querySelector("button").disabled = true;
      const r = await fetch("/api/conto/gemini", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chiave }) }).catch(() => null);
      const d = await r?.json().catch(() => ({})) || {};
      f.querySelector("button").disabled = false;
      if (!r?.ok) { msg.textContent = { formato: p("errFormato"), nonValida: p("errNonValida"), giaUsata: p("errGiaUsata") }[d.errore] || p("erroreAI"); return; }
      A.memo.set("chiaveGemini", ""); if (A.io()) A.io().gemini = true; // ora sta nella Lavagna, non serve più tenerla nel browser
      disegnaStato(); aperto = null; apri(k);
    };
  }
  // in alto a destra nel Desk: lo stato della chiave, da cambiare o togliere
  function disegnaStato() {
    const st = dove.querySelector(".banco-stato"); if (!st) return;
    st.innerHTML = pronta() ? `✓ ${p("chiaveOk")} · <button class="link" data-c="cambia">${p("cambiaChiave")}</button> · <button class="link" data-c="togli">${p("togliChiave")}</button>` : "";
  }
  dove.querySelector(".banco-t").insertAdjacentHTML("beforeend", `<span class="banco-stato"></span>`);
  dove.querySelector(".banco-stato").onclick = async (e) => {
    const c = e.target.closest("[data-c]")?.dataset.c; if (!c) return;
    if (c === "cambia") return mostraChiave(aperto && CON_AI.includes(aperto) ? aperto : "semplice");
    await fetch("/api/conto/gemini-togli", { method: "POST" }).catch(() => {});
    A.memo.set("chiaveGemini", ""); if (A.io()) A.io().gemini = false; disegnaStato();
    if (aperto && CON_AI.includes(aperto)) mostraChiave(aperto);
  };
  disegnaStato();
  // ✓ sulle icone degli strumenti già fatti per questo video (nella lingua dell'interfaccia), e su Appunti/Trascrizione se ci sono
  const fatti = new Set();
  const spunta = (k) => { fatti.add(k); const b = dove.querySelector(`.bi[data-k="${k}"]`); if (b && !b.querySelector(".bi-fatto")) b.insertAdjacentHTML("beforeend", `<span class="bi-fatto" title="${p("giaPronto")}" aria-label="${p("giaPronto")}">✓</span>`); };
  if (yt) {
    fetch(`/api/banco/pronti/${v.id}?ui=${A.ui()}`).then((r) => (r.ok ? r.json() : { pronti: [] })).then((x) => (x.pronti || []).forEach(spunta)).catch(() => {});
    A.trascrizione(v.id).then((t) => { if (t?.righe?.length) spunta("tr"); }).catch(() => {});
    A.appuntiDi?.(v.id).then((l) => { if (l?.length) spunta("ap"); }).catch(() => {});
    if (A.memo.get(`chieste:${v.id}`, []).length) spunta("chiedi");
  }
  dove.querySelector(".banco-riga").onclick = (e) => {
    const b = e.target.closest(".bi"); if (!b) return;
    if (b.dataset.k === "studio") return studio(!inStudio());
    if (b.dataset.k === "soloaudio") return soloAudioCambia();
    if (aperto === b.dataset.k) return apri(b.dataset.k);
    if (porta(b.dataset.k)) apri(b.dataset.k);
  };
  const chiedi = async (cosa) => {
    const r = await fetch(`/api/banco/${cosa}/${v.id}?ui=${A.ui()}`, { headers: { "x-gemini-key": chiaveQui() } }).catch(() => null);
    const d = await r?.json().catch(() => ({})) || {};
    return { ok: !!r?.ok, stato: r?.status || 0, d };
  };
  // una risposta dell'AI: se manca la trascrizione si chiede, se non va si dice perché
  async function daAI(cosa, disegna) {
    const { ok, stato, d } = await chiedi(cosa);
    if (aperto !== cosa && !(cosa === "tempo" && aperto === "tempo")) return;
    if (ok) { spunta(cosa); return disegna(d); }
    if (d.errore === "trascrizione") { const t = await A.trascrizione(v.id); return A.chiediTrascrizione(pannello, v.id, t.fonte, () => { if (aperto === cosa) apri(cosa, true); }); }
    if (stato === 401) return mostraEntra(cosa);
    if (d.errore === "chiave" || d.errore === "nonValida") return mostraChiave(cosa, d.errore === "nonValida" ? p("errNonValida") : "");
    pannello.innerHTML = `<p class="sotto">${d.errore === "quota" ? p("errQuota") : stato === 429 ? p("troppe") : p("erroreAI")}</p>${d.dettaglio ? `<p class="bp-nota">${p("rispostaGoogle")} ${esc(d.dettaglio)}</p>` : ""}`;
  }
  const nota = () => `<p class="bp-nota">${p("controlla")}</p>`;
  const vai = (sec) => { try { A.lettore()?.vai?.(sec); A.lettore()?.play?.(); } catch {} };

  // ✧ spiegamelo semplice
  const semplice = () => daAI("semplice", (d) => {
    pannello.innerHTML = `<div class="bp-semplice"><div><h3>${p("riassunto")}</h3><p class="bp-riass">${esc(d.riassunto)}</p>
        ${d.punti?.length ? `<h3>${p("punti")}</h3><ul>${d.punti.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>
      ${d.glossario?.length ? `<div><h3>${p("glossario")}</h3><dl class="st-glossario">${d.glossario.map((g) => `<dt>${esc(g.termine)}</dt><dd>${esc(g.spiegazione)}</dd>`).join("")}</dl></div>` : ""}</div>${nota()}`;
  });
  // ③ tre punti
  const tre = () => daAI("tre", (d) => {
    pannello.innerHTML = `<ol class="bp-tre">${d.punti.map((x, i) => `<li><span class="bp-tre-n">${i + 1}</span><div>${x.titolo ? `<strong>${esc(x.titolo)}</strong>` : ""}<p>${esc(x.testo)}</p></div></li>`).join("")}</ol>${nota()}`;
  });
  // ✺ mappa mentale del video
  const mappa = () => daAI("mappa", (d) => {
    const svg = A.svgMappa(d.testo, d.centro || v.titolo);
    pannello.innerHTML = `<div class="bp-mappa">${svg}</div><p><button class="bott piccolo" id="bpScaricaMappa">⤓ ${p("scaricaMappa")}</button></p>${nota()}`;
    // un tocco sulla mappa la apre in grande, un altro la richiude
    const m = pannello.querySelector(".bp-mappa");
    m.title = p("ingrandisci"); m.onclick = () => m.classList.toggle("grande");
    pannello.querySelector("#bpScaricaMappa").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
      a.download = `mappa-${(v.titolo || v.id).normalize("NFD").replace(/[^\w]+/g, "-").slice(0, 50).toLowerCase()}.svg`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    };
  });
  // § capitoli: l'indice del video, un tocco e il video riparte da lì
  const capitoli = () => daAI("capitoli", (d) => {
    pannello.innerHTML = `<ol class="bp-capitoli">${d.capitoli.map((c) => `<li><button class="bp-min" data-sec="${c.sec}">▶ ${tempo(c.sec)}</button><div><strong>${esc(c.titolo)}</strong>${c.riassunto ? `<p>${esc(c.riassunto)}</p>` : ""}</div></li>`).join("")}</ol>${nota()}`;
    pannello.querySelector(".bp-capitoli").onclick = (e) => { const b = e.target.closest("[data-sec]"); if (b) vai(Number(b.dataset.sec)); };
  });

  // ▭ flashcard: si girano e si scorrono come vuoi (niente giuste/sbagliate); si scaricano per Anki
  const carte = () => daAI("carte", (d) => {
    let lista = [...d.carte], i = 0, girata = false;
    const disegna = () => {
      const c = lista[i];
      pannello.innerHTML = `<div class="bp-carte"><button class="bp-carta${girata ? " girata" : ""}" aria-label="${p("gira")}">
          <span class="bp-faccia davanti"><small>${p("fronte")}</small>${esc(c.fronte)}</span><span class="bp-faccia dietro"><small>${p("retro")}</small>${esc(c.retro)}</span></button>
        <div class="bp-carte-comandi"><button class="bott" data-c="prec" ${i === 0 ? "disabled" : ""}>← ${p("prec")}</button><span class="bp-conta">${i + 1} / ${lista.length}</span>
          <button class="bott on" data-c="gira">↻ ${p("gira")}</button><button class="bott" data-c="succ" ${i === lista.length - 1 ? "disabled" : ""}>${p("succ")} →</button></div>
        <p class="bp-carte-altro"><button class="link" data-c="mescola">⤮ ${p("mescola")}</button> · <button class="link" data-c="anki">⤓ ${p("scaricaAnki")}</button></p></div>${nota()}`;
      pannello.querySelector(".bp-carta").onclick = () => { girata = !girata; pannello.querySelector(".bp-carta").classList.toggle("girata", girata); };
      pannello.querySelector(".bp-carte").addEventListener("click", (e) => {
        const c2 = e.target.closest("[data-c]")?.dataset.c; if (!c2) return;
        if (c2 === "gira") { girata = !girata; pannello.querySelector(".bp-carta").classList.toggle("girata", girata); return; }
        if (c2 === "prec" && i > 0) { i--; girata = false; }
        if (c2 === "succ" && i < lista.length - 1) { i++; girata = false; }
        if (c2 === "mescola") { lista = lista.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); i = 0; girata = false; }
        if (c2 === "anki") {
          const testo = lista.map((x) => `${x.fronte.replace(/[\t\n]/g, " ")}\t${x.retro.replace(/[\t\n]/g, " ")}`).join("\n");
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([testo], { type: "text/plain;charset=utf-8" }));
          a.download = `flashcard-${(v.titolo || v.id).normalize("NFD").replace(/[^\w]+/g, "-").slice(0, 40).toLowerCase()}.txt`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800);
          return;
        }
        disegna();
      });
    };
    disegna();
  });

  // ¿ chiedi al video: le domande restano in questo browser, per questo video; le risposte vengono solo dal video
  function chiediVideo() {
    const chiaveStoria = `chieste:${v.id}`;
    const storia = () => A.memo.get(chiaveStoria, []);
    pannello.innerHTML = `<form class="bp-chiedi"><input maxlength="300" placeholder="${p("chiediPh")}" aria-label="${p("chiediPh")}" required><button class="bott on">${p("chiediB")}</button></form>
      <p class="bp-nota">${p("chiediNota")}</p><div class="bp-qa"></div>`;
    const lista = pannello.querySelector(".bp-qa"), f = pannello.querySelector(".bp-chiedi");
    const qa = (x) => `<div class="bp-qa-voce${x.nelVideo === false ? " fuori" : ""}"><p class="bp-q">${esc(x.d)}</p>${x.attesa ? `<p class="sotto bp-attesa">${p("pensoRisposta")}</p>` : `<p class="bp-r">${x.nelVideo === false ? `<span class="bp-etichetta">${p("nonNelVideo")}</span> ` : ""}${esc(x.r)}</p>
      ${x.sec?.length ? `<p class="bp-min-riga">${x.sec.map((sec) => `<button class="bp-min" data-sec="${sec}">▶ ${tempo(sec)}</button>`).join("")}</p>` : ""}`}</div>`;
    const disegna = (attesa) => { lista.innerHTML = [attesa, ...storia()].filter(Boolean).map(qa).join(""); };
    disegna();
    lista.onclick = (e) => { const b = e.target.closest("[data-sec]"); if (b) vai(Number(b.dataset.sec)); };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const domanda = f.querySelector("input").value.trim();
      if (domanda.length < 3) { A.avvisa(p("errDomanda")); return; }
      f.querySelector("button").disabled = true; disegna({ d: domanda, attesa: true });
      const r = await fetch(`/api/banco/chiedi/${v.id}?ui=${A.ui()}`, { method: "POST", headers: { "content-type": "application/json", "x-gemini-key": chiaveQui() }, body: JSON.stringify({ domanda }) }).catch(() => null);
      const d = await r?.json().catch(() => ({})) || {};
      if (aperto !== "chiedi") return;
      f.querySelector("button").disabled = false;
      if (r?.status === 401) return mostraEntra("chiedi");
      if (d.errore === "chiave" || d.errore === "nonValida") return mostraChiave("chiedi", d.errore === "nonValida" ? p("errNonValida") : "");
      if (d.errore === "trascrizione") { const t = await A.trascrizione(v.id); return A.chiediTrascrizione(pannello, v.id, t.fonte, () => { if (aperto === "chiedi") apri("chiedi", true); }); }
      if (!r?.ok) { disegna(); lista.insertAdjacentHTML("afterbegin", `<p class="sotto">${d.errore === "quota" ? p("errQuota") : p("erroreAI")}${d.dettaglio ? ` · ${p("rispostaGoogle")} ${esc(d.dettaglio)}` : ""}</p>`); return; }
      A.memo.set(chiaveStoria, [{ d: domanda, r: d.risposta, nelVideo: d.nelVideo, sec: d.sec, quando: Date.now() }, ...storia()].slice(0, 30));
      f.querySelector("input").value = ""; spunta("chiedi"); disegna();
    };
    if (storia().length) spunta("chiedi");
    f.querySelector("input").focus();
  }

  // ? domande per ripassare: la risposta si apre, niente punteggi
  const domande = () => daAI("domande", (d) => {
    pannello.innerHTML = `<div class="st-domande bp-domande">${d.domande.map((x) => `<details><summary>${esc(x.d)}</summary><p>${esc(x.r)}</p></details>`).join("")}</div>${nota()}`;
  });
  // ⟿ linea del tempo, con il minuto del video in cui se ne parla
  const lineaTempo = () => daAI("tempo", (d) => {
    if (!d.eventi?.length) { pannello.innerHTML = `<p class="sotto">${p("nessunaData")}</p>`; return; }
    pannello.innerHTML = `<ol class="st-tempo bp-tempo">${d.eventi.map((e) => `<li><b>${esc(e.quando)}</b><span>${esc(e.cosa)}</span> ${e.sec ? `<button class="link" data-sec="${e.sec}" title="${p("vaiAlMinuto")}">▶ ${tempo(e.sec)}</button>` : ""}</li>`).join("")}</ol>${nota()}`;
    pannello.querySelector(".bp-tempo").onclick = (e) => { const b = e.target.closest("[data-sec]"); if (b) vai(Number(b.dataset.sec)); };
  });

  // ⇄ altri che ne parlano: i punti esatti di altri video
  async function simili() {
    const { ok, stato, d } = await chiedi("simili");
    if (aperto !== "simili") return;
    if (stato === 401) return mostraEntra("simili");
    if (!ok) { pannello.innerHTML = `<p class="sotto">${stato === 429 ? p("troppe") : p("erroreAI")}</p>`; return; }
    spunta("simili");
    if (!d.momenti?.length) { pannello.innerHTML = `<p class="sotto">${p("nessunSimile")}</p>`; return; }
    const re = d.parole?.length ? new RegExp(`(${d.parole.map((x) => x.slice(0, Math.max(4, x.length - 1)).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi") : null;
    const evidenzia = (x) => (re ? esc(x).replace(re, "<mark>$1</mark>") : esc(x));
    pannello.innerHTML = `<p class="bp-parole">${p("parlanoDi")} ${d.parole.map((x) => `<span>${esc(x)}</span>`).join("")}</p>
      <div class="bp-momenti">${d.momenti.map((m) => `<a class="bp-m" href="#/v/${m.id}" data-v="${m.id}" data-t="${m.da}">
        <span class="bp-foto" style="background-image:url(https://i.ytimg.com/vi/${m.id}/mqdefault.jpg)"><span class="pe-tc">${tempo(m.da)}</span></span>
        <span class="bp-testo"><strong>${esc(m.titolo || m.id)}</strong><small>${esc(m.nomeCanale || "")}${m.lingua ? ` · ${m.lingua.toUpperCase()}` : ""}</small><span>«${evidenzia(m.estratto)}»</span></span></a>`).join("")}</div>`;
    pannello.querySelector(".bp-momenti").onclick = (e) => { const a = e.target.closest("[data-v]"); if (!a) return; e.preventDefault(); if (inStudio()) studio(false); A.apriVideo(a.dataset.v, Number(a.dataset.t)); };
  }

  // ⚖ il contrario
  const contrario = () => daAI("contrario", (d) => {
    pannello.innerHTML = `<div class="bp-due"><div class="bp-lato"><h3>${p("tesi")}</h3><p>${esc(d.tesi)}</p></div><div class="bp-lato altro"><h3>${p("opposta")}</h3><p>${esc(d.opposta)}</p></div></div>
      <h3>${p("altraParte")}</h3>
      ${d.video?.length ? `<div class="bp-momenti">${d.video.map((x) => `<a class="bp-m" href="#/v/${x.id}"><span class="bp-foto" style="background-image:url(https://i.ytimg.com/vi/${x.id}/mqdefault.jpg)"></span>
        <span class="bp-testo"><strong>${esc(x.titolo)}</strong><small>${esc(x.nomeCanale || "")}</small></span></a>`).join("")}</div>`
      : `<p class="sotto">${p("nessunaAltra")} ${d.ricerche?.[0] ? `<a class="link" href="#/cerca/${encodeURIComponent(d.ricerche[0])}">${p("cercaAltrove")}</a>` : ""}</p>`}${nota()}`;
  });

  // ⤓ esporta: un vero PDF o un vero Word con tutto quello che il Desk sa fare per questo video, più gli appunti
  async function esporta() {
    const E = await import("./esporta.js");
    if (aperto !== "esporta") return;
    const voci = E.PARTI.filter((k) => k !== "contrario" || ICONE.some(([x]) => x === "contrario"));
    const nome = (k) => p({ appunti: "ap", trascrizione: "tr" }[k] || k);
    pannello.innerHTML = `<p>${p("esportaSotto")}</p>
      <div class="bp-scelte">${voci.map((k) => `<label><input type="checkbox" value="${k}" ${k !== "trascrizione" ? "checked" : ""}> ${nome(k)}</label>`).join("")}</div>
      <div class="bp-esporta"><button class="bott on grande" data-f="pdf">⤓ PDF</button><button class="bott grande" data-f="docx">⤓ Word (.docx)</button></div>
      <p class="msg" id="bpEsMsg" role="status"></p>`;
    pannello.querySelector(".bp-esporta").onclick = async (e) => {
      const f = e.target.closest("[data-f]")?.dataset.f; if (!f) return;
      const scelte = [...pannello.querySelectorAll(".bp-scelte input:checked")].map((x) => x.value);
      const msg = pannello.querySelector("#bpEsMsg"), bottoni = pannello.querySelectorAll(".bp-esporta button");
      bottoni.forEach((b) => (b.disabled = true));
      // si vede cosa è pronto e cosa si sta ancora aspettando
      const fatti = [], attesa = new Set(scelte);
      const scrivi = () => { if (msg.isConnected) msg.innerHTML = `<span class="bp-attesa">${p("preparo")}</span>${fatti.length ? ` ✓ ${fatti.join(" · ")}` : ""}${attesa.size ? `<br><small>${p("aspetto")} ${[...attesa].map(nome).join(" · ")}</small>` : ""}`; };
      scrivi();
      try {
        const d = await E.raccogli(v, A, scelte, (k, ok) => { attesa.delete(k); fatti.push(ok ? nome(k) : `✗ ${nome(k)}`); scrivi(); });
        await (f === "pdf" ? E.pdf(d, A, p) : E.word(d, A, p));
        if (msg.isConnected) msg.textContent = d.mancanti?.length ? p("esportatoSenza", d.mancanti.map(nome).join(", ")) : p("esportato");
      } catch (err) { console.error(err); if (msg.isConnected) msg.textContent = p("erroreEsporta"); }
      finally { bottoni.forEach((b) => (b.disabled = false)); }
    };
  }

  // ♫ audio del ripasso: il copione letto da Gemini, da ascoltare e scaricare (.wav)
  const audioRipasso = () => daAI("audio", (d) => {
    const wav = wavDa(d.audio, d.mime);
    const url = URL.createObjectURL(wav);
    chiudiPannello = () => URL.revokeObjectURL(url);
    const nome = `ripasso-${(v.titolo || v.id).normalize("NFD").replace(/[^\w]+/g, "-").slice(0, 40).toLowerCase()}.wav`;
    pannello.innerHTML = `<p>${p("audioSotto")}</p><audio class="bp-audio" controls preload="metadata" src="${url}"></audio>
      <p><a class="bott on" href="${url}" download="${nome}">⤓ ${p("scaricaAudio")}</a></p>
      <details class="bp-copione"><summary>${p("copione")}</summary><p>${esc(d.testo)}</p></details>${nota()}`;
  });
  // da PCM grezzo (audio/L16;rate=24000) a un file WAV che ogni lettore apre
  function wavDa(b64, mime = "") {
    const dati = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    if (/wav|mpeg|mp3|ogg/i.test(mime)) return new Blob([dati], { type: mime });
    const rate = Number((mime.match(/rate=(\d+)/) || [])[1]) || 24000, canali = 1, bit = 16;
    const h = new DataView(new ArrayBuffer(44));
    const scrivi = (o, t) => [...t].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0)));
    scrivi(0, "RIFF"); h.setUint32(4, 36 + dati.length, true); scrivi(8, "WAVE"); scrivi(12, "fmt "); h.setUint32(16, 16, true); h.setUint16(20, 1, true);
    h.setUint16(22, canali, true); h.setUint32(24, rate, true); h.setUint32(28, rate * canali * bit / 8, true); h.setUint16(32, canali * bit / 8, true); h.setUint16(34, bit, true);
    scrivi(36, "data"); h.setUint32(40, dati.length, true);
    return new Blob([h.buffer, dati], { type: "audio/wav" });
  }

  // ♪ solo audio: il video si copre, restano voce e comandi grandi (il lettore continua a suonare sotto)
  const soloAudio = { attivo: null, giro: null };
  function soloAudioCambia() {
    const sc = A.schermo();
    if (soloAudio.attivo) { clearInterval(soloAudio.giro); soloAudio.attivo.remove(); soloAudio.attivo = null; segna(); return; }
    if (!sc) return;
    sc.insertAdjacentHTML("beforeend", `<div class="solo-audio"><div class="sa-dentro"><p class="sa-titolo">♪ ${esc(v.titolo || "")}</p>
      <div class="sa-comandi"><button data-s="-10" aria-label="${p("indietro10")}">⟲ 10</button><button class="sa-play" data-s="play" aria-label="▶/❚❚">▶</button><button data-s="10" aria-label="${p("avanti10")}">10 ⟳</button></div>
      <div class="sa-barra"><span class="sa-ora">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="posizione"><span class="sa-dur">0:00</span></div>
      <p class="sa-nota">${p("soloSotto")}</p><button class="link sa-torna">${p("tornaVideo")}</button></div></div>`);
    const box = soloAudio.attivo = sc.querySelector(".solo-audio");
    const L = () => A.lettore();
    box.querySelector(".sa-comandi").onclick = (e) => {
      const s2 = e.target.closest("[data-s]")?.dataset.s; if (!s2 || !L()) return;
      if (s2 === "play") { L().inCorso?.() ? L().pause() : L().play(); return; }
      L().vai(Math.max(0, (L().tempo?.() || 0) + Number(s2)));
    };
    const barra = box.querySelector("input");
    barra.oninput = () => { const d = L()?.durata?.() || 0; if (d) L().vai((barra.value / 1000) * d); };
    box.querySelector(".sa-torna").onclick = soloAudioCambia;
    soloAudio.giro = setInterval(() => {
      const l = L(); if (!l || !box.isConnected) return;
      const t0 = l.tempo?.() || 0, d = l.durata?.() || 0;
      box.querySelector(".sa-ora").textContent = tempo(t0); box.querySelector(".sa-dur").textContent = tempo(d);
      if (d && document.activeElement !== barra) barra.value = Math.round((t0 / d) * 1000);
      box.querySelector(".sa-play").textContent = l.inCorso?.() ? "❚❚" : "▶";
    }, 400);
    segna();
  }

  // ⇩ scarica: solo per i video di Internet Archive (pubblico dominio o licenze libere), con la licenza in vista
  async function scaricaArchivio() {
    const ident = String(v.id).replace(/^ia:/, "");
    const d = await fetch(`https://archive.org/metadata/${encodeURIComponent(ident)}`).then((r) => r.json()).catch(() => null);
    if (aperto !== "scarica") return;
    const buoni = (d?.files || []).filter((f) => /MPEG4|h\.264|Ogg Video|Matroska|WebM|VBR MP3|MP3|Ogg Vorbis|Flac|WAVE/i.test(f.format || "") && !/thumb/i.test(f.name));
    const audio = (f) => /MP3|Vorbis|Flac|WAVE/i.test(f.format);
    const mb = (b) => (b ? `${(Number(b) / 1048576).toFixed(Number(b) > 1e8 ? 0 : 1)} MB` : "");
    const lic = d?.metadata?.licenseurl || d?.metadata?.rights || "";
    pannello.innerHTML = `<p>${p("archivioSotto")} <a class="link" href="https://archive.org/details/${encodeURIComponent(ident)}" target="_blank" rel="noopener">${p("paginaArchivio")} ↗</a></p>${lic ? `<p class="sotto">${p("licenza")}: ${/^https?:/.test(lic) ? `<a class="link" href="${esc(lic)}" target="_blank" rel="noopener">${esc(lic)}</a>` : esc(lic)}</p>` : ""}
      ${buoni.length ? `<ul class="bp-file">${buoni.sort((a, b) => audio(a) - audio(b)).map((f) => `<li><a class="bott" href="https://archive.org/download/${encodeURIComponent(ident)}/${f.name.split("/").map(encodeURIComponent).join("/")}" download target="_blank" rel="noopener">${audio(f) ? "♫" : "▶"} ⤓ ${esc(f.name)}</a> <small>${esc(f.format)} · ${mb(f.size)}</small></li>`).join("")}</ul>` : `<p class="sotto">${p("nessunFile")}</p>`}`;
  }

  // ◐ modalità studio: schermo intero, scuro, solo il video e SCHOOL · Desk aperto
  const fuoriDaSchermoIntero = () => { if (!document.fullscreenElement && inStudio()) studio(false); };
  const esci = (e) => { if (e.key === "Escape" && inStudio() && !document.fullscreenElement) studio(false); };
  function studio(on) {
    document.body.classList.toggle("modo-studio", on);
    document.querySelector(".esci-studio")?.remove();
    if (on) {
      document.body.insertAdjacentHTML("beforeend", `<button class="esci-studio">${p("esciStudio")}</button>`);
      document.querySelector(".esci-studio").onclick = () => studio(false);
      document.addEventListener("keydown", esci);
      document.addEventListener("fullscreenchange", fuoriDaSchermoIntero);
      document.documentElement.requestFullscreen?.().catch(() => {});
      if (!aperto) apri(yt ? "tr" : "studio");
      window.scrollTo(0, 0);
    } else {
      document.removeEventListener("keydown", esci);
      document.removeEventListener("fullscreenchange", fuoriDaSchermoIntero);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
    segna();
  }

  return { chiudi() { chiudiPannello(); if (inStudio()) studio(false); if (soloAudio.attivo) soloAudioCambia(); } };
}
