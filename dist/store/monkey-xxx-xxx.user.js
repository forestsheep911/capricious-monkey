// ==UserScript==
// @name                monkey-xxx-xxx
// @namespace           https://github.com/yourname/your-app
// @version             0.0.1
// @description         write description here
// @author              you
// @copyright           you
// @license             MIT
// @match               https://*
// @run-at              document-end
// @supportURL          https://github.com/yourname/your-app/issues
// @homepage            https://github.com/yourname/your-app
// @icon                https://img.icons8.com/ios/50/000000/happy-eyes.png
// ==/UserScript==
/* eslint-disable */ /* spell-checker: disable */
// @[ You can find all source codes in GitHub repo ]
(function(){"use strict";(()=>{const o=document.querySelector("#capricious-monkey-dev-badge");o&&o.remove();const e=document.createElement("div");e.id="capricious-monkey-dev-badge",e.textContent=`Capricious Monkey live reload ${new Date().toLocaleTimeString()}`,e.style.cssText=["position: fixed","right: 16px","bottom: 16px","z-index: 2147483647","padding: 8px 10px","border: 1px solid #1f2937","border-radius: 6px","background: #111827","color: #ffffff","font: 12px/1.4 Arial, sans-serif","box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22)"].join(";"),document.body.append(e)})()})();
