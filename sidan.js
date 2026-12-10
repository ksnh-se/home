/* Bygger sidan utifrån innehall.js. Den här filen behöver normalt inte ändras. */
(function () {
  "use strict";

  var D = window.KSNH;
  if (!D) {
    document.getElementById("fel").hidden = false;
    return;
  }

  function $(id) { return document.getElementById(id); }

  /* Skapar ett element. Text sätts alltid som ren text (aldrig som HTML). */
  function el(tag, attrs) {
    var n = document.createElement(tag), i, c;
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "klass") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      if (c == null) continue;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return n;
  }

  function extern(url, text, klass) {
    return el("a", { href: url, target: "_blank", rel: "noopener", klass: klass || "", text: text });
  }

  function varjeI(lista, fn) { (lista || []).forEach(fn); }

  /* ---- Notis ---- */
  if (D.notis) {
    $("notis").textContent = D.notis;
    $("notis").hidden = false;
  }

  /* ---- Om klubben ---- */
  $("ingress").textContent = D.ingress || "";
  varjeI(D.omKlubben, function (stycke) {
    $("om-text").appendChild(el("p", { text: stycke }));
  });

  /* ---- Medlemskap ---- */
  var M = D.medlemskap || {};
  var mBox = $("medlem-innehall");
  mBox.appendChild(el("p", { klass: "liten etikett", text: "Medlemsavgift " + (M.ar || "") }));
  var priser = el("dl", { klass: "priser" });
  varjeI(M.avgifter, function (a) {
    priser.appendChild(el("div", null, el("dt", { text: a.typ }), el("dd", { text: a.pris })));
  });
  mBox.appendChild(priser);
  mBox.appendChild(el("p", { klass: "liten etikett", text: "Betalas till" }));
  var bet = el("dl", { klass: "betalning" });
  varjeI(M.betalning, function (b) {
    bet.appendChild(el("div", null, el("dt", { text: b.satt }), el("dd", { text: b.nummer })));
  });
  mBox.appendChild(bet);
  if (M.attAnge) mBox.appendChild(el("p", { text: M.attAnge }));
  if (M.info) mBox.appendChild(el("p", { klass: "liten", text: M.info }));

  /* ---- Facebook ---- */
  var fbUrl = D.facebook || "";
  $("fb-lank").href = fbUrl;

  function visaFacebook() {
    var ruta = $("fb-ruta");
    var bredd = Math.max(180, Math.min(500, Math.floor(ruta.clientWidth)));
    var hojd = 720;
    var src = "https://www.facebook.com/plugins/page.php?href=" + encodeURIComponent(fbUrl) +
      "&tabs=timeline&width=" + bredd + "&height=" + hojd +
      "&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false";
    var ram = el("iframe", {
      src: src, width: bredd, height: hojd, title: "Flöde från klubbens Facebook-sida",
      loading: "lazy", scrolling: "no", frameborder: "0", allow: "encrypted-media; web-share",
    });
    ruta.textContent = "";
    ruta.appendChild(ram);
    ruta.appendChild(el("p", { klass: "liten fb-under" },
      "Syns inget flöde? En annonsblockerare kan stoppa det – ",
      extern(fbUrl, "öppna Facebook-sidan"), " i stället."));
    ruta.classList.add("fb-laddad");
  }

  if (fbUrl) visaFacebook();
  else $("fb-ruta").hidden = true;

  /* ---- Tävling ---- */
  var T = D.tavling || {};
  if (!T.visa) {
    $("tavling").hidden = true;
    var menyval = document.querySelector('[data-meny="tavling"]');
    if (menyval) menyval.hidden = true;
  } else {
    $("tavling-rubrik").textContent = T.rubrik || "Tävling";
    if (T.bild) {
      var bildUrl = "bilder/" + T.bild;
      $("tavling-bild").appendChild(
        el("a", { href: bildUrl, target: "_blank", title: "Öppna skissen i full storlek" },
          el("img", { src: bildUrl, alt: "Anläggningsskiss för tävlingsplatsen", loading: "lazy" })));
      if (T.bildtext) $("tavling-bild").appendChild(el("figcaption", { text: T.bildtext }));
    } else {
      $("tavling-bild").hidden = true;
    }
    varjeI(T.punkter, function (p) {
      $("tavling-punkter").appendChild(el("div", { klass: "punkt" },
        el("h3", { text: p.rubrik }),
        el("p", { text: p.text }),
        p.lank ? el("p", null, extern(p.lank, p.lankText || p.lank, "pil")) : null));
    });
  }

  /* ---- Dokument ---- */
  varjeI(D.dokument, function (grupp) {
    var ul = el("ul", { klass: "filer" });
    varjeI(grupp.filer, function (f) {
      var typ = (String(f.fil).split(".").pop() || "").toUpperCase().slice(0, 4);
      ul.appendChild(el("li", null,
        el("a", { href: "dokument/" + encodeURI(f.fil), target: "_blank" },
          el("span", { klass: "filtyp", text: typ }),
          el("span", { klass: "filnamn", text: f.namn }))));
    });
    $("dokument-lista").appendChild(el("div", { klass: "kort" }, el("h3", { text: grupp.rubrik }), ul));
  });

  /* ---- Länkar ---- */
  varjeI(D.lankar, function (l) {
    var doman = "";
    try { doman = new URL(l.url).hostname.replace(/^www\./, ""); } catch (e) { /* ok */ }
    $("lank-lista").appendChild(el("li", null,
      el("a", { href: l.url, target: "_blank", rel: "noopener" },
        el("span", { klass: "lanknamn", text: l.namn }),
        el("span", { klass: "liten", text: doman }))));
  });

  /* ---- Styrelse ---- */
  function personer(lista, mal) {
    varjeI(lista, function (p) {
      $(mal).appendChild(el("li", null,
        el("span", { klass: "person-namn", text: p.namn }),
        el("span", { klass: "person-roll", text: p.roll })));
    });
  }
  personer(D.styrelse, "styrelse-lista");
  personer(D.ovrigaFortroendevalda, "ovriga-lista");

  /* ---- Kontakt ---- */
  var K = D.kontakt || {};
  var adr = $("kontakt-adress");
  [K.namn, K.adress, K.postadress].forEach(function (rad) {
    if (rad) adr.appendChild(el("span", { text: rad }));
  });
  var satt = $("kontakt-satt");
  if (K.epost) {
    satt.appendChild(el("a", { href: "mailto:" + K.epost, text: K.epost }));
    satt.appendChild(el("br"));
  }
  if (fbUrl) satt.appendChild(extern(fbUrl, "Facebook / Messenger"));
  var kb = $("kontakt-betalning");
  varjeI(M.betalning, function (b, i) {
    if (i) kb.appendChild(el("br"));
    kb.appendChild(document.createTextNode(b.satt + " " + b.nummer));
  });
  $("fot-org").textContent = (K.namn || "") + (K.orgnr ? " · Org.nr " + K.orgnr : "");
})();
