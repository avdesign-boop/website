/* SHYAM EVENT CONFIG START */
const shyamEventCalendarHref = "https://calendar.google.com/calendar/render?action=TEMPLATE&amp;text=Shree+Shyam+Mahotsav&amp;dates=20270102T140100Z%2F20270102T150100Z&amp;ctz=Asia%2FKolkata&amp;location=SS+Convention&amp;details=Shree+Shyam+Mahotsav+%7C+Ayojak+-+SKB+%7C+7%3A31+PM+onwards";
const shyamEventMapHref = "https://www.google.com/maps/place/SS+Convention/@17.2793093,78.4068992,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcbbc4a7561edf5:0x3dc622a0549fed1f!8m2!3d17.2793093!4d78.4068992!16s%2Fg%2F1hhgkv1c3?entry=ttu&amp;g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";
/* SHYAM EVENT CONFIG END */


/* SHYAM ARTIST ORDER START */
const names = [
    "Raj Parik",
    "Vivek Sharma",
    "Varsha Garg",
    "Abhishek Nama",
    "Devang Khandelwal",
    "Rohan Agarwal"
];
const artistImageIndexes = [4,5,2,3,1,0];
/* SHYAM ARTIST ORDER END */

/* SHYAM ARTIST PHOTOS START */
const artistUpdatedPhotos = {
    "1": "assets/artist-updates/devang-khandelwal.png",
    "2": "assets/artist-updates/varsha-garg-cutout.png"
};
function artistPhoto(i) {
    const index = artistImageIndexes[i];
    return artistUpdatedPhotos[index] || `assets/artist-${index}-cutout.png`;
}
/* SHYAM ARTIST PHOTOS END */

const stage = document.getElementById("goldStage");
const details = document.getElementById("goldDetails");
const portrait = document.getElementById("artistPortrait");
const skip = document.getElementById("skip");
const replay = document.getElementById("replay");

let timer;

const scenes = [
    {
        type: "opening",
        duration: 8000,
        text: ""
    },
    {
        type: "date",
        duration: 6500,
        text: `
            <div class="day">SATURDAY</div>
            <div class="date-number"><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">02</a></div>
            <div class="month"><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">JANUARY 2027</a></div>
            <div><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">7:31 PM onwards</a></div>
            <div class="venue"><a class="event-action-link" href="${shyamEventMapHref}" target="_blank" rel="noopener noreferrer">SS Convention</a></div>
            <div class="aayojak-art" role="img" aria-label="Aayojak: Shyam Ke Bawre"></div>
        `
    },
    {
        type: "nishan",
        duration: 8500,
        text: `
            <strong>&#2405; &#2344;&#2367;&#2358;&#2366;&#2344; &#2351;&#2366;&#2340;&#2381;&#2352;&#2366; &#2405;</strong>
            <div><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">02 January 2027</a></div>
            <div><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">7:31 PM onwards</a></div>
            <div><a class="event-action-link" href="${shyamEventMapHref}" target="_blank" rel="noopener noreferrer">SS Convention</a></div>
            <div class="aayojak-art" role="img" aria-label="Aayojak: Shyam Ke Bawre"></div>
        `
    },
    {
        type: "baba",
        duration: 3500,
        text: "<strong>Jai Shree Shyam</strong>"
    },
    {
        type: "seva",
        duration: 4200,
        text: `
            <strong>SHESH Seva</strong>
            <div>Radharani Naresh Indore</div>
        `
    },
    ...names.map((name, i) => ({
        type: "participant",
        duration: 4200,
        image: artistPhoto(i),
        name,
        text: `<strong>${name}</strong>`
    })),
    {
        type: "closing",
        duration: 4500,
        text: `
            <div>Marwar Rasiya Chang Group/Team</div>
            <div>Lakhan Aaina Musical Group</div>
        `
    }
    
];

function showScene(index) {

    clearTimeout(timer);

    if (index >= scenes.length) {

        stage.dataset.scene = "closing";

        portrait.hidden = true;
        portrait.removeAttribute("src");

        details.innerHTML = `
            <strong>Jai Shree Shyam</strong>
            <div><a class="event-action-link" href="${shyamEventCalendarHref}" target="_blank" rel="noopener noreferrer">02 January 2027</a></div>
            <div><a class="event-action-link" href="${shyamEventMapHref}" target="_blank" rel="noopener noreferrer">SS Convention</a></div>
        `;

        skip.hidden = true;
        replay.hidden = false;

        return;
    }

    const scene = scenes[index];

    delete stage.dataset.scene;
    void stage.offsetWidth;

    stage.dataset.scene = scene.type;

    portrait.classList.remove("artist-enter");
    portrait.hidden = true;
    portrait.removeAttribute("src");

    if (scene.image) {

        portrait.src = scene.image;
        portrait.alt = scene.name;
        portrait.hidden = false;

        void portrait.offsetWidth;

        portrait.classList.add("artist-enter");
    }

    details.classList.remove("text-enter");
    details.innerHTML = scene.text;

    void details.offsetWidth;

    details.classList.add("text-enter");

    timer = setTimeout(
        () => showScene(index + 1),
        scene.duration
    );
}

skip.onclick = () => {

    showScene(scenes.length);

    document.getElementById("invitation")
        .scrollIntoView({
            behavior: "smooth"
        });
};

replay.onclick = () => {

    replay.hidden = true;
    skip.hidden = false;

    showScene(0);
};

const particles =
    document.getElementById("goldParticles");

for (let i = 0; i < 42; i++) {

    const particle = document.createElement("i");

    const size = 1 + Math.random() * 3;

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.setProperty(
        "--duration",
        5 + Math.random() * 7 + "s"
    );

    particle.style.setProperty(
        "--delay",
        -Math.random() * 12 + "s"
    );

    particles.appendChild(particle);
}

document.getElementById("artists").innerHTML =
    names.map((name,i) => `
        <figure>
            <img
                src="${artistPhoto(i)}"
                alt="${name}"
                loading="lazy">
            <figcaption>${name}</figcaption>
        </figure>
    `).join("");

const preloaded = names.map((name,i) => {

    const image = new Image();

    image.src = artistPhoto(i);

    return image;
});

showScene(0);

/* SHYAM MUSIC START */

(function () {

    function initMusic() {

        const audio = document.getElementById(
            'shyamBackgroundMusic'
        );

        const button = document.getElementById(
            'shyamMusicToggle'
        );

        if (!audio || !button) return;

        audio.volume = 0.65;
        audio.loop = true;

        let userPaused = false;
        let resumeAfterVideo = false;

        const playIcon =
            '<svg viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M8 5v14l11-7z"/></svg>';

        const pauseIcon =
            '<svg viewBox="0 0 24 24" fill="currentColor">' +
            '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';

        function updateButton() {

            const playing = !audio.paused;

            button.innerHTML =
                playing ? pauseIcon : playIcon;

            button.classList.toggle(
                'is-playing', playing
            );

            button.setAttribute(
                'aria-label',
                playing ? 'Pause music' : 'Play music'
            );

            button.title =
                playing ? 'Pause music' : 'Play music';
        }

        function playMusic() {
            if (userPaused) return;

            audio.play().catch(function () {
                updateButton();
            });
        }

        button.addEventListener('click', function (e) {

            e.stopPropagation();

            if (audio.paused) {
                userPaused = false;
                playMusic();
            } else {
                userPaused = true;
                resumeAfterVideo = false;
                audio.pause();
            }
        });

        audio.addEventListener('play', updateButton);
        audio.addEventListener('pause', updateButton);

        // Try autoplay

        playMusic();

        // Mobile browser autoplay fallback

        function firstInteraction(e) {

            if (button.contains(e.target)) return;

            if (e.target.closest &&
                e.target.closest('#mahotsavHighlights video')) {
                return;
            }

            if (userPaused || !audio.paused) return;

            audio.play().catch(function () {
                updateButton();
            });
        }

        document.addEventListener(
            'click', firstInteraction
        );

        document.addEventListener(
            'touchend', firstInteraction,
            { passive: true }
        );

        document.addEventListener(
            'keydown', firstInteraction
        );

        // Pause music while highlight reels play

        document.addEventListener('play', function (e) {

            const video = e.target;

            if (
                video.tagName !== 'VIDEO' ||
                !video.closest('#mahotsavHighlights')
            ) return;

            if (!audio.paused) {
                resumeAfterVideo = true;
                audio.pause();
            }

        }, true);

        function resumeMusic(e) {

            const video = e.target;

            if (
                video.tagName !== 'VIDEO' ||
                !video.closest('#mahotsavHighlights')
            ) return;

            const playingVideo = Array.from(
                document.querySelectorAll(
                    '#mahotsavHighlights video'
                )
            ).some(function (v) {
                return !v.paused && !v.ended;
            });

            if (
                resumeAfterVideo &&
                !userPaused &&
                !playingVideo
            ) {
                resumeAfterVideo = false;
                playMusic();
            }
        }

        document.addEventListener(
            'pause', resumeMusic, true
        );

        document.addEventListener(
            'ended', resumeMusic, true
        );

        updateButton();
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded', initMusic
        );
    } else {
        initMusic();
    }

})();

/* SHYAM MUSIC END */

/* SHYAM SPONSOR CAROUSEL START */
(function () {
    const section = document.getElementById("sponsorDirectory");
    if (!section) return;
    const track = section.querySelector(".sponsor-track");
    if (!track) return;
    const cards = Array.from(track.querySelectorAll(".sponsor-card"));
    const prev = section.querySelector("[data-sponsor-prev]");
    const next = section.querySelector("[data-sponsor-next]");
    const count = section.querySelector("[data-sponsor-count]");
    if (!cards.length || !prev || !next || !count) return;
    let active = 0;
    let pending = false;
    const left = card => card.getBoundingClientRect().left -
        track.getBoundingClientRect().left + track.scrollLeft - 1;
    function refresh() {
        pending = false;
        active = cards.reduce((best, card, i) =>
            Math.abs(left(card) - track.scrollLeft) <
            Math.abs(left(cards[best]) - track.scrollLeft) ? i : best, 0);
        count.textContent = (active + 1) + " / " + cards.length;
        prev.disabled = active === 0;
        next.disabled = active === cards.length - 1;
    }
    function go(index) {
        const target = Math.max(0, Math.min(index, cards.length - 1));
        track.scrollTo({ left: left(cards[target]),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
    prev.addEventListener("click", () => go(active - 1));
    next.addEventListener("click", () => go(active + 1));
    track.addEventListener("scroll", () => {
        if (!pending) {
            pending = true;
            requestAnimationFrame(refresh);
        }
    }, { passive: true });
    track.addEventListener("keydown", e => {
        if (e.target !== track) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(active + (e.key === "ArrowRight" ? 1 : -1));
        }
    });
    window.addEventListener("resize", refresh);
    refresh();
})();
/* SHYAM SPONSOR CAROUSEL END */

/* SHYAM ARTIST CAROUSEL START */
(function () {
    const section = document.getElementById("artistSection");
    if (!section) return;
    const track = section.querySelector("#artists");
    if (!track) return;
    const cards = Array.from(track.querySelectorAll("figure"));
    const prev = section.querySelector("[data-artist-prev]");
    const next = section.querySelector("[data-artist-next]");
    const count = section.querySelector("[data-artist-count]");
    if (!cards.length || !prev || !next || !count) return;
    let active = 0;
    let pending = false;
    const left = card => card.getBoundingClientRect().left -
        track.getBoundingClientRect().left + track.scrollLeft - 1;
    function refresh() {
        pending = false;
        active = cards.reduce((best, card, i) =>
            Math.abs(left(card) - track.scrollLeft) <
            Math.abs(left(cards[best]) - track.scrollLeft) ? i : best, 0);
        count.textContent = (active + 1) + " / " + cards.length;
        prev.disabled = active === 0;
        next.disabled = active === cards.length - 1;
    }
    function go(index) {
        const target = Math.max(0, Math.min(index, cards.length - 1));
        track.scrollTo({ left: left(cards[target]),
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    prev.addEventListener("click", () => go(active - 1));
    next.addEventListener("click", () => go(active + 1));
    track.addEventListener("scroll", () => {
        if (!pending) {
            pending = true;
            requestAnimationFrame(refresh);
        }
    }, { passive: true });
    track.addEventListener("keydown", e => {
        if (e.target !== track) return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            go(active + (e.key === "ArrowRight" ? 1 : -1));
        }
    });
    window.addEventListener("resize", refresh);
    refresh();
})();
/* SHYAM ARTIST CAROUSEL END */
