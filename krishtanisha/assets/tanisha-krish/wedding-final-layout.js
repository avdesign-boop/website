(function () {
    "use strict";

    if (window.TKFinalLayoutReady) return;
    window.TKFinalLayoutReady = true;

    const receptionURL =
        "https://maps.app.goo.gl/ZCiQptc4vgx6AemY8?g_st=ac";

    function findScene(page) {

        const bg = Array.from(document.images).find(img =>
            (img.getAttribute("src") || "")
                .includes("page" + page + "-bg-")
        );

        if (!bg) return null;

        let el = bg.parentElement;

        while (el && el !== document.body) {

            const images = Array.from(
                el.querySelectorAll("img")
            );

            const otherPage = images.some(img => {

                const src = img.getAttribute("src") || "";

                const match = src.match(/page(\d+)-bg-/);

                return match &&
                    Number(match[1]) !== page;
            });

            if (otherPage) return null;

            const count = images.filter(img =>
                (img.getAttribute("src") || "")
                    .includes("page" + page + "-")
            ).length;

            if (count >= 4) return el;

            el = el.parentElement;
        }

        return null;
    }

    function updateReceptionLocation() {

        const scene = findScene(3);

        if (!scene) return;

        if (scene.querySelector(
            ".tk-main-reception-location"
        )) return;

        const candidates = Array.from(
            scene.querySelectorAll("a")
        );

        const oldLink = candidates.find(a =>
            /maps\.app\.goo\.gl|google\.com\/maps/i
                .test(a.href)
        );

        const oldText = Array.from(
            scene.querySelectorAll("p,h2,h3,span")
        ).find(el =>
            /Khao\s*Lak\s*Marriott/i
                .test(el.textContent) &&
            el.children.length === 0
        );

        const venueImage = scene.querySelector(
            'img[src*="page3-text1-"]'
        );

        const link = document.createElement("a");

        link.className = "tk-main-reception-location";
        link.href = receptionURL;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.innerHTML = `
            CITADEL HOTELS &amp; CONVENTIONS<br>
            BY VINNCA
            <small>14 December 2026 | 8:00 PM</small>
            <small>Get Directions &#8599;</small>
        `;

        if (oldLink) {

            oldLink.href = receptionURL;

            const label = oldLink.querySelector(
                'img[src*="page3-text1-"]'
            );

            if (label) {

                label.style.setProperty(
                    "display","none","important"
                );

                // Avoid nested anchor elements.
                const text = document.createElement("span");

                text.className = link.className;
                text.innerHTML = link.innerHTML;

                label.insertAdjacentElement(
                    "afterend",text
                );

            } else {

                const text = document.createElement("span");

                text.className = link.className;
                text.innerHTML = link.innerHTML;

                oldLink.replaceChildren(text);
            }

        } else if (oldText) {

            oldText.replaceWith(link);

        } else if (venueImage) {

            venueImage.style.setProperty(
                "display","none","important"
            );

            venueImage.insertAdjacentElement(
                "afterend",link
            );

        } else {
            return;
        }

        console.info(
            "TK: Countdown reception location updated."
        );
    }

    function updateFamilies() {

        const paragraphs = Array.from(
            document.querySelectorAll("p")
        );

        const first = paragraphs.find(p =>
            /^(Gaba|Agarwal) Family$/i
                .test(p.textContent.trim()) &&
            !p.closest(".tk-family-card")
        );

        const second = paragraphs.find(p =>
            /^Khurana Family$/i
                .test(p.textContent.trim()) &&
            !p.closest(".tk-family-card")
        );

        if (first) {

            const card = first.parentElement;

            card.classList.add("tk-family-card");

            card.innerHTML = `
                <h3 class="tk-family-title">
                    Agarwal Family
                </h3>

                <p class="tk-family-label">
                    Grandparents
                </p>

                <p class="tk-family-line">
                    Late Jawahar Lal Ji
                </p>

                <p class="tk-family-line">
                    Late Madhubala Ji Agarwal
                </p>

                <hr class="tk-family-divider">

                <p class="tk-family-label">
                    Parents
                </p>

                <p class="tk-family-line">
                    Ram Agarwal &amp; Nidhi Agarwal
                </p>

                <p class="tk-family-label">
                    Sister
                </p>

                <p class="tk-family-line">
                    Kashish Mittal
                </p>

                <hr class="tk-family-divider">

                <p class="tk-family-line">
                    Firm Jawaharlal Ramratan Agarwal
                </p>

                <p class="tk-family-line">
                    Malawat Pariwar
                </p>
            `;

            let parent = card.parentElement;

            if (parent) {
                parent.style.setProperty(
                    "gap","14px","important"
                );
            }

            const scene = findScene(13);

            if (scene && scene.contains(card)) {
                scene.classList.add("tk-family-scene");
            }

            console.info(
                "TK: Agarwal family details updated."
            );
        }

        if (second) {

            const card = second.parentElement;

            card.classList.add("tk-family-card");

            card.innerHTML = `
                <h3 class="tk-family-title">
                    Best Wishes
                </h3>

                <p class="tk-family-line">
                    Ramesh
                </p>

                <p class="tk-family-line">
                    Deepesh
                </p>

                <p class="tk-family-line">
                    Ritesh
                </p>
            `;

            console.info(
                "TK: Best wishes updated."
            );
        }
    }

    let scheduled = false;

    function update() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {

            scheduled = false;

            updateReceptionLocation();
            updateFamilies();

        });
    }

    function start() {

        const observer = new MutationObserver(update);

        observer.observe(document.body,{
            childList: true,
            subtree: true
        });

        update();

        console.info(
            "TK: Final wedding layout ready."
        );
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",start
        );

    } else {
        start();
    }

})();