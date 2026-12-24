  /* PROJECT LIBRARY (built from design/new/projects.js). Each project has its own line drawing.
     Classes: y = yellow part, w = thin line, o = filled ground, and fl/sp/bl/tr = the small movements. */
  var ART = {
    1: '<path d="M8 62H128L160 74H312M8 104H128L160 92H312"/><path class="y fl" d="M16 83H306"/><path class="w" d="M80 104V160a12 12 0 0 0 12 12H218a12 12 0 0 0 12-12V92"/><path class="y" d="M80 146V160a12 12 0 0 0 12 12H218a12 12 0 0 0 12-12V122"/><path class="w" d="M64 146H96M214 122H246M106 146V122M106 122H206" stroke-dasharray="3 4"/>',
    2: '<path d="M30 136H290M78 76H242M30 136L78 76M290 136L242 76M78 76V136M132 76V136M188 76V136M242 76V136"/><path d="M78 76L132 136M242 76L188 136M132 136L160 106L188 136"/><path class="y" d="M30 136H290"/><path class="w" d="M30 136L20 152H40ZM290 136L280 152H300ZM14 152H46M274 152H306"/><g class="ld"><path class="y" d="M160 136V164"/><rect class="y" x="142" y="164" width="36" height="22" rx="3"/></g>',
    3: '<path d="M96 128H194L184 186H106Z"/><path class="w" d="M102 144H188"/><path d="M145 128V74M145 100C122 100 114 84 114 72C134 72 145 82 145 100M145 88C168 88 178 70 178 56C156 56 145 70 145 88"/><path class="y" d="M172 116V164M182 116V164M172 116H182M177 116V40H238"/><rect x="238" y="22" width="60" height="42" rx="5"/><path class="w" d="M248 34H288M248 44H276M248 54H282"/><path d="M40 96H70A14 14 0 0 1 84 110V118"/><rect x="18" y="80" width="26" height="32" rx="4"/><path class="y dr" d="M84 124v8M84 138v8"/>',
    4: '<rect x="30" y="66" width="260" height="68" rx="6"/><path d="M8 88H312M8 112H312"/><path class="y fl" d="M10 100H310"/><path d="M62 66V32H78V66M242 134V168H258V134"/><path class="w bk" d="M70 36V76H250V164" stroke-dasharray="6 6"/><path class="w" d="M108 66V44M108 40a4 4 0 1 0 .1 0M212 134V156M212 160a4 4 0 1 0 .1 0"/>',
    5: '<rect x="112" y="16" width="62" height="146" rx="14"/><circle class="l1" cx="143" cy="44" r="16"/><circle class="l2" cx="143" cy="89" r="16"/><circle class="l3" cx="143" cy="134" r="16"/><path d="M143 162V192M118 192H168"/><path class="w" d="M174 89H222V112"/><rect x="204" y="112" width="36" height="50" rx="6"/><circle class="y" cx="222" cy="144" r="8"/><path class="w" d="M214 124H230M222 162V192"/><path class="w" d="M30 192H290M40 176h18M70 176h18M250 176h18"/>',
    6: '<path d="M36 78V166A14 14 0 0 0 50 180H112A14 14 0 0 0 126 166V78"/><path class="y wv" d="M36 112C50 104 60 120 74 112S104 104 126 112"/><path d="M58 40V140M80 30V150M102 40V136"/><path class="w" d="M58 40C58 16 150 16 168 40M80 30C84 10 150 10 172 44"/><rect x="168" y="42" width="128" height="104" rx="8"/><path class="y tr" pathLength="1" d="M180 120L196 104L212 112L230 78L248 92L266 66L284 74"/><path class="w" d="M180 130H284M232 146V166M206 166H258"/>',
    7: '<g class="sp"><circle cx="236" cy="96" r="58"/><path class="w" d="M236 38V154M178 96H294M195 55L277 137M277 55L195 137"/><circle class="y" cx="236" cy="62" r="6"/></g><circle cx="236" cy="96" r="7"/><rect x="58" y="62" width="62" height="92" rx="6"/><rect x="66" y="96" width="46" height="32" rx="3"/><path d="M89 96V40L236 62"/><path d="M28 192H292"/><path class="w" d="M70 154V192M108 154V192"/><path class="y bl" d="M89 188C78 178 86 170 89 160C93 170 100 178 89 188Z"/>',
    8: '<path d="M70 30H250V170H70ZM106 62H214V138H106Z"/><path class="w" d="M78 38H242V162H78Z"/><path class="y" d="M62 74C82 66 96 66 114 74M62 86C82 78 96 78 114 86M62 98C82 90 96 90 114 98M62 110C82 102 96 102 114 110M62 122C82 114 96 114 114 122"/><path d="M206 88C226 80 240 80 258 88M206 104C226 96 240 96 258 104"/><path class="y wv" d="M8 100C14 60 22 60 28 100S42 140 48 100"/><path class="wv" d="M272 98C277 84 283 84 288 98S299 112 304 98"/>',
    9: '<g transform="rotate(-9 160 100)"><path class="o" d="M72 100C76 78 112 74 146 80C186 87 222 94 252 100C222 106 186 113 146 120C112 126 76 122 72 100Z"/><path class="w" d="M72 100H252" stroke-dasharray="4 5"/><path class="w" d="M96 82V64M126 78V58M156 82V64M186 87V72"/></g><path class="y fl" d="M8 66C70 62 92 36 150 44S250 78 312 84"/><path class="y fl" d="M8 42C70 40 100 18 156 24S260 52 312 56"/><path class="y fl" d="M8 134C70 142 110 148 160 142S260 118 312 116"/><path class="y fl" d="M8 160C80 168 120 172 170 166S260 146 312 142"/>',
    10: '<path d="M30 118L56 104L92 112V152L66 166L30 156ZM30 118L66 128L92 112M66 128V166"/><path d="M126 106H194V174H126Z"/><path class="w" d="M136 122l6 4M152 140l5-4M170 120l6 5M144 160l6-4M176 156l5 4M160 128l4 5"/><g class="ps"><path d="M112 98H208M112 98V84H208V98M150 84V36M170 84V36"/><path class="y" d="M160 40V74M150 64L160 76L170 64"/></g><path d="M112 182H208"/><path class="w" d="M238 174H306M238 174V76"/><path class="y" d="M250 174V98M270 174V122M290 174V146"/>',
    11: '<path class="w" d="M20 40H300M20 80H300M20 120H300M20 160H300M60 20V180M110 20V180M160 20V180M210 20V180M260 20V180"/><path class="y tr" pathLength="1" d="M12 112H44C50 112 52 98 58 98S66 112 72 112H82L88 122L98 34L108 146L114 112H130C140 112 142 86 152 86S164 112 172 112H190C196 112 198 98 204 98S212 112 218 112H226L232 122L242 34L252 146L258 112H308"/>',
    12: '<path class="w" d="M30 20V150H300"/><path d="M30 128H92L150 54H222L290 104"/><path class="w" d="M92 128V150M150 54V150M222 54V150" stroke-dasharray="4 5"/><path d="M60 182V170M60 176c-8 0-10-6-10-8 8 0 10 4 10 8M120 182V160M120 172c-12 0-14-8-14-12 10 0 14 6 14 12M120 168c12 0 14-8 14-12-10 0-14 6-14 12M186 182V156M186 170c-14 0-18-10-18-14 14 0 18 8 18 14M186 166c14 0 18-10 18-14-14 0-18 8-18 14M256 182V160M256 172c12 0 14-8 14-12-10 0-14 6-14 12"/><path class="y dr" d="M78 164v7M78 176v7M146 164v7M146 176v7M224 164v7M224 176v7"/><path class="y" d="M24 188H300"/>'
  };
  function art(id, cls) { return '<svg class="art ' + (cls || "") + ' a' + id + '" viewBox="0 0 320 200" fill="none" aria-hidden="true">' + (ART[id] || "") + '</svg>'; }
  function money(p) { return parseInt(p.budget.replace(/\D/g, ""), 10); }
  function byId(id) { return PROJECTS.filter(function (x) { return x.id === id; })[0]; }
  var LV = ["Beginner", "Intermediate", "Advanced"], MAXK = Math.max.apply(null, PROJECTS.map(money));
  var pState = { q: "", disc: "", diff: "", year: "", max: MAXK, sort: "cheap" }, pList = [];

  function tile(p) {
    return '<li><button type="button" class="pt" data-pid="' + p.id + '">' + '<span class="pa">' + art(p.id) + '</span>' +
      '<span class="pn">' + esc(p.title) + '</span><span class="pf"><b>' + esc(p.budget) + '</b><span>' + esc(p.dur) + '</span><span>' + esc(p.year) + '</span><span>' + esc(p.diff) + '</span></span></button></li>';
  }
  function renderProjects() {
    var q = pState.q.trim().toLowerCase();
    pList = PROJECTS.filter(function (p) {
      var text = (p.title + " " + p.disc + " " + p.desc + " " + p.topics.join(" ") + " " + p.tools.map(function (t) { return t[0]; }).join(" ")).toLowerCase();
      return (!q || q.split(/\s+/).every(function (w) { return text.indexOf(w) > -1; })) && (!pState.disc || p.disc === pState.disc) &&
        (!pState.diff || p.diff === pState.diff) && (!pState.year || p.year === pState.year) && money(p) <= pState.max;
    }).sort(function (a, b) {
      if (pState.sort === "easy") return LV.indexOf(a.diff) - LV.indexOf(b.diff) || money(a) - money(b);
      if (pState.sort === "year") return a.year < b.year ? -1 : a.year > b.year ? 1 : money(a) - money(b);
      return money(a) - money(b) || a.id - b.id;
    });
    var all = pList.length === PROJECTS.length;
    $("#pGrid").innerHTML = pList.map(tile).join("");
    $("#pNone").hidden = pList.length > 0;
    $("#pCount").textContent = all ? "All " + pList.length + " projects" : pList.length === 1 ? "1 project" : pList.length + " projects";
    $("#pClear").hidden = all && !q;
    $("#pFirst").hidden = !all;
    $("#pMaxV").textContent = "KES " + pState.max.toLocaleString("en");
    var r = $("#pMax"); r.style.setProperty("--v", (pState.max - r.min) / (r.max - r.min) * 100 + "%"); r.setAttribute("aria-valuetext", "KES " + pState.max);
    $$("[data-set]").forEach(function (b) { b.setAttribute("aria-pressed", pState[b.getAttribute("data-set")] === b.value ? "true" : "false"); });
  }
  function clearProjects() {
    pState.q = pState.disc = pState.diff = pState.year = ""; pState.max = MAXK;
    $("#pSearch").value = ""; $("#fDisc").value = ""; $("#pMax").value = MAXK; renderProjects();
  }

  function openProject(id) {
    var p = byId(id), d = $("#pd"); if (!p || !d) return;
    var left = p.steps.length - 2, order = pList.length ? pList : PROJECTS, at = order.indexOf(p), nx = order[(at + 1) % order.length];
    var link = "https://www.engineeringhub.site/?project=" + p.id + "#/projects";
    $("#pdBody").innerHTML =
      '<div class="pd-art">' + art(p.id, "go") + '</div><div class="pd-in"><h2 class="h2" id="pdTitle" tabindex="-1">' + esc(p.title) + '</h2><p class="lede">' + esc(p.desc) + '</p>' +
      '<dl class="pd-f"><div><dt>Budget</dt><dd>' + esc(p.budget) + '</dd></div><div><dt>Time</dt><dd>' + esc(p.dur) + '</dd></div><div><dt>Level</dt><dd>' + esc(p.diff) + '</dd></div><div><dt>Best for</dt><dd>' + esc(p.year) + '</dd></div></dl>' +
      '<div class="pd-2"><section><h3>What you need</h3><ul>' + p.tools.map(function (x) { return '<li>' + esc(x[0]) + '<span>' + esc(x[1]) + '</span></li>'; }).join("") + '</ul></section>' +
      '<section><h3>What it covers</h3><ul>' + p.topics.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></section></div>' +
      '<section><h3>How you build it</h3><ol class="pd-s">' + p.steps.slice(0, 2).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("") +
      p.steps.slice(2).map(function (s, i) { return '<li class="shut" aria-hidden="true"><i style="width:' + (88 - (i * 17) % 34) + '%"></i></li>'; }).join("") + '</ol>' +
      '<div class="pd-l"><p><b>' + left + ' more steps come with Mimosa.</b> So do the parts list with Nairobi shops and prices' + (p.squad ? ', and the squad channel for this build' : '') + '. KES 500 a semester.</p>' +
      '<div class="acts"><a class="btn btn--primary" href="https://wa.me/254745947704?text=' + encodeURIComponent("Hi, I want Mimosa so I can open the full guide for: " + p.title) + '" target="_blank" rel="noopener noreferrer">Get Mimosa on WhatsApp</a><a class="btn" href="#/membership" data-close>Compare plans</a></div></div></section>' +
      '<div class="pd-e">' + (p.squad ? '<a href="https://discord.gg/7yUz2rXumm" target="_blank" rel="noopener noreferrer">Find people to build it with</a>' : '') +
      '<a href="https://wa.me/?text=' + encodeURIComponent("Let's build this: " + p.title + " (" + p.budget + "). " + link) + '" target="_blank" rel="noopener noreferrer">Send it to a friend</a></div>' +
      '<button type="button" class="pd-n" data-pid="' + nx.id + '">' + '<span class="pa">' + art(nx.id) + '</span><span><small>Next project</small>' + esc(nx.title) + '</span></button></div>';
    if (!d.open) { if (d.showModal) d.showModal(); else d.setAttribute("open", ""); }
    $("#pdBody").scrollTop = 0; $("#pdTitle").focus({ preventScroll: true });
    try { history.replaceState(null, "", location.pathname + "?project=" + p.id + "#/projects"); } catch (e) {}
  }
  function closeProject() { var d = $("#pd"); if (d && d.open) { if (d.close) d.close(); else d.removeAttribute("open"); } }

  function setupProjectsPage() {
    var set = function (k, v) { pState[k] = v; renderProjects(); }, d = $("#pd");
    fillSelect($("#fDisc"), "Any field", uniq(PROJECTS.map(function (p) { return p.disc; })).sort());
    $("#pMax").max = MAXK; $("#pMax").value = MAXK;
    $("#pSearch").addEventListener("input", function (e) { set("q", e.target.value); });
    $("#fDisc").addEventListener("change", function (e) { set("disc", e.target.value); });
    $("#pSort").addEventListener("change", function (e) { set("sort", e.target.value); });
    $("#pMax").addEventListener("input", function (e) { set("max", +e.target.value); });
    $$("[data-set]").forEach(function (b) { b.addEventListener("click", function () { var k = b.getAttribute("data-set"); set(k, pState[k] === b.value ? "" : b.value); }); });
    $("#pClear").addEventListener("click", clearProjects); $("#pReset").addEventListener("click", clearProjects);
    $("#pFirst .pa").innerHTML = art(5, "go");
    d.addEventListener("click", function (e) { if (e.target === d) closeProject(); });
    d.addEventListener("close", function () { try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {} });
    window.addEventListener("hashchange", function () { if (location.hash !== "#/projects") closeProject(); });
    renderProjects();
    var want = parseInt(new URLSearchParams(location.search).get("project"), 10);
    if (byId(want)) { if (location.hash !== "#/projects") location.hash = "#/projects"; setTimeout(function () { openProject(want); }, 60); }
  }
