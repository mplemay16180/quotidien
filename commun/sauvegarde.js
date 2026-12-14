/* Sauvegarde des donnees d'une application : Exporter / Importer.
   Les donnees de chaque app restent dans le navigateur (localStorage).
   Ce module ajoute deux boutons en bas de la page :
   - Exporter : telecharge un fichier JSON avec les donnees de l'app ;
   - Importer : remplace les donnees de l'app par celles d'un fichier exporte.
   Utilisation, a la fin du <body> :
   <script src="../commun/sauvegarde.js" data-app="recettes" data-cles="cle1,cle2"></script> */
(function () {
  "use strict";
  var tag = document.currentScript;
  var app = tag.getAttribute("data-app");
  var cles = tag.getAttribute("data-cles").split(",").map(function (c) { return c.trim(); });

  function aujourdhui() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }

  function exporter() {
    var donnees = {};
    cles.forEach(function (c) {
      var v = null;
      try { v = localStorage.getItem(c); } catch (e) {}
      if (v !== null) donnees[c] = v;
    });
    var fichier = { app: app, date: aujourdhui(), donnees: donnees };
    var blob = new Blob([JSON.stringify(fichier, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "quotidien-" + app + "-" + fichier.date + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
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

  var pied = document.createElement("footer");
  pied.className = "q-sauvegarde";
  pied.innerHTML =
    "<style>.q-sauvegarde{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;" +
    "padding:24px 16px 110px;font:13px/1.4 system-ui,sans-serif;color:#e6e3df;opacity:.8}" +
    ".q-sauvegarde button{font:inherit;color:inherit;background:transparent;border:1px solid currentColor;" +
    "border-radius:999px;padding:6px 14px;cursor:pointer}" +
    ".q-sauvegarde span{flex-basis:100%;text-align:center}</style>" +
    "<span>Tes données restent dans ce navigateur.</span>" +
    "<button type='button' data-q='exp'>Exporter mes données</button>" +
    "<button type='button' data-q='imp'>Importer</button>" +
    "<input type='file' accept='application/json,.json' hidden>";
  var champ = pied.querySelector("input");
  pied.querySelector("[data-q=exp]").addEventListener("click", exporter);
  pied.querySelector("[data-q=imp]").addEventListener("click", function () { champ.click(); });
  champ.addEventListener("change", function () { if (champ.files[0]) importer(champ.files[0]); champ.value = ""; });
  document.body.appendChild(pied);
})();
