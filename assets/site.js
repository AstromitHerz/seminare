(function () {
  var MONATE = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  var WOCHENTAGE = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  // "2026-11-03" = nur Datum, ohne Uhrzeit. "2026-11-11T19:00" = mit Uhrzeit.
  function parseDatum(s) { return new Date(s.indexOf("T") > -1 ? s : s + "T00:00"); }

  function terminKarte(t) {
    var d = parseDatum(t.datum), mitUhrzeit = t.datum.indexOf("T") > -1;
    var bild = t.bild || (window.TERMIN_BILDER || {})[t.titel];
    var status = t.status || "offen";
    var badge = status === "ausgebucht" ? '<span class="badge badge-out">Ausgebucht</span>'
              : status === "wenige" ? '<span class="badge badge-few">Wenige Plätze</span>' : "";
    var meta = [
      t.abende || WOCHENTAGE[d.getDay()] + (mitUhrzeit ? ", " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + " Uhr" : ""),
      t.dauer, t.ort, t.plaetze ? "max. " + t.plaetze + " Plätze" : ""
    ].filter(Boolean).map(esc).join(" · ") + (t.preis ? " · <strong>" + esc(t.preis) + "</strong>" : "");
    var btn = (status === "ausgebucht" || t.folgt)
      ? '<a class="btn btn-ghost" href="#warteliste">' + (t.folgt ? "Benachrichtigt werden" : "Auf die Warteliste") + "</a>"
      : '<a class="btn" href="' + esc(t.link) + '">' + esc(t.btn || "Ich bin dabei") + "</a>";
    return '<article class="termin' + (bild ? " has-img" : "") + '">' +
      (bild ? '<div class="termin-img' + (t.bildformat === "quadrat" ? " sq" : t.bildformat === "frei" ? " fr" : t.bildformat === "hoch" ? " ho" : "") + '"><img src="' + esc(bild) + '" alt=""' + (t.bildpos ? ' style="object-position:' + esc(t.bildpos) + '"' : "") + ' loading="lazy"></div>' : "") +
      '<div class="termin-date"><span class="day">' + (t.folgt ? "&ndash;" : d.getDate()) + '</span><span class="month">' + MONATE[d.getMonth()].slice(0, 3) + "</span></div>" +
      '<div class="termin-body">' +
        '<h3>' + esc(t.titel) + (t.thema ? ': <span class="thema">' + esc(t.thema) + "</span>" : "") + " " + badge + "</h3>" +
        (t.sub ? '<p class="sub">' + esc(t.sub) + "</p>" : "") +
        '<p class="meta">' + meta + "</p>" +
        (t.beschreibung ? "<p>" + esc(t.beschreibung) + "</p>" : "") +
        (t.extras ? "<p class=\"meta\">Option: " + esc(t.extras) + "</p>" : "") +
        (t.enthalten ? '<p class="meta">Inklusive: ' + esc(t.enthalten) + "</p>" : "") +
      "</div>" +
      '<div class="termin-cta">' + btn + "</div></article>";
  }

  function angebotKarte(a) {
    return '<article class="card">' +
      "<h3>" + esc(a.titel) + "</h3>" +
      '<p class="card-sub">' + esc(a.untertitel) + "</p>" +
      (a.zitat ? '<p class="card-quote">„' + esc(a.zitat) + '“</p>' : "") +
      "<p>" + esc(a.beschreibung) + "</p>" +
      '<p class="meta">' + esc(a.format) + "</p>" +
      '<a class="btn btn-ghost" href="' + esc(a.link) + '">Mehr erfahren</a></article>';
  }

  // Termine: nur kommende, aufsteigend sortiert. Ein Termin gilt bis Mitternacht des Tages.
  var heute = new Date(); heute.setHours(0, 0, 0, 0);
  var kommend = (window.TERMINE || [])
    .filter(function (t) { return parseDatum(t.bis || t.datum) >= heute; })
    .sort(function (a, b) { return parseDatum(a.datum) - parseDatum(b.datum); });

  var tl = document.getElementById("termine-liste");
  if (tl) {
    tl.innerHTML = kommend.length
      ? kommend.map(function (t, i) {
          var d = parseDatum(t.datum), vor = i ? parseDatum(kommend[i - 1].datum) : null;
          var neu = !vor || vor.getMonth() !== d.getMonth() || vor.getFullYear() !== d.getFullYear();
          var jahr = d.getFullYear() !== heute.getFullYear() ? " " + d.getFullYear() : "";
          return (neu ? '<h3 class="monat">' + MONATE[d.getMonth()] + jahr + "</h3>" : "") + terminKarte(t);
        }).join("")
      : '<p class="leer">Aktuell ist noch kein Termin geplant. Trag dich unten auf die Warteliste ein, dann erfährst du es als Erstes.</p>';
  }
  function stimmeKarte(s) {
    return '<article class="stimme">' +
      '<p class="stimme-kern">„' + esc(s.kern || "") + "“</p>" +
      '<p class="stimme-name">' + esc(s.name) + "</p>" +
      '<details><summary>Ganzen Bericht lesen</summary><div class="stimme-voll">' +
      (s.titel ? "<h4>" + esc(s.titel) + "</h4>" : "") +
      String(s.text).split("\n").map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "</div></details></article>";
  }
  var sl = document.getElementById("stimmen-liste");
  if (sl) {
    var alle = window.STIMMEN || [], SICHTBAR = 6;
    sl.innerHTML = alle.map(stimmeKarte).join("");
    var kinder = sl.children, more = document.getElementById("stimmen-more");
    for (var i = SICHTBAR; i < kinder.length; i++) kinder[i].hidden = true;
    if (more) {
      if (alle.length <= SICHTBAR) more.hidden = true;
      more.addEventListener("click", function () {
        for (var k = SICHTBAR; k < kinder.length; k++) kinder[k].hidden = false;
        more.hidden = true;
      });
    }
  }
  var jl = document.getElementById("jederzeit-liste");
  if (jl) jl.innerHTML = (window.JEDERZEIT || []).map(angebotKarte).join("");
})();
