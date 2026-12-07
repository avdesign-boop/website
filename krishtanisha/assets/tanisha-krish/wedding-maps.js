(function () {
    "use strict";

    if (window.TKMapsReady) return;
    window.TKMapsReady = true;

    const ginger =
        "https://maps.app.goo.gl/1X2HyCC8CAq8Utg59?g_st=ac";

    const locations = {
        biyahaat: {
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad",
            url: "https://www.google.com/maps/place/Satayanarayan+Kuteer/@17.4080164,78.4867715,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb990015e38ce7:0xa13147aae1c7f4ce!8m2!3d17.4080164!4d78.4867715!16s%2Fg%2F11w1n2wgtd?entry=ttu"
        },

        mehandi: {
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad",
            url: "https://www.google.com/maps/place/Satayanarayan+Kuteer/@17.4080164,78.4867715,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcb990015e38ce7:0xa13147aae1c7f4ce!8m2!3d17.4080164!4d78.4867715!16s%2Fg%2F11w1n2wgtd?entry=ttu"
        },

        carnival: {
            venue: "Surya Lawns",
            url: ""
        },

        sagai: {
            venue: "Classic Convention Three",
            url: "https://maps.app.goo.gl/ByNVJX7acXrECew7A?g_st=ac"
        },

        haldi: {
            venue: "Ginger Hyderabad, Airport Road",
            url: ginger
        },

        baraat: {
            venue: "Ginger Hyderabad, Airport Road",
            url: ginger
        },

        reception: {
            venue: "Citadel Hotels & Conventions By Vinnca",
            url: "https://maps.app.goo.gl/ZCiQptc4vgx6AemY8?g_st=ac"
        }
    };

    window.TKWeddingLocations = locations;

    function addMapButtons() {

        document.querySelectorAll(
            "[data-tk-event]"
        ).forEach(scene => {

            const id = scene.dataset.tkEvent;
            const location = locations[id];

            if (!location) return;

            const details = scene.querySelector(
                ".tk-scene-details"
            );

            if (!details) return;

            const venue = details.querySelector(
                ".tk-scene-venue"
            );

            if (!venue) return;

            if (venue.textContent !== location.venue) {
                venue.textContent = location.venue;
            }

            if (!location.url) return;

            let link = details.querySelector(
                ".tk-map-link"
            );

            if (link) {
                if (link.href !== location.url) {
                    link.href = location.url;
                }
                return;
            }

            link = document.createElement("a");

            link.className = "tk-map-link";
            link.href = location.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            link.setAttribute(
                "aria-label",
                "Get directions to " + location.venue
            );

            link.innerHTML = `
                <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true">

                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
                    <circle cx="12" cy="10" r="2.5"/>

                </svg>

                <span>Get Directions</span>

                <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    aria-hidden="true">

                    <path d="M7 17 17 7M7 7h10v10"/>

                </svg>
            `;

            link.addEventListener("click", event => {
                event.stopPropagation();
            });

            venue.insertAdjacentElement(
                "afterend",
                link
            );
        });
    }

    let scheduled = false;

    function schedule() {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            addMapButtons();
        });
    }

    function start() {

        const observer = new MutationObserver(schedule);

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        addMapButtons();

        console.info(
            "TK: Wedding Google Maps integration ready."
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            start
        );
    } else {
        start();
    }

})();