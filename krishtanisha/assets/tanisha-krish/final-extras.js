(function () {
    "use strict";

    if (window.TKFinalExtrasReady) return;
    window.TKFinalExtrasReady = true;

    const photos = [
        "AMR08508.jpg",
        "AMR08598.jpg",
        "AMR08806.jpg",
        "AMR08987.jpg",
        "AMR09314.jpg"
    ];

    const base = new URL(
        "./assets/tanisha-krish/",
        document.baseURI
    ).href;

    function addGallery() {
        if (document.getElementById("tk-prewedding")) return;

        const section = document.createElement("section");
        section.id = "tk-prewedding";

        section.innerHTML = `
            <div class="tk-gallery-label">BEFORE THE BIG DAY</div>
            <h2>PRE-WEDDING SHOOT</h2>
            <div class="tk-gallery-subtitle">
                Swipe through their favourite frames
            </div>
            <div class="tk-gallery-track">
                ${photos.map((photo,i) => `
                    <div class="tk-gallery-slide">
                        <img src="${base + photo}"
                             alt="Pre-wedding photo ${i+1}"
                             loading="lazy">
                    </div>
                `).join("")}
            </div>
            <div class="tk-gallery-controls">
                <button class="tk-gallery-arrow"
                        aria-label="Previous photo">&#8249;</button>
                <div class="tk-gallery-dots">
                    ${photos.map((_,i) => `
                        <button class="tk-gallery-dot ${i===0?"active":""}"
                                aria-label="Photo ${i+1}">
                        </button>
                    `).join("")}
                </div>
                <button class="tk-gallery-arrow"
                        aria-label="Next photo">&#8250;</button>
            </div>
        `;

        const credit = document.createElement("footer");
        credit.id = "tk-final-credit";
        credit.innerHTML =
            'Developed by <a href="tel:+918179322219">' +
            'AV Designs - 8179322219</a>';

        const app = document.getElementById("root");
        if (!app) return;

        const host = app.firstElementChild || app;
        host.append(section,credit);

        const track = section.querySelector(".tk-gallery-track");
        const slides = [...track.children];
        const dots = [...section.querySelectorAll(".tk-gallery-dot")];
        const arrows = section.querySelectorAll(".tk-gallery-arrow");

        let current = 0;

        function go(i) {
            current = (i + slides.length) % slides.length;
            const slide = slides[current];

            track.scrollTo({
                left: slide.offsetLeft - track.offsetLeft
                    - (track.clientWidth-slide.clientWidth)/2,
                behavior: "smooth"
            });

            dots.forEach((dot,j) =>
                dot.classList.toggle("active",j===current)
            );
        }

        arrows[0].onclick = () => go(current-1);
        arrows[1].onclick = () => go(current+1);
        dots.forEach((dot,i) => dot.onclick = () => go(i));

        track.addEventListener("scroll",() => {
            const center = track.getBoundingClientRect().left
                + track.clientWidth/2;

            current = slides.reduce((best,slide,i) => {
                const distance = el => {
                    const r = el.getBoundingClientRect();
                    return Math.abs(r.left+r.width/2-center);
                };
                return distance(slide)<distance(slides[best])
                    ? i : best;
            },0);

            dots.forEach((dot,i) =>
                dot.classList.toggle("active",i===current)
            );
        },{passive:true});
    }

    function addMusicControl() {
        const audio = document.querySelector("audio");
        if (!audio) return;

        if (document.getElementById("tk-music-toggle")) return;

        const button = document.createElement("button");
        button.id = "tk-music-toggle";
        button.type = "button";

        function sync() {
            button.textContent = audio.paused ? "\u266B" : "\u275A\u275A";
            button.setAttribute(
                "aria-label",
                audio.paused ? "Play music" : "Pause music"
            );
        }

        button.onclick = async () => {
            try {
                if (audio.paused) await audio.play();
                else audio.pause();
            } catch (error) {
                console.warn("Music playback:",error);
            }
            sync();
        };

        audio.addEventListener("play",sync);
        audio.addEventListener("pause",sync);
        document.body.appendChild(button);
        sync();
    }

    function update() {
        addMusicControl();

        const text = document.body.innerText || "";
        if (text.includes("WHERE WE CELEBRATE") ||
            text.includes("Wedding Celebrations")) {
            addGallery();
        }
    }

    setInterval(update,1000);
    update();

    console.log("TK: Final gallery and music controls ready.");
})();