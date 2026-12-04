(function () {
    "use strict";

    if (window.TKLastCorrections) return;
    window.TKLastCorrections = true;

    let activeAudio = null;

    // Track music even when Audio is created through JavaScript.
    const originalPlay = HTMLMediaElement.prototype.play;

    HTMLMediaElement.prototype.play = function (...args) {
        if (
            this.tagName === "AUDIO" ||
            /\.(mp3|mpeg|wav|ogg)(\?|$)/i.test(
                this.currentSrc || this.src || ""
            )
        ) {
            activeAudio = this;
        }

        return originalPlay.apply(this, args);
    };

    document.addEventListener("play", function (e) {
        if (e.target instanceof HTMLAudioElement) {
            activeAudio = e.target;
        }
    }, true);

    function removePunjabi() {

        document.querySelectorAll(
            'img[src*="page2-text1-"]'
        ).forEach(img => {
            img.style.setProperty(
                "display", "none", "important"
            );
        });

        document.querySelectorAll(
            "#root p, #root span, #root div"
        ).forEach(el => {

            if (
                el.children.length === 0 &&
                /[\u0A00-\u0A7F]/.test(el.textContent)
            ) {
                el.style.setProperty(
                    "display", "none", "important"
                );
            }
        });
    }

    function findFamilyScene() {

        const root = document.getElementById("root");
        if (!root) return null;

        const family = root.querySelector(
            ".tk-family-scene"
        );

        if (family) return family;

        const card = [...root.querySelectorAll(
            ".tk-family-card, h3, p"
        )].find(el =>
            /^Agarwal Family$/i.test(
                el.textContent.trim()
            )
        );

        if (!card) return null;

        let el = card;

        while (el && el !== root) {

            if (el.querySelector(
                'img[src*="page13-bg-"]'
            )) {
                return el;
            }

            el = el.parentElement;
        }

        return null;
    }

    function moveGallery() {

        const gallery = document.getElementById(
            "tk-prewedding"
        );

        const family = findFamilyScene();

        if (
            gallery &&
            family &&
            family.parentElement &&
            !family.contains(gallery) &&
            !gallery.contains(family)
        ) {

            if (gallery.nextElementSibling !== family) {

                family.parentElement.insertBefore(
                    gallery, family
                );

                console.info(
                    "TK: Gallery moved before family."
                );
            }
        }
    }

    function replaceBaraatCouple() {

        const scene = document.querySelector(
            '[data-tk-event="baraat"]'
        );

        if (!scene) return;

        const couple = scene.querySelector(
            'img[src*="page6-couple-"]'
        );

        if (!couple || couple.dataset.tkReplaced) return;

        const replacement =
            "./assets/tanisha-krish/baraat-couple.png";

        const test = new Image();

        test.onload = function () {

            couple.dataset.tkReplaced = "true";
            couple.src = replacement;
            couple.classList.add("tk-baraat-couple");

            console.info("TK: Baraat couple replaced.");
        };

        test.src = replacement;
    }

    function musicControl() {

        let button = document.getElementById(
            "tk-music-toggle"
        );

        if (!button) {

            button = document.createElement("button");
            button.id = "tk-music-toggle";
            button.type = "button";

            document.body.appendChild(button);
        }

        function getAudio() {
            return activeAudio ||
                document.querySelector("audio");
        }

        const audio = getAudio();

        const playing = audio && !audio.paused;

        const label = playing
            ? "\u275A\u275A"
            : "\u266B";

        if (button.textContent !== label) {
            button.textContent = label;
        }

        button.title = playing
            ? "Pause music"
            : "Play music";

        button.setAttribute(
            "aria-label", button.title
        );

        button.onclick = async function () {

            const media = getAudio();

            if (!media) {
                console.warn(
                    "TK: Music player not detected yet."
                );
                return;
            }

            try {

                if (media.paused) {
                    await media.play();
                } else {
                    media.pause();
                }

            } catch (error) {
                console.warn(error);
            }

            musicControl();
        };
    }

    function updateCredit() {

        const credit = document.getElementById(
            "tk-final-credit"
        );

        if (!credit) return;

        const html =
            'Developed by <a href="tel:+918179322219">' +
            'AV Designs - 8179322219</a>';

        if (credit.innerHTML !== html) {
            credit.innerHTML = html;
        }
    }

    function updateReceptionTime() {

        document.querySelectorAll(
            ".tk-main-reception-location small"
        ).forEach(el => {

            if (el.textContent.includes("8:00 PM")) {

                el.textContent = el.textContent.replace(
                    "8:00 PM", "8:01 PM"
                );
            }
        });
    }

    function update() {

        removePunjabi();
        moveGallery();
        replaceBaraatCouple();
        musicControl();
        updateCredit();
        updateReceptionTime();
    }

    function start() {

        update();

        setInterval(update, 800);

        console.info(
            "TK: Final corrections active."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", start
        );
    } else {
        start();
    }

})();