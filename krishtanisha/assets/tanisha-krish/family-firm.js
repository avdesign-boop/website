(function () {

    const firmText = "Firm: Pooja Saares Coture";

    function fixFamily() {

        const elements = Array.from(
            document.querySelectorAll(
                "body div, body p, body span, body section"
            )
        );

        const candidates = elements.filter(el => {

            const text = el.textContent
                .replace(/\s+/g, " ")
                .trim();

            return text.includes("Agarwal Family") &&
                   /Malawat/i.test(text) &&
                   !text.includes("Best Wishes") &&
                   el.getBoundingClientRect().height > 0;
        });

        candidates.sort(
            (a, b) => a.textContent.length - b.textContent.length
        );

        const card = candidates[0];

        if (!card) return;

        if (card.textContent.includes(firmText)) return;

        const existing = document.getElementById("tk-final-firm");

        if (existing) existing.remove();

        const firm = document.createElement("div");

        firm.id = "tk-final-firm";
        firm.textContent = firmText;

        firm.style.cssText = `
            display: block !important;
            visibility: visible !important;
            opacity: 1 !important;
            position: relative !important;
            width: 100% !important;
            margin: 6px auto 0 !important;
            padding: 0 !important;
            text-align: center !important;
            font-family: inherit !important;
            font-size: inherit !important;
            color: inherit !important;
            line-height: 1.5 !important;
            z-index: 10 !important;
        `;

        card.appendChild(firm);

        console.log("TK: FAMILY FIRM VISIBLE");
    }

    function fixReception() {

        const couple = document.querySelector(
            'img[src*="page7-couple-ODFQ7wsE"]'
        );

        if (!couple) return;

        couple.style.setProperty(
            "z-index", "30", "important"
        );

        const position = getComputedStyle(couple).position;

        if (position === "static") {
            couple.style.setProperty(
                "position", "relative", "important"
            );
        }

        document.querySelectorAll(
            'img[src*="page7-leftabove"],' +
            'img[src*="page7-rightabove"],' +
            'img[src*="page7-grass"]'
        ).forEach(img => {

            img.style.setProperty(
                "z-index", "5", "important"
            );

            if (getComputedStyle(img).position === "static") {
                img.style.setProperty(
                    "position", "relative", "important"
                );
            }
        });

        if (!couple.dataset.tkLayerFixed) {

            couple.dataset.tkLayerFixed = "true";

            console.log("TK: RECEPTION LAYERS UPDATED");
        }
    }

    function applyFixes() {
        fixFamily();
        fixReception();
    }

    function start() {

        console.log("TK: FINAL FAMILY AND RECEPTION FIX LOADED");

        applyFixes();

        setInterval(applyFixes, 800);
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded", start
        );

    } else {
        start();
    }

})();