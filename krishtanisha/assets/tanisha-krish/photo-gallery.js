(function () {

    function addPhotoGallery() {

        if (document.getElementById("tk-photo-gallery")) return;

        const headings = Array.from(
            document.querySelectorAll(
                "h1,h2,h3,h4,p,span,div"
            )
        );

        const heading = headings.find(el =>
            el.children.length === 0 &&
            /^pre[\s-]*wedding(?:\s+(?:shoot|gallery|moments|memories|photos))?$/i
                .test(el.textContent.trim()) &&
            el.getClientRects().length > 0
        );

        if (!heading) return;

        const section = heading.closest("section") ||
                        heading.closest(".tk-scene");

        if (!section) return;

        const gallery = document.createElement("section");

        gallery.id = "tk-photo-gallery";

        gallery.innerHTML = `
            <style>
                #tk-photo-gallery {
                    position: relative;
                    width: 100%;
                    box-sizing: border-box;
                    padding: 42px 22px;
                    background: linear-gradient(
                        180deg,
                        #f8efdc,
                        #fffaf0,
                        #f5e9d0
                    );
                    color: #634b26;
                    text-align: center;
                    font-family: Georgia, serif;
                    overflow: hidden;
                }

                #tk-photo-gallery .tk-gallery-card {
                    border: 1px solid #c6a36a;
                    border-radius: 90px 90px 18px 18px;
                    padding: 35px 18px 28px;
                    background: rgba(255,255,255,.35);
                }

                #tk-photo-gallery .tk-gallery-label {
                    font-size: 10px;
                    letter-spacing: 3px;
                    color: #a17a37;
                    margin-bottom: 14px;
                }

                #tk-photo-gallery h2 {
                    font-family: "Great Vibes", cursive;
                    font-size: clamp(32px, 9vw, 46px);
                    font-weight: 400;
                    color: #8b2340;
                    line-height: 1.15;
                    margin: 0 0 18px;
                }

                #tk-photo-gallery p {
                    font-size: 13px;
                    line-height: 1.8;
                    margin: 12px 0;
                }

                #tk-photo-gallery .tk-qr {
                    width: 78%;
                    max-width: 240px;
                    height: auto;
                    display: block;
                    margin: 24px auto;
                    padding: 12px;
                    box-sizing: border-box;
                    background: #fff;
                    border: 1px solid #c6a36a;
                    border-radius: 10px;
                }

                #tk-photo-gallery h3 {
                    font-size: 15px;
                    font-weight: normal;
                    color: #8b2340;
                    margin: 22px 0 12px;
                }

                #tk-photo-gallery ol {
                    padding-left: 20px;
                    text-align: left;
                    font-size: 12px;
                    line-height: 1.8;
                }

                #tk-photo-gallery li {
                    margin-bottom: 12px;
                    padding-left: 3px;
                }

                #tk-photo-gallery .tk-gallery-footer {
                    border-top: 1px solid #d5bd91;
                    padding-top: 18px;
                    margin-top: 22px;
                    color: #8b2340;
                    font-style: italic;
                    font-size: 14px;
                }
            </style>

            <div class="tk-gallery-card">

                <div class="tk-gallery-label">
                    CAPTURED WITH LOVE
                </div>

                <h2>Relive Your Favourite Moments</h2>

                <p>
                    Find all your pictures from Krish
                    &amp; Tanisha's wedding celebrations
                    through our photo gallery.
                </p>

                <img
                    class="tk-qr"
                    src="./assets/tanisha-krish/wedding-gallery-qr.png"
                    alt="Scan to open wedding photo gallery"
                    loading="lazy"
                >
<div class="tk-gallery-link" style="
    text-align:center;
    margin:15px auto 24px;
">
    <a href="https://photos.rakkeshsoni.com/tanishas-teej-ka-tyohaar/face-search/media/my-photos"
       target="_blank"
       rel="noopener noreferrer"
       style="
           display:inline-block;
           background:#8b2340;
           color:#fff8e8;
           border:1px solid #c6a36a;
           border-radius:30px;
           padding:12px 26px;
           font-family:inherit;
           font-size:14px;
           text-decoration:none;
           letter-spacing:0.5px;
           box-shadow:0 3px 10px rgba(139,35,64,.15);
       ">
        View Your Photos &#8599;
    </a>

    <p style="
        font-size:11px;
        color:#9c793c;
        margin:8px 0 0;
    ">
        Tap here to open the Photo Gallery
    </p>
</div>

                <h3>Here's how to find your photos:</h3>

                <ol>
                    <li>
                        Scan the QR code to open the
                        Photo Gallery.
                    </li>

                    <li>
                        Take a quick selfie when prompted.
                    </li>

                    <li>
                        Our facial recognition system
                        will identify and display all
                        your pictures from the celebrations.
                    </li>
                </ol>

                <div class="tk-gallery-footer">
                    One link, every celebration,
                    all your memories!
                </div>

            </div>
        `;

        section.insertAdjacentElement("afterend", gallery);

        console.log("TK: Photo gallery added after Pre Wedding.");

    }

    function start() {

        addPhotoGallery();

        const observer = new MutationObserver(addPhotoGallery);

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }

})();
