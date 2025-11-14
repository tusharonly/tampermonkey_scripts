// ==UserScript==
// @name         Wallofportfolios iframe link extractor
// @namespace    http://tampermonkey.net/
// @version      2025-11-14
// @description  Extract portfolio links
// @author       You
// @match        https://www.wallofportfolios.in/portfolios/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function () {
    'use strict'

    const iframe = document.querySelector("iframe");
    if (!iframe) return;

    const url = iframe.src;
    if (!url) return;

    const link = document.createElement("a");
    link.href = url;
    link.textContent = url;
    link.style.display = "block";

    iframe.parentNode.insertBefore(link, iframe);
})();
