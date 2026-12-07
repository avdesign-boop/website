(function () {
    "use strict";

    if (window.TKClientFinal) return;
    window.TKClientFinal = true;

    let music = null;

    // Detect existing background music.
    const originalPlay = HTMLMediaElement.prototype.play;

    HTMLMediaElement.prototype.play = function (...args) {

        if (this instanceof HTMLAudioElement) {
            music = this;
        }

        return originalPlay.apply(this, args);
    };

    document.addEventListener("play", function(e) {
        if (e.target instanceof HTMLAudioElement) {
            music = e.target;
        }
    }, true);

    // Remove Punjabi prayer text.
    function removePunjabi() {

        document.querySelectorAll("img").forEach(img => {

            const source = [
                img.src,
                img.getAttribute("src"),
                img.alt
            ].join(" ");

            if (/page2-text1|punjabi|prayer/i.test(source)) {
                img.style.setProperty(
                    "display", "none", "important"
                );
            }
        });

        document.querySelectorAll(
            "#root p, #root span, #root div, #root h1, #root h2"
        ).forEach(el => {

            if (
                !el.children.length &&
                /[\u0A00-\u0A7F]/.test(el.textContent)
            ) {
                el.style.setProperty(
                    "display", "none", "important"
                );
            }
        });
    }

    // Update Agarwal family firm details.
    function updateFamily() { return;

        const elements = [
            ...document.querySelectorAll("#root *")
        ];

        const familyHeading = elements.find(el =>
            !el.children.length &&
            /^Agarwal Family$/i.test(el.textContent.trim())
        );

        if (!familyHeading) return;

        let card = familyHeading.parentElement;

        while (
            card &&
            card.id !== "root" &&
            !/Malawat/i.test(card.textContent)
        ) {
            card = card.parentElement;
        }

        if (!card || card.id === "root") return;

        const firm = [...card.querySelectorAll("*")].find(el =>
            !el.children.length &&
            /Jawaharlal\s+Ramratan/i.test(el.textContent)
        );

        if (firm) {
            const name = "Jawaharlal Ramratanlal Agarwal";

            if (firm.textContent.trim() !== name) {
                firm.textContent = name;
            }
        }

        const malawat = [...card.querySelectorAll("*")].find(el =>
            !el.children.length &&
            /^Malawat\s+Pariv[ae]r$/i.test(el.textContent.trim())
        );

        if (malawat) {

            if (malawat.textContent !== "Malawat Parivar") {
                malawat.textContent = "Malawat Parivar";
            }

            if (!card.querySelector(".tk-pooja-firm")) {

                const line = document.createElement("div");

                line.className = "tk-pooja-firm";
                line.textContent = "Firm: Pooja Saares Coture";

                malawat.insertAdjacentElement(
                    "afterend", line
                );

                console.info("TK: Firm details added.");
            }
        }
    }

    // Existing music play/pause control.
    function updateMusicButton() {

        let button = document.getElementById(
            "tk-client-music"
        );

        if (!button) {

            button = document.createElement("button");

            button.id = "tk-client-music";
            button.type = "button";

            document.body.appendChild(button);

            button.addEventListener("click", async () => {

                const audio = music ||
                    document.querySelector("audio");

                if (!audio) {
                    console.warn("TK: Audio not detected.");
                    return;
                }

                try {

                    if (audio.paused) {
                        await audio.play();
                    } else {
                        audio.pause();
                    }

                    updateMusicButton();

                } catch (err) {
                    console.warn("TK: Music error", err);
                }
            });
        }

        const audio = music ||
            document.querySelector("audio");

        const playing = audio && !audio.paused;

        button.innerHTML = playing
            ? "&#10074;&#10074;"
            : "&#9835;";

        button.title = playing
            ? "Pause music"
            : "Play music";

        button.setAttribute(
            "aria-label", button.title
        );

        button.setAttribute(
            "aria-pressed", String(!!playing)
        );
    }

    function apply() {
        removePunjabi();
        updateFamily();
        updateMusicButton();
    }

    function start() {

        apply();

        setInterval(apply, 700);

        console.info("TK: Client final updates active.");
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded", start
        );
    } else {
        start();
    }

})();