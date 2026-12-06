// ==UserScript==
// @name         Insta Lite do Johnny
// @description  Instagram sem Reels, sem Explorar, só quem você segue, com pausa antes de entrar.
// @version      1.0
// @match        *://*.instagram.com/*
// @downloadURL  https://johnnysampaio2-code.github.io/pausa/insta-lite.user.js
// @updateURL    https://johnnysampaio2-code.github.io/pausa/insta-lite.user.js
// @run-at       document-start
// @inject-into  content
// ==/UserScript==

(function () {
  "use strict";

  var LIMITE_MIN = 15; // aviso depois de 15 minutos

  // 1) Esconde Reels, Explorar e sugestões
  var css = [
    'a[href^="/reels"]', 'a[href^="/explore"]',
    'a[href*="/reels/"][role="link"]',
    'svg[aria-label="Reels"]', 'svg[aria-label="Explorar"]', 'svg[aria-label="Explore"]',
    'svg[aria-label="Pesquisar"]', 'svg[aria-label="Search"]',
    'a[href="/explore/search/"]'
  ].join(",") + "{display:none!important}" +
    "#il-pausa{position:fixed;inset:0;z-index:2147483647;background:#1f1b18;color:#f3ece4;display:flex;flex-direction:column;align-items:center;justify-content:center;font:17px -apple-system,system-ui,sans-serif;text-align:center;padding:28px}" +
    "#il-pausa h1{font-size:24px;margin:0 0 10px}" +
    "#il-pausa p{opacity:.85;max-width:320px;line-height:1.45;margin:6px 0}" +
    "#il-bola{width:90px;height:90px;border-radius:50%;background:#b0703f;margin:26px;transition:transform 4s ease-in-out}" +
    "#il-pausa button{font:inherit;border:0;border-radius:12px;padding:13px 18px;margin:6px;width:260px}" +
    "#il-ok{background:#b0703f;color:#fff}#il-sair{background:#3a332e;color:#f3ece4}" +
    "#il-pausa button:disabled{opacity:.35}" +
    "#il-aviso{position:fixed;left:12px;right:12px;bottom:80px;z-index:2147483646;background:#1f1b18;color:#f3ece4;border-radius:14px;padding:14px;font:15px -apple-system,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.4)}" +
    "#il-aviso button{margin-top:10px;margin-right:8px;border:0;border-radius:10px;padding:9px 12px;font:inherit}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  // 2) Redireciona Reels/Explorar e força o feed "Seguindo"
  function guarda() {
    var p = location.pathname;
    if (p.indexOf("/reels") === 0 || p.indexOf("/explore") === 0) {
      location.replace("/?variant=following");
      return;
    }
    if (p === "/" && location.search.indexOf("variant=following") === -1) {
      location.replace("/?variant=following");
    }
  }
  guarda();
  setInterval(guarda, 700);

  // 3) Pausa de entrada (1x a cada 30 min)
  var agora = Date.now();
  var ultima = +(sessionStorage.getItem("il-entrada") || 0);
  function mostrarPausa() {
    if (document.getElementById("il-pausa")) return;
    var d = document.createElement("div");
    d.id = "il-pausa";
    d.innerHTML =
      "<h1>Pausa.</h1><p>Três respirações antes de entrar.</p>" +
      '<div id="il-bola"></div>' +
      '<p id="il-txt">Inspire…</p>' +
      "<p><b>Pra que você está abrindo agora?</b></p>" +
      '<button id="il-ok" disabled>Tenho um motivo. Entrar</button>' +
      '<button id="il-sair">Não preciso. Sair</button>';
    document.documentElement.appendChild(d);
    var bola = d.querySelector("#il-bola"), txt = d.querySelector("#il-txt");
    var passos = 0;
    function ciclo() {
      var dentro = passos % 2 === 0;
      bola.style.transform = dentro ? "scale(1.6)" : "scale(1)";
      txt.textContent = dentro ? "Inspire…" : "Solte devagar…";
      passos++;
      if (passos < 6) setTimeout(ciclo, 4000);
      else { txt.textContent = "Pronto."; d.querySelector("#il-ok").disabled = false; }
    }
    setTimeout(ciclo, 200);
    d.querySelector("#il-ok").onclick = function () {
      sessionStorage.setItem("il-entrada", String(Date.now()));
      sessionStorage.setItem("il-inicio", String(Date.now()));
      d.remove();
    };
    d.querySelector("#il-sair").onclick = function () {
      location.href = "https://johnnysampaio2-code.github.io/pausa/";
    };
  }
  if (agora - ultima > 30 * 60 * 1000) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrarPausa);
    else mostrarPausa();
  }

  // 4) Aviso de tempo
  setInterval(function () {
    var ini = +(sessionStorage.getItem("il-inicio") || 0);
    if (!ini || document.getElementById("il-aviso")) return;
    var min = (Date.now() - ini) / 60000;
    if (min >= LIMITE_MIN) {
      var a = document.createElement("div");
      a.id = "il-aviso";
      a.innerHTML = "Já são " + Math.round(min) + " min aqui. Ainda é o motivo que te trouxe?" +
        '<br><button id="il-fim" style="background:#b0703f;color:#fff">Encerrar</button>' +
        '<button id="il-mais" style="background:#3a332e;color:#f3ece4">Mais 5 min</button>';
      document.body.appendChild(a);
      a.querySelector("#il-fim").onclick = function () {
        sessionStorage.removeItem("il-entrada");
        location.href = "https://johnnysampaio2-code.github.io/pausa/";
      };
      a.querySelector("#il-mais").onclick = function () {
        sessionStorage.setItem("il-inicio", String(Date.now() - (LIMITE_MIN - 5) * 60000));
        a.remove();
      };
    }
  }, 30000);
})();
