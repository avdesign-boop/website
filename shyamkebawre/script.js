
const names = [
    "Rohan Agarwal",
    "Devang Khandelwal",
    "Varsha Garg",
    "Abhishek Nama",
    "Raj Parik",
    "Vivek Sharma"
];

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
            <div class="date-number">02</div>
            <div class="month">JANUARY 2027</div>
            <div>7:31 PM onwards</div>
            <div class="venue">SS Convention</div>
            <div>Ayojak - SKB</div>
        `
    },
    {
        type: "nishan",
        duration: 8500,
        text: `
            <strong>&#2405; &#2344;&#2367;&#2358;&#2366;&#2344; &#2351;&#2366;&#2340;&#2381;&#2352;&#2366; &#2405;</strong>
            <div>02 January 2027</div>
            <div>7:31 PM onwards</div>
            <div>SS Convention</div>
            <div>Ayojak - SKB</div>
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
        image: `assets/artist-${i}-cutout.png`,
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
            <div>02 January 2027</div>
            <div>SS Convention</div>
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
                src="assets/artist-${i}-cutout.png"
                alt="${name}"
                loading="lazy">
            <figcaption>${name}</figcaption>
        </figure>
    `).join("");

const preloaded = names.map((name,i) => {

    const image = new Image();

    image.src = `assets/artist-${i}-cutout.png`;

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
