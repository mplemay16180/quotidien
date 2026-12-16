/* Sauvegarde des donnees d'une application.
   Les donnees de chaque app restent dans le navigateur (localStorage).
   Ce module ajoute un pied de page :
   - Exporter : telecharge un fichier JSON avec les donnees de l'app ;
   - Importer : remplace les donnees de l'app par celles d'un fichier exporte ;
   - A l'ordinateur (Chrome, Edge) : « Lier un dossier ». Le fichier quotidien-<app>.json y est
     reecrit a chaque fois qu'on quitte la page. Le dossier est commun aux 4 apps (IndexedDB) ;
   - Au cell : « Sauvegarder vers… » ouvre la feuille de partage (Drive, Fichiers…) ;
   - Rappel en bas de l'ecran apres 7 jours sans sauvegarde.
   Utilisation, a la fin du <body> :
   <script src="../commun/sauvegarde.js" data-app="recettes" data-cles="cle1,cle2"></script>
   Cle derivee (non exportee) : quotidien-sauvegarde-<app> = {d: derniere sauvegarde, debut: premiere visite, plusTard: date}. */
(function () {
  "use strict";
  var tag = document.currentScript;
  var app = tag.getAttribute("data-app");
  var cles = tag.getAttribute("data-cles").split(",").map(function (c) { return c.trim(); });
  var CLE_SUIVI = "quotidien-sauvegarde-" + app;
  var RAPPEL_JOURS = 7;
  var dossierPossible = typeof window.showDirectoryPicker === "function";
  var dossier = null; // FileSystemDirectoryHandle

  function aujourdhui() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function joursDepuis(s) {
    var p = s.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]), t = new Date();
    t.setHours(0, 0, 0, 0);
    return Math.round((t - d) / 864e5);
  }
  function suivi() { try { return JSON.parse(localStorage.getItem(CLE_SUIVI)) || {}; } catch (e) { return {}; } }
  function heure() { var t = new Date(); return t.getHours() + " h " + String(t.getMinutes()).padStart(2, "0"); }
  function noterSauvegarde() {
    var s = suivi(); s.d = aujourdhui(); s.h = heure(); delete s.plusTard;
    try { localStorage.setItem(CLE_SUIVI, JSON.stringify(s)); } catch (e) {}
    afficher();
  }

  function contenu() {
    var donnees = {};
    cles.forEach(function (c) {
      var v = null;
      try { v = localStorage.getItem(c); } catch (e) {}
      if (v !== null) donnees[c] = v;
    });
    return { app: app, date: aujourdhui(), donnees: donnees };
  }
  function aDesDonnees() { return Object.keys(contenu().donnees).length > 0; }
  function nomFichier(f) { return "quotidien-" + app + "-" + f.date + ".json"; }
  function blobDe(f) { return new Blob([JSON.stringify(f, null, 2)], { type: "application/json" }); }

  function exporter() {
    var f = contenu();
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blobDe(f));
    a.download = nomFichier(f);
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    noterSauvegarde();
  }

  // Cell : feuille de partage du telephone (Drive, Fichiers, courriel…). Sinon, telechargement.
  function partager() {
    var f = contenu(), fichier;
    try { fichier = new File([blobDe(f)], nomFichier(f), { type: "application/json" }); } catch (e) { exporter(); return; }
    if (navigator.canShare && navigator.canShare({ files: [fichier] })) {
      navigator.share({ files: [fichier], title: "Sauvegarde " + app }).then(noterSauvegarde, function (e) {
        if (!e || e.name !== "AbortError") exporter();
      });
    } else exporter();
  }

  function importer(f) {
    var lecteur = new FileReader();
    lecteur.onload = function () {
      var fichier;
      try { fichier = JSON.parse(lecteur.result); } catch (e) { alert("Ce fichier n'est pas une sauvegarde valide."); return; }
      if (!fichier || fichier.app !== app || typeof fichier.donnees !== "object") {
        alert("Ce fichier ne vient pas de cette application.");
        return;
      }
      if (!confirm("Remplacer les données de cette page par celles du " + fichier.date + " ?")) return;
      cles.forEach(function (c) {
        try {
          if (Object.prototype.hasOwnProperty.call(fichier.donnees, c)) localStorage.setItem(c, fichier.donnees[c]);
          else localStorage.removeItem(c);
        } catch (e) {}
      });
      location.reload();
    };
    lecteur.readAsText(f);
  }

  // ---------- Dossier lie (ordinateur) : le handle est garde dans IndexedDB, commun aux 4 apps ----------
  function idb(mode, action) {
    return new Promise(function (ok, ko) {
      var r = indexedDB.open("quotidien-sauvegarde", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("h"); };
      r.onerror = function () { ko(r.error); };
      r.onsuccess = function () {
        var tx = r.result.transaction("h", mode), q = action(tx.objectStore("h"));
        tx.oncomplete = function () { ok(q && q.result); r.result.close(); };
        tx.onerror = function () { ko(tx.error); };
      };
    });
  }
  function permission(h, demander) {
    if (!h.queryPermission) return Promise.resolve("granted");
    var o = { mode: "readwrite" };
    return h.queryPermission(o).then(function (p) { return p === "granted" || !demander ? p : h.requestPermission(o); });
  }
  function ecrireDossier() {
    if (!dossier) return Promise.resolve(false);
    return permission(dossier, false).then(function (p) {
      if (p !== "granted") { etatDossier = "pause"; afficher(); return false; }
      return dossier.getFileHandle("quotidien-" + app + ".json", { create: true }).then(function (fh) {
        return fh.createWritable();
      }).then(function (w) {
        return w.write(JSON.stringify(contenu(), null, 2)).then(function () { return w.close(); });
      }).then(function () { etatDossier = "ok"; noterSauvegarde(); return true; });
    }).catch(function () { etatDossier = "erreur"; afficher(); return false; });
  }
  var etatDossier = ""; // "", "ok", "pause" (permission a redonner), "erreur"
  // Bouton « Sauvegarder maintenant » : message de confirmation visible quelques secondes
  var confirmation = "", confT = 0;
  function sauverMaintenant(e) {
    var b = e.currentTarget; b.disabled = true; b.textContent = "Sauvegarde…";
    ecrireDossier().then(function (ok) {
      confirmation = ok ? "✓ Copie enregistrée dans « " + dossier.name + " » à " + heure() + "." : "";
      afficher(); clearTimeout(confT);
      confT = setTimeout(function () { confirmation = ""; afficher(); }, 5000);
    });
  }
  function lierDossier() {
    window.showDirectoryPicker({ id: "quotidien", mode: "readwrite" }).then(function (h) {
      dossier = h;
      return idb("readwrite", function (s) { return s.put(h, "dossier"); }).then(ecrireDossier);
    }).catch(function () {});
  }
  function reprendre() {
    if (!dossier) return;
    permission(dossier, true).then(function (p) { if (p === "granted") ecrireDossier(); });
  }
  function delier() {
    if (!confirm("Ne plus sauvegarder dans ce dossier ? Les fichiers déjà enregistrés restent là.")) return;
    dossier = null; etatDossier = "";
    idb("readwrite", function (s) { return s.delete("dossier"); }).catch(function () {});
    afficher();
  }

  // ---------- Pied de page et rappel ----------
  var pied = document.createElement("footer");
  pied.className = "q-sauvegarde";
  document.body.appendChild(pied);
  var rappel = document.createElement("div");
  rappel.className = "q-rappel";
  rappel.hidden = true;
  document.body.appendChild(rappel);
  var style = document.createElement("style");
  style.textContent = ".q-sauvegarde{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;" +
    "padding:24px 16px 110px;font:13px/1.4 system-ui,sans-serif;color:#e6e3df;opacity:.8}" +
    ".q-sauvegarde button,.q-rappel button{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;" +
    "border-radius:999px;padding:6px 14px;cursor:pointer}" +
    ".q-sauvegarde span{flex-basis:100%;text-align:center}.q-sauvegarde .q-ok{font-weight:700;color:#7fd6a0;opacity:1}" +
    ".q-rappel{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:1000;display:flex;flex-wrap:wrap;gap:8px;" +
    "align-items:center;justify-content:center;width:max-content;max-width:calc(100% - 24px);padding:10px 14px;border-radius:16px;" +
    "background:#2b2233;color:#fff;font:14px/1.35 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)}" +
    ".q-rappel b{flex-basis:100%;text-align:center}.q-rappel .q-go{background:#ff7a3d;border-color:#ff7a3d;color:#fff;font-weight:700}" +
    ".q-rappel[hidden]{display:none}";
  document.head.appendChild(style);

  function bouton(texte, action, cls) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = texte; if (cls) b.className = cls;
    b.addEventListener("click", action);
    return b;
  }
  var champ = document.createElement("input");
  champ.type = "file"; champ.accept = "application/json,.json"; champ.hidden = true;
  champ.addEventListener("change", function () { if (champ.files[0]) importer(champ.files[0]); champ.value = ""; });

  function texteDerniere() {
    var s = suivi();
    if (!s.d) return "Aucune copie pour l'instant.";
    var n = joursDepuis(s.d);
    return "Dernière copie : " + (n <= 0 ? "aujourd'hui" : n === 1 ? "hier" : "il y a " + n + " jours") + (s.h && n <= 1 ? " à " + s.h : "") + ".";
  }
  function afficher() {
    pied.innerHTML = "";
    // Une seule phrase d'etat : ou sont les donnees, et quand date la derniere copie hors du navigateur
    var info = document.createElement("span");
    var copie = texteDerniere();
    info.textContent = !(dossierPossible && dossier) ? "Tes données sont dans ce navigateur seulement. " + copie
      : etatDossier === "pause" ? "Copie dans le dossier « " + dossier.name + " » en pause : le navigateur redemande ta permission. " + copie
      : etatDossier === "erreur" ? "Copie dans le dossier « " + dossier.name + " » impossible : l'écriture a échoué. " + copie
      : "Tes données sont dans ce navigateur, avec une copie automatique dans le dossier « " + dossier.name + " ». " + copie;
    pied.appendChild(info);
    if (confirmation) { var ok = document.createElement("span"); ok.className = "q-ok"; ok.setAttribute("role", "status"); ok.textContent = confirmation; pied.appendChild(ok); }
    if (dossierPossible) {
      if (!dossier) pied.appendChild(bouton("Lier un dossier de sauvegarde", lierDossier));
      else {
        if (etatDossier === "pause" || etatDossier === "erreur") pied.appendChild(bouton("Reprendre la sauvegarde", reprendre));
        else pied.appendChild(bouton("Sauvegarder maintenant", sauverMaintenant));
        pied.appendChild(bouton("Délier", delier));
      }
    } else pied.appendChild(bouton("Sauvegarder vers…", partager));
    pied.appendChild(bouton("Exporter mes données", exporter));
    pied.appendChild(bouton("Importer", function () { champ.click(); }));
    pied.appendChild(champ);
    afficherRappel();
  }

  function afficherRappel() {
    var s = suivi(), auj = aujourdhui();
    // Sans sauvegarde, on compte a partir de la premiere visite : pas de rappel des le premier jour
    if (!s.d && !s.debut) { s.debut = auj; try { localStorage.setItem(CLE_SUIVI, JSON.stringify(s)); } catch (e) {} }
    var du = joursDepuis(s.d || s.debut) >= RAPPEL_JOURS;
    var auto = dossier && etatDossier !== "pause" && etatDossier !== "erreur";
    if (!du || auto || (s.plusTard && s.plusTard >= auj) || !aDesDonnees()) { rappel.hidden = true; return; }
    rappel.innerHTML = "";
    var b = document.createElement("b"); b.textContent = texteDerniere() + " Une copie te protège si le navigateur s'efface.";
    rappel.appendChild(b);
    if (dossier) rappel.appendChild(bouton("Reprendre la sauvegarde", reprendre, "q-go"));
    else rappel.appendChild(bouton(dossierPossible ? "Lier un dossier" : "Sauvegarder vers…", dossierPossible ? lierDossier : partager, "q-go"));
    rappel.appendChild(bouton("Plus tard", function () {
      var x = suivi(); x.plusTard = auj;
      try { localStorage.setItem(CLE_SUIVI, JSON.stringify(x)); } catch (e) {}
      rappel.hidden = true;
    }));
    rappel.hidden = false;
  }

  afficher();
  // Dossier deja lie (par cette app ou une autre) : on le reprend, puis on ecrit a chaque sortie de la page.
  if (dossierPossible && window.indexedDB) {
    idb("readonly", function (s) { return s.get("dossier"); }).then(function (h) {
      if (!h) return;
      dossier = h;
      return permission(h, false).then(function (p) { if (p === "granted") ecrireDossier(); else { etatDossier = "pause"; afficher(); } });
    }).catch(function () {});
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && dossier && etatDossier === "ok") ecrireDossier();
    });
  }
})();
