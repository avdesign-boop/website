(function () {
    "use strict";

    if (window.TKCalendarReady) return;
    window.TKCalendarReady = true;

    const events = {
        biyahaat: {
            name: "Biyahaat",
            day: 10,
            start: "110100",
            end: "130000",
            time: "11:01 AM onwards",
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad"
        },
        mehandi: {
            name: "Mehandi",
            day: 12,
            start: "110100",
            end: "180000",
            time: "11:01 AM onwards",
            venue: "Satayanarayan Kuteer, Domalguda, Himayatnagar, Hyderabad"
        },
        carnival: {
            name: "Carnival / Bhaath",
            day: 13,
            start: "100100",
            end: "140000",
            time: "10:01 AM onwards",
            venue: "Surya Lawns"
        },
        sagai: {
            name: "Sagai",
            day: 13,
            start: "200100",
            end: "210000",
            time: "8:01 PM onwards",
            venue: "Classic Convention Three"
        },
        haldi: {
            name: "Haldi",
            day: 14,
            start: "100100",
            end: "110000",
            time: "10:01 AM onwards",
            venue: "Ginger Hyderabad, Airport Road"
        },
        baraat: {
            name: "Baraat",
            day: 14,
            start: "170000",
            end: "180000",
            time: "5:00 PM",
            venue: "Ginger Hyderabad, Airport Road"
        },
        reception: {
            name: "Wedding & Reception",
            day: 14,
            start: "200100",
            end: "210000",
            time: "8:01 PM onwards",
            venue: "Citadel Hotels & Conventions By Vinnca"
        }
    };

    let activeEvent = null;
    let activeId = null;
    let provider = null;
    let trigger = null;

    const title = e =>
        "Tanisha & Krish - " + e.name;

    const date = e =>
        "202612" + String(e.day).padStart(2, "0");

    const dateLabel = e =>
        new Date(2026, 11, e.day)
            .toLocaleDateString("en-GB", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric"
            });


    /* TK-MAPS-CALENDAR-START */

    function mapDetails(e) {

        const locations =
            window.TKWeddingLocations || {};

        const match = Object.values(locations)
            .find(item => item.venue === e.venue);

        return match && match.url
            ? "\nGoogle Maps: " + match.url
            : "";
    }

    /* TK-MAPS-CALENDAR-END */

    function googleURL(e) {
        return "https://calendar.google.com/calendar/render?" +
            new URLSearchParams({
                action: "TEMPLATE",
                text: title(e),
                dates:
                    date(e) + "T" + e.start + "/" +
                    date(e) + "T" + e.end,
                ctz: "Asia/Kolkata",
                location: e.venue,
                details:
                    "Wedding celebrations of Tanisha Garg and Krish Mittal. " +
                    "Invitation timing: " + e.time + mapDetails(e)
            }).toString();
    }

    function escapeICS(value) {
        return String(value)
            .replace(/\\/g, "\\\\")
            .replace(/\r?\n/g, "\\n")
            .replace(/,/g, "\\,")
            .replace(/;/g, "\\;");
    }

    function utcStamp(e, time) {
        const d = new Date(Date.UTC(
            2026, 11, e.day,
            Number(time.slice(0, 2)),
            Number(time.slice(2, 4)),
            Number(time.slice(4, 6))
        ) - 330 * 60000);

        return d.toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}Z$/, "Z");
    }

    function downloadICS(e, id) {
        const now = new Date().toISOString()
            .replace(/[-:]/g, "")
            .replace(/\.\d{3}Z$/, "Z");

        const content = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//AV Designs//Wedding Calendar//EN",
            "CALSCALE:GREGORIAN",
            "BEGIN:VEVENT",
            "UID:tanisha-krish-2026-" + id + "@wedding",
            "DTSTAMP:" + now,
            "DTSTART:" + utcStamp(e, e.start),
            "DTEND:" + utcStamp(e, e.end),
            "SUMMARY:" + escapeICS(title(e)),
            "LOCATION:" + escapeICS(e.venue),
            "DESCRIPTION:" + escapeICS(
                "Wedding invitation. Timing: " + e.time + mapDetails(e)
            ),
            "BEGIN:VALARM",
            "TRIGGER:-P1D",
            "ACTION:DISPLAY",
            "DESCRIPTION:Wedding event reminder",
            "END:VALARM",
            "END:VEVENT",
            "END:VCALENDAR"
        ].join("\r\n") + "\r\n";

        const blob = new Blob([content], {
            type: "text/calendar;charset=utf-8"
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "Tanisha-Krish-" + id + ".ics";

        document.body.appendChild(a);
        a.click();
        a.remove();

        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }

    const ui = document.createElement("div");

    ui.id = "tk-calendar-ui";

    ui.innerHTML = `
        <div class="tk-cal-overlay" hidden></div>

        <div class="tk-cal-menu"
             role="dialog"
             aria-label="Choose calendar"
             hidden>

            <button type="button" data-provider="google">
                Google Calendar
            </button>

            <button type="button" data-provider="ics">
                Apple or Outlook calendar
            </button>
        </div>

        <div class="tk-cal-sheet"
             role="dialog"
             aria-label="New calendar event"
             aria-modal="true"
             hidden>

            <div class="tk-cal-handle"></div>

            <div class="tk-cal-header">
                <button type="button" class="tk-cal-cancel">
                    Cancel
                </button>

                <strong>New event</strong>

                <button type="button" class="tk-cal-save">
                    Save
                </button>
            </div>

            <div class="tk-cal-row tk-cal-event-title">
                <span class="tk-cal-dot"></span>
                <strong id="tk-cal-title"></strong>
            </div>

            <div class="tk-cal-row">
                <span>&#128336;</span>
                <span id="tk-cal-date"></span>
            </div>

            <div class="tk-cal-row">
                <span>&#128205;</span>
                <span id="tk-cal-venue"></span>
            </div>

            <div class="tk-cal-row">
                <span>&#128276;</span>
                <span id="tk-cal-reminder"></span>
            </div>

            <p class="tk-cal-status" aria-live="polite">
            </p>
        </div>
    `;

    document.body.appendChild(ui);

    const overlay = ui.querySelector(".tk-cal-overlay");
    const menu = ui.querySelector(".tk-cal-menu");
    const sheet = ui.querySelector(".tk-cal-sheet");
    const save = ui.querySelector(".tk-cal-save");
    const status = ui.querySelector(".tk-cal-status");


    /* TK-GOOGLE-OAUTH-START */

    const GOOGLE_CLIENT_ID =
        "375131782065-bqfu5c6ap5i4595a4bufttj7julm11vo.apps.googleusercontent.com";

    const GOOGLE_SCOPE =
        "https://www.googleapis.com/auth/calendar.events.owned";

    let googleToken = null;
    let tokenExpires = 0;
    let saving = false;

    function authorizeGoogle() {

        if (
            googleToken &&
            Date.now() < tokenExpires - 60000
        ) {
            return Promise.resolve(googleToken);
        }

        return new Promise((resolve, reject) => {

            if (!window.google?.accounts?.oauth2) {
                reject(new Error(
                    "Google authorization is unavailable. Please refresh and try again."
                ));
                return;
            }

            const client =
                google.accounts.oauth2.initTokenClient({

                    client_id: GOOGLE_CLIENT_ID,
                    scope: GOOGLE_SCOPE,

                    callback: response => {

                        if (
                            response.error ||
                            !response.access_token
                        ) {
                            reject(new Error(
                                response.error_description ||
                                response.error ||
                                "Authorization cancelled."
                            ));
                            return;
                        }

                        if (
                            !google.accounts.oauth2
                                .hasGrantedAllScopes(
                                    response,
                                    GOOGLE_SCOPE
                                )
                        ) {
                            reject(new Error(
                                "Calendar permission was not granted."
                            ));
                            return;
                        }

                        googleToken = response.access_token;

                        tokenExpires =
                            Date.now() +
                            Number(
                                response.expires_in || 3600
                            ) * 1000;

                        resolve(googleToken);
                    },

                    error_callback: error => {
                        reject(new Error(
                            error.type === "popup_closed"
                                ? "Google authorization was cancelled."
                                : "Google sign-in could not open. Check popup settings."
                        ));
                    }
                });

            client.requestAccessToken({
                prompt: googleToken ? "" : "consent"
            });
        });
    }

    function calendarDateTime(e, time) {

        const day = String(e.day).padStart(2, "0");

        return "2026-12-" + day + "T" +
            time.slice(0,2) + ":" +
            time.slice(2,4) + ":" +
            time.slice(4,6) + "+05:30";
    }

    function googleEventId(id) {

        // Google event IDs allow base32hex characters.
        const input = "tanisha-krish-2026-" + id;

        return Array.from(input)
            .map(char =>
                char.charCodeAt(0)
                    .toString(16)
                    .padStart(2,"0")
            ).join("");
    }

    async function saveGoogleEvent(e, id) {

        const token = await authorizeGoogle();

        const endpoint =
            "https://www.googleapis.com/calendar/v3/calendars/primary/events";

        const eventId = googleEventId(id);

        const headers = {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        };

        const eventData = {
            id: eventId,

            summary: title(e),

            location: e.venue,

            description:
                "Wedding celebrations of Tanisha Garg and Krish Mittal.\n" +
                "Invitation timing: " + e.time + mapDetails(e) + "\n" +
                "Venue: " + e.venue,

            start: {
                dateTime: calendarDateTime(e,e.start),
                timeZone: "Asia/Kolkata"
            },

            end: {
                dateTime: calendarDateTime(e,e.end),
                timeZone: "Asia/Kolkata"
            },

            reminders: {
                useDefault: false,
                overrides: [
                    {
                        method: "popup",
                        minutes: 1440
                    }
                ]
            }
        };

        const response = await fetch(endpoint, {
            method: "POST",
            headers,
            body: JSON.stringify(eventData)
        });

        if (response.status === 401) {
            googleToken = null;
            tokenExpires = 0;

            throw new Error(
                "Google session expired. Please press Save again."
            );
        }

        if (response.status === 409) {

            const existing = await fetch(
                endpoint + "/" + eventId,
                { headers }
            );

            if (existing.ok) {
                const data = await existing.json();

                if (data.status !== "cancelled") {
                    return {
                        alreadySaved: true,
                        data
                    };
                }
            }

            throw new Error(
                "Calendar event conflict. Please check your Google Calendar."
            );
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error?.message ||
                "Unable to save the calendar event."
            );
        }

        return {
            alreadySaved: false,
            data
        };
    }

    /* TK-GOOGLE-OAUTH-END */

    function closeCalendar() {
        if (saving) return;
        overlay.hidden = true;
        menu.hidden = true;
        sheet.hidden = true;

        if (trigger && trigger.isConnected) {
            trigger.focus({preventScroll: true});
        }
    }

    function openMenu(anchor, id) {
        if (saving) return;
        if (!events[id]) return;

        activeEvent = events[id];
        activeId = id;
        trigger = anchor;

        sheet.hidden = true;
        overlay.hidden = false;
        menu.hidden = false;

        const rect = anchor.getBoundingClientRect();
        const width = menu.offsetWidth;

        const left = Math.max(
            12,
            Math.min(
                rect.left + rect.width / 2 - width / 2,
                window.innerWidth - width - 12
            )
        );

        let top = rect.top - menu.offsetHeight - 10;

        if (top < 12) {
            top = Math.min(
                rect.bottom + 10,
                window.innerHeight - menu.offsetHeight - 12
            );
        }

        menu.style.left = left + "px";
        menu.style.top = Math.max(12, top) + "px";

        menu.querySelector("button").focus({
            preventScroll: true
        });
    }

    function openSheet(type) {
        provider = type;

        menu.hidden = true;

        ui.querySelector("#tk-cal-title").textContent =
            title(activeEvent);

        ui.querySelector("#tk-cal-date").textContent =
            dateLabel(activeEvent) + " | " + activeEvent.time;

        ui.querySelector("#tk-cal-venue").textContent =
            activeEvent.venue;

        ui.querySelector("#tk-cal-reminder").textContent =
            "1 day before";

        status.textContent =
            "Review your event and press Save.";

        save.textContent = "Save";
        save.disabled = false;
        save.classList.remove("tk-cal-saved");
        status.classList.remove("tk-cal-success","tk-cal-error");
        sheet.hidden = false;
        save.focus({preventScroll: true});
    }

    menu.querySelectorAll("[data-provider]")
        .forEach(button => {
            button.addEventListener("click", () => {
                openSheet(button.dataset.provider);
            });
        });


    save.addEventListener("click", async () => {

        if (!activeEvent || saving) return;

        status.classList.remove(
            "tk-cal-success",
            "tk-cal-error"
        );

        if (provider !== "google") {

            downloadICS(activeEvent, activeId);

            status.textContent =
                "Calendar file ready. Open it and confirm Add or Save.";

            return;
        }

        const event = activeEvent;
        const id = activeId;

        saving = true;
        save.disabled = true;
        save.textContent = "Saving...";

        status.textContent =
            "Connecting securely to Google Calendar...";

        try {

            const result =
                await saveGoogleEvent(event,id);

            save.textContent = "Saved \u2713";
            save.classList.add("tk-cal-saved");

            status.classList.add("tk-cal-success");

            status.textContent = result.alreadySaved
                ? "This event is already in your Google Calendar."
                : "Successfully added to Google Calendar with a 1-day reminder.";

        } catch (error) {

            save.disabled = false;
            save.textContent = "Save";

            status.classList.add("tk-cal-error");

            status.textContent =
                error.message || "Unable to save. Please try again.";

            const fallback =
                document.createElement("a");

            fallback.href = googleURL(event);
            fallback.target = "_blank";
            fallback.rel = "noopener noreferrer";

            fallback.textContent =
                "Open Google Calendar manually";

            fallback.className = "tk-cal-fallback";

            status.appendChild(
                document.createElement("br")
            );

            status.appendChild(fallback);

        } finally {
            saving = false;
        }
    });

    overlay.addEventListener("click", closeCalendar);

    ui.querySelector(".tk-cal-cancel")
        .addEventListener("click", closeCalendar);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCalendar();
        }
    });

    // Reuse existing dates. Do not create duplicate dates.

    document.addEventListener("click", event => {
        const anchor = event.target.closest(".tk-scene-date");

        if (!anchor) return;

        const scene = anchor.closest("[data-tk-event]");

        if (!scene || !events[scene.dataset.tkEvent]) {
            return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();

        openMenu(anchor, scene.dataset.tkEvent);
    }, true);

    function enhanceDates() {
        document.querySelectorAll(
            "[data-tk-event] .tk-scene-date"
        ).forEach(anchor => {

            const scene = anchor.closest("[data-tk-event]");
            const id = scene.dataset.tkEvent;

            if (!events[id]) return;
            if (anchor.dataset.tkCalendar === "ready") return;

            anchor.dataset.tkCalendar = "ready";

            anchor.setAttribute(
                "aria-label",
                "Add " + events[id].name + " to calendar"
            );

            anchor.setAttribute("aria-haspopup", "dialog");

            anchor.title = "Add to your calendar";

            if (!anchor.parentElement.querySelector(
                ".tk-cal-hint"
            )) {
                const hint = document.createElement("small");

                hint.className = "tk-cal-hint";
                hint.textContent =
                    "Tap the date to add it to your calendar";

                anchor.insertAdjacentElement("afterend", hint);
            }
        });
    }

    let scheduled = false;

    const observer = new MutationObserver(() => {
        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(() => {
            scheduled = false;
            enhanceDates();
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    enhanceDates();

    console.log("TK: Calendar integration ready.");

})();