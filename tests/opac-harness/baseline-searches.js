/* Baseline searches for V9 (stage 1, repeated in stages 7b and 8).

   Records how many results each search finds, the first ten records in
   order, and how long the page takes. Read-only: it opens search pages as
   the signed-in reader and changes nothing in Koha, apart from adding the
   searches to that reader's own search history. Holds no reader details.

   Run on the OPAC while signed in: paste this file in the console, then
     await ajBaseline(1, 3)   // then (2, 3) and (3, 3): parts of the list
   Two at a time, so it stays gentle on a shared server. */
(function () {
  "use strict";
  // [group, search, extra parameters]. One group = spellings of one thing,
  // which should find closer to the same books once variant names are on.
  var LIST = [
    ["Avicenna", "Avicenna"], ["Avicenna", "Ibn Sina"], ["Avicenna", "ابن سينا"],
    ["Averroes", "Averroes"], ["Averroes", "Ibn Rushd"], ["Averroes", "ابن رشد"],
    ["Ghazali", "Ghazali"], ["Ghazali", "الغزالي"],
    ["Ikhwan al-Safa", "Ikhwan al-Safa"], ["Ikhwan al-Safa", "اخوان الصفاء"], ["Ikhwan al-Safa", "إخوان الصفا"],
    ["Nahj al-balagha", "نهج البلاغة"], ["Nahj al-balagha", "نهج البلاغه"],
    ["Ali, two keyboards", "علي"], ["Ali, two keyboards", "علی"],
    ["Dostoevsky", "Dostoevsky"], ["Dostoevsky", "Dostoyevsky"],
    ["Relevance", "the age of ai"], ["Relevance", "the age of ai", "&limit=available"],
    ["Broad", "history"], ["Nothing", "zzqxv"]
  ];

  function parse(html) {
    var m = /<h1[^>]*id="numresults"[^>]*>([\s\S]*?)<\/h1>/i.exec(html);
    var text = m ? m[1].replace(/<[^>]*>/g, "").replace(/[,\s]/g, "") : "";
    var n = /returned(\d+)result/i.exec(text), ids = [], seen = {}, r, re = /id="title_summary_(\d+)"/g;
    while ((r = re.exec(html))) { if (!seen[r[1]]) { seen[r[1]] = 1; ids.push(+r[1]); } }
    return { count: n ? +n[1] : /noresultsfound/i.test(text) ? 0 : null, top: ids.slice(0, 10) };
  }

  async function one(row) {
    var t = performance.now(), out = { group: row[0], q: row[1], extra: row[2] || "" };
    try {
      var res = await fetch("/cgi-bin/koha/opac-search.pl?q=" + encodeURIComponent(row[1]) + (row[2] || ""), { credentials: "same-origin" });
      var p = parse(await res.text());
      out.ms = Math.round(performance.now() - t);
      out.count = p.count; out.top = p.top;
      if (p.count === null) { out.error = "no result count (HTTP " + res.status + ")"; }
    } catch (e) { out.error = String(e); }
    return out;
  }

  async function run(part, parts) {
    if (!document.querySelector(".loggedinusername")) { return { error: "Not signed in" }; }
    var mine = LIST.filter(function (_, i) { return i % (parts || 1) === (part || 1) - 1; }), out = [];
    async function worker() { while (mine.length) { out.push(await one(mine.shift())); } }
    await Promise.all([worker(), worker()]);
    return out;
  }

  if (typeof module !== "undefined") { module.exports = { parse: parse, LIST: LIST }; }
  if (typeof window !== "undefined") { window.ajBaseline = run; }
})();
