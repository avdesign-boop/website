(function () {
    "use strict";

    const base = "./assets/";

    const events = [
        {
            id:"biyahaat",
            name:"Biyahaat",
            day:"10",
            weekday:"THURSDAY",
            time:"11:01 AM onwards",
            start:"110100",
            end:"130000",
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad",
            subtitle:"A beautiful beginning to our celebrations",
            theme:"gold",
            bg:"page6-bg-CL7pcC8m.png",
            art:"tanisha-krish/biyahaat.png"
        },
        {
            id:"mehandi",
            name:"Mehandi",
            day:"12",
            weekday:"SATURDAY",
            time:"11:01 AM onwards",
            start:"110100",
            end:"180000",
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad",
            subtitle:"Colours of love and happiness",
            theme:"green",
            bg:"page4-bg-2Cy-MHqh.png",
            art:"tanisha-krish/mehandi.png"
        },
        {
            id:"carnival",
            name:"Carnival / Bhaath",
            day:"13",
            weekday:"SUNDAY",
            time:"10:01 AM onwards",
            start:"100100",
            end:"140000",
            venue:"Surya Lawns",
            subtitle:"A celebration of traditions and togetherness",
            theme:"pink",
            bg:"page4-bg-2Cy-MHqh.png",
            art:"tanisha-krish/carnival-bhaath.png"
        },
        {
            id:"sagai",
            name:"Sagai",
            day:"13",
            weekday:"SUNDAY",
            time:"8:01 PM onwards",
            start:"200100",
            end:"210000",
            venue:"Classic Convention Three",
            subtitle:"A promise of forever under the stars",
            theme:"night",
            page:5
        },
        {
            id:"haldi",
            name:"Haldi",
            day:"14",
            weekday:"MONDAY",
            time:"10:01 AM onwards",
            start:"100100",
            end:"110000",
            venue:"Ginger Hyderabad, Airport Road",
            subtitle:"A little sunshine and a lot of love",
            theme:"gold",
            page:4
        },
        {
            id:"baraat",
            name:"Baraat",
            day:"14",
            weekday:"MONDAY",
            time:"5:00 PM",
            start:"170000",
            end:"180000",
            venue:"Ginger Hyderabad, Airport Road",
            subtitle:"Join us for the joyous wedding procession",
            theme:"peach",
            page:6
        },
        {
            id:"reception",
            name:"Wedding & Reception",
            day:"14",
            weekday:"MONDAY",
            time:"8:01 PM onwards",
            start:"200100",
            end:"210000",
            venue:"Citadel Hotels & Conventions By Vinnca",
            subtitle:"An evening of love, laughter and celebration",
            theme:"royal",
            page:7
        }
    ];

    // Pages can hide events by setting window.TK_REMOVE_EVENTS = ["id", ...]
    const removed = window.TK_REMOVE_EVENTS || [];

    if (removed.length) {
        const css = document.createElement("style");
        css.textContent = ".tk-removed-event{display:none!important}";
        document.head.appendChild(css);
    }

    function calendarURL(e) {
        const date = "202612" + e.day;

        return "https://calendar.google.com/calendar/render?" +
            new URLSearchParams({
                action:"TEMPLATE",
                text:"Tanisha & Krish - " + e.name,
                dates:date+"T"+e.start+"/"+date+"T"+e.end,
                ctz:"Asia/Kolkata",
                location:e.venue,
                details:"Wedding celebrations of Tanisha Garg and Krish Mittal"
            }).toString();
    }

    function eventDetails(e) {
        const content = document.createElement("div");

        content.className =
            "tk-scene-details tk-theme-" + e.theme;

        content.innerHTML = `
            <h2>${e.name}</h2>
            <p class="tk-scene-subtitle">${e.subtitle}</p>

            <div class="tk-scene-weekday">${e.weekday}</div>

            <a class="tk-scene-date"
               href="${calendarURL(e)}"
               target="_blank"
               rel="noopener noreferrer"
               title="Add ${e.name} to Google Calendar">

                <span>DEC</span>
                <strong>${e.day}</strong>
                <span>2026</span>

            </a>

            <p class="tk-scene-time">${e.time}</p>
            <p class="tk-scene-venue">${e.venue}</p>
        `;

        return content;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("tk-scene-visible");
            }
        });
    }, {threshold:0.12});

    function findOriginalScene(page) {
        const bg = Array.from(document.images).find(img =>
            (img.getAttribute("src") || "")
                .includes("page"+page+"-bg-")
        );

        if (!bg) return null;

        let el = bg.parentElement;

        while (el && el !== document.body) {
            const images = Array.from(el.querySelectorAll("img"));

            const ownImages = images.filter(img =>
                (img.getAttribute("src") || "")
                    .includes("page"+page+"-")
            );

            const otherScenes = images.some(img => {
                const src = img.getAttribute("src") || "";
                const match = src.match(/page(\d+)-bg-/);
                return match && Number(match[1]) !== page;
            });

            if (otherScenes) return null;

            if (ownImages.length >= 4) return el;

            el = el.parentElement;
        }

        return null;
    }

    function updateOriginalScene(e, scene) {
        if (scene.dataset.tkEvent) return;

        scene.dataset.tkEvent = e.id;
        scene.classList.add("tk-updated-scene");

        // Hide original event text artwork only.
        const textImages = Array.from(
            scene.querySelectorAll("img")
        ).filter(img => {
            const src = img.getAttribute("src") || "";

            return new RegExp(
                "page"+e.page+"-text\\d*-"
            ).test(src);
        });

        textImages.forEach(img => {
            img.classList.add("tk-old-event-text");
        });

        // Hide original HTML text without hiding
        // decorative images or their animation wrappers.

        const walker = document.createTreeWalker(
            scene,
            NodeFilter.SHOW_TEXT
        );

        const oldTextParents = new Set();

        while (walker.nextNode()) {
            const node = walker.currentNode;
            const value = node.nodeValue.trim();
            const parent = node.parentElement;

            if (!value || !parent) continue;

            if (parent.closest(
                "script,style,svg,.tk-scene-details"
            )) continue;

            if (parent.querySelector("img,video,canvas")) {
                console.warn(
                    "TK: Mixed artwork/text container:",
                    value
                );
                continue;
            }

            oldTextParents.add(parent);
        }

        oldTextParents.forEach(el => {
            el.classList.add("tk-old-html-text");
        });

        // Hide old date links and controls.

        scene.querySelectorAll("a,button").forEach(el => {
            if (el.textContent.trim() &&
                !el.querySelector("img,video,canvas")) {
                el.classList.add("tk-old-html-text");
            }
        });

        // Replace only the Haldi couple.

        if (e.id === "haldi") {
            const couple = Array.from(
                scene.querySelectorAll("img")
            ).find(img =>
                (img.getAttribute("src") || "")
                    .includes("page4-couple-")
            );

            if (couple) {
                couple.src =
                    "./assets/tanisha-krish/haldi-stage.png";

                couple.classList.add("tk-haldi-couple");

                console.info("TK: Haldi couple replaced.");
            } else {
                console.warn("TK: Haldi couple not found.");
            }
        }

        // Add exactly one new event details block.

        scene.querySelectorAll(".tk-scene-details")
            .forEach(el => el.remove());

        scene.appendChild(eventDetails(e));

        observer.observe(scene);

        console.info(
            "TK updated:",
            e.name,
            "Old text elements hidden:",
            oldTextParents.size
        );
    }

    function hideStaticItinerary() {
        const root = document.getElementById("root");

        if (!root) return;

        root.querySelectorAll("img").forEach(img => {
            const src = img.getAttribute("src") || "";

            if (!/wedding-itinerary\.jpe?g/i.test(src)) {
                return;
            }

            let target = img;

            for (
                let el = img.parentElement;
                el && el !== root;
                el = el.parentElement
            ) {
                if (
                    el.parentElement === root ||
                    el.querySelector("[data-tk-event]")
                ) break;

                const images = Array.from(
                    el.querySelectorAll("img")
                );

                const otherArtwork = images.some(
                    item => item !== img
                );

                if (otherArtwork) break;

                target = el;

                if (
                    /Tap any event date/i.test(
                        el.textContent
                    )
                ) break;
            }

            target.classList.add("tk-static-itinerary-hidden");
        });

        root.querySelectorAll("p,span").forEach(el => {
            if (
                /^Tap any event date to add it to your Google Calendar\.?$/i
                    .test(el.textContent.trim())
            ) {
                el.classList.add(
                    "tk-static-itinerary-hidden"
                );
            }
        });
    }
    function createNewScene(e) {
        const scene = document.createElement("section");

        scene.id = "tk-event-" + e.id;
        scene.dataset.tkEvent = e.id;

        scene.className =
            "tk-new-event-scene tk-new-" + e.theme;

        scene.innerHTML = `
            <img class="tk-new-bg"
                 src="${base+e.bg}" alt="">

            <div class="tk-new-tint"></div>

            <img class="tk-new-top"
                 src="${base}page6-top-DAGcCaVI.png"
                 alt="">

            <img class="tk-new-left"
                 src="${base}page6-lefttree-DLXP7uv1.png"
                 alt="">

            <img class="tk-new-right"
                 src="${base}page6-righttree-TH-D7LYT.png"
                 alt="">

            <img class="tk-new-art"
                 src="${base+e.art}" alt="">
        `;

        scene.appendChild(eventDetails(e));

        observer.observe(scene);

        return scene;
    }

    function install() {
        hideStaticItinerary();
        const originals = {};

        for (const page of [4,5,6,7]) {
            originals[page] = findOriginalScene(page);

            if (!originals[page]) return;
        }

        const unique = new Set(Object.values(originals));

        if (unique.size !== 4) return;

        const parent = originals[4].parentElement;

        if (!Object.values(originals).every(
            scene => scene.parentElement === parent
        )) {
            console.warn("TK: Scene order requires inspection.");
            return;
        }

        if (parent.dataset.tkSevenEvents === "ready") {
            return;
        }

        const first = originals[4];

        // New events before existing wedding scenes
        for (const e of events.slice(0,3)) {
            if (removed.includes(e.id)) continue;
            if (!document.getElementById("tk-event-"+e.id)) {
                parent.insertBefore(createNewScene(e),first);
            }
        }

        // Update existing animated sections
        events.filter(e => e.page).forEach(e => {
            if (removed.includes(e.id)) {
                originals[e.page].classList.add("tk-removed-event");
                return;
            }
            updateOriginalScene(e,originals[e.page]);
        });

        // Chronological order: Sagai before Haldi
        parent.insertBefore(originals[5],originals[4]);

        parent.dataset.tkSevenEvents = "ready";

        console.info("TK: Seven animated wedding events ready.");
    }

    function start() {
        const watcher = new MutationObserver(install);

        watcher.observe(document.body,{
            childList:true,
            subtree:true
        });

        install();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded",start);
    } else {
        start();
    }
})();
/* TK-ANIMATED-TEXT-FIX-START */

(function () {
    "use strict";

    const sceneSelector = [
        '[data-tk-event="haldi"]',
        '[data-tk-event="sagai"]',
        '[data-tk-event="baraat"]',
        '[data-tk-event="reception"]'
    ].join(",");

    function hideOriginalText() {

        document.querySelectorAll(sceneSelector)
            .forEach(scene => {

                const walker = document.createTreeWalker(
                    scene,
                    NodeFilter.SHOW_TEXT
                );

                while (walker.nextNode()) {

                    const node = walker.currentNode;
                    const el = node.parentElement;

                    if (!el || !node.nodeValue.trim()) {
                        continue;
                    }

                    // Never hide new wedding details.
                    if (el.closest(".tk-scene-details")) {
                        continue;
                    }

                    if (el.closest("script,style,svg")) {
                        continue;
                    }

                    if (!el.classList.contains(
                        "tk-legacy-animated-text"
                    )) {
                        el.classList.add(
                            "tk-legacy-animated-text"
                        );
                    }
                }

                // Original event text images.
                const page = {
                    haldi: 4,
                    sagai: 5,
                    baraat: 6,
                    reception: 7
                }[scene.dataset.tkEvent];

                scene.querySelectorAll("img").forEach(img => {

                    const src = img.getAttribute("src") || "";

                    if (
                        src.includes("page" + page + "-text")
                    ) {
                        img.classList.add(
                            "tk-legacy-animated-image"
                        );
                    }
                });
            });
    }

    let scheduled = false;

    function scheduleCleanup() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            hideOriginalText();
        });
    }

    function startCleanup() {

        const watcher = new MutationObserver(
            scheduleCleanup
        );

        watcher.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

        hideOriginalText();

        // Catch delayed animation content.
        window.addEventListener(
            "scroll",
            scheduleCleanup,
            { passive: true }
        );

        console.info(
            "TK: Animated legacy text cleanup active."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            startCleanup
        );
    } else {
        startCleanup();
    }

})();

/* TK-ANIMATED-TEXT-FIX-END */
