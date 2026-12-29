"use client";

/**
 * One place that decides where the page opens and how in-page links behave.
 *
 *   Fresh visit                      -> top of the page (hero + its opening animation)
 *   Refresh                          -> stays exactly where the visitor was
 *   Shared link with a section (#trainingen) -> opens straight at that section
 *   Back / forward from another page -> returns to the exact spot the visitor left
 *   Menu, footer and button links    -> scroll to the section; the URL stays clean and no history
 *                                       entries are added, so Back leaves the site
 *
 * The browser's own scroll restoration is switched off because the pinned, scroll-driven sections
 * (shapes, dark problem screen, Wat we doen) are very tall and restoring mid-animation looks broken.
 */

import { useEffect } from "react";

const KEY = "towson-scroll-y";

function jump(top) {
    window.scrollTo({ top, behavior: "instant" });
}

function findTarget(hash) {
    if (!hash || hash.length < 2) return null;
    try {
        return document.querySelector(decodeURIComponent(hash));
    } catch {
        return null;
    }
}

function topOf(el) {
    return el.getBoundingClientRect().top + window.scrollY;
}

// where to land for a section: normal sections leave room for the navbar,
// tall pinned sections (scroll animations) start exactly at their top
function landingFor(el) {
    const pinned = el.offsetHeight > window.innerHeight * 1.5;
    const nav = document.querySelector("header")?.offsetHeight || 72;
    return Math.max(0, topOf(el) - (pinned ? 0 : nav));
}

export default function ScrollManager() {
    useEffect(() => {
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // ---- where to open
        const navType = performance.getEntriesByType?.("navigation")?.[0]?.type;
        let saved = null;
        try {
            saved = sessionStorage.getItem(KEY);
        } catch { }

        // arriving from another page with a section in the URL (e.g. the menu on /over-ons -> "/#onze-mensen"):
        // land on that section, and check again once images/fonts/video have loaded, because the page can still
        // grow above the section in the first moments
        const openHash = navType !== "back_forward" && navType !== "reload" && location.hash && location.hash !== "#home";
        const landOnHash = () => {
            const target = findTarget(location.hash);
            if (target) jump(landingFor(target));
        };
        requestAnimationFrame(() =>
            requestAnimationFrame(() => {
                if (openHash) landOnHash();
                else if ((navType === "back_forward" || navType === "reload") && saved !== null) jump(Number(saved));
                else jump(0);
            })
        );
        let settle = 0;
        const onLoaded = () => {
            if (!openHash) return;
            landOnHash();
            settle = setTimeout(() => {
                landOnHash();
                history.replaceState(null, "", location.pathname + location.search); // clean URL; refresh then stays put
            }, 400);
        };
        if (document.readyState === "complete") onLoaded();
        else window.addEventListener("load", onLoaded, { once: true });

        // ---- remember the position for the Back button
        const save = () => {
            try {
                sessionStorage.setItem(KEY, String(Math.round(window.scrollY)));
            } catch { }
        };
        window.addEventListener("pagehide", save);
        let saveTimer = 0;
        const onScrollSave = () => {
            clearTimeout(saveTimer);
            saveTimer = setTimeout(save, 150);
        };
        window.addEventListener("scroll", onScrollSave, { passive: true });

        // ---- in-page links (#...)
        const onClick = (e) => {
            if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const link = e.target.closest?.("a[href]");
            if (!link || link.target === "_blank") return;
            const url = new URL(link.getAttribute("href"), location.href);
            if (url.origin !== location.origin || url.pathname !== location.pathname) return; // another page: normal navigation
            const hash = url.hash || "#home";
            if (hash === "#main-content") return; // keyboard skip link keeps its normal focus behaviour
            const target = hash === "#home" ? document.body : findTarget(hash);
            if (!target) return;
            e.preventDefault();

            requestAnimationFrame(() => scrollToTarget(hash, target));
        };
        const scrollToTarget = (hash, target) => {
            const goal = hash === "#home" ? 0 : landingFor(target);
            const distance = Math.abs(goal - window.scrollY);
            // long trips through the pinned sections would replay every animation: jump close first, then glide in
            if (!reduced && distance > window.innerHeight * 3) {
                jump(goal + (goal > window.scrollY ? -1 : 1) * window.innerHeight * 0.6);
            }
            window.scrollTo({ top: goal, behavior: reduced ? "instant" : "smooth" });
            if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        };
        document.addEventListener("click", onClick);

        // ---- typing a #section in the address bar on the same page
        const onHash = () => {
            const target = findTarget(location.hash);
            if (target) jump(landingFor(target));
        };
        window.addEventListener("hashchange", onHash);

        return () => {
            window.removeEventListener("pagehide", save);
            window.removeEventListener("load", onLoaded);
            clearTimeout(settle);
            window.removeEventListener("scroll", onScrollSave);
            clearTimeout(saveTimer);
            document.removeEventListener("click", onClick);
            window.removeEventListener("hashchange", onHash);
        };
    }, []);

    return null;
}