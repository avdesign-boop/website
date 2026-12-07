(function () {
    function updateFirm() {
        if (document.getElementById("tk-firm-section")) return;

        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT
        );

        let node;

        while (node = walker.nextNode()) {
            const parent = node.parentElement;

            if (!parent || parent.closest("script,style,noscript")) {
                continue;
            }

            if (!/Malawat\s+Pariv[ae]r/i.test(node.nodeValue)) {
                continue;
            }

            if (!parent.getClientRects().length) continue;

            document.querySelectorAll(
                "#tk-final-firm, .tk-pooja-firm"
            ).forEach(el => el.remove());

            const firm = document.createElement("div");
            firm.id = "tk-firm-section";

            firm.style.cssText = `
                display:block;
                width:100%;
                text-align:center;
                font-family:inherit;
                font-size:inherit;
                color:inherit;
                line-height:1.7;
                box-sizing:border-box;
            `;

            firm.innerHTML = `
                <div style="
                    margin:10px auto 8px;
                    width:75%;
                    border-top:1px solid rgba(100,85,45,.25);
                "></div>

                <div style="
                    font-size:.85em;
                    letter-spacing:1.5px;
                    color:#9c793c;
                    margin-bottom:6px;
                ">FIRM</div>

                <div>Jawaharlal Ramratanlal Agarwal</div>
                <div>Malawat Parivar</div>

                <div style="margin-top:5px;">
                    Pooja Sarees Couture, Banjara Hills
                </div>

                <div style="margin-top:5px;">
                    Madhuram Ventures, Banjara Hills
                </div>

                <div style="
                    margin:10px auto 0;
                    width:75%;
                    border-top:1px solid rgba(100,85,45,.25);
                "></div>
            `;

            const oldBlock = parent.closest("p") || parent;

            if (
                /Jawaharlal/i.test(oldBlock.textContent) &&
                !/Kashish|Grandparents|Best Wishes/i.test(
                    oldBlock.textContent
                )
            ) {
                oldBlock.replaceWith(firm);
            } else {
                const previous = oldBlock.previousElementSibling;

                if (
                    previous &&
                    /Jawaharlal/i.test(previous.textContent) &&
                    previous.textContent.trim().length < 100
                ) {
                    previous.remove();
                }

                oldBlock.replaceWith(firm);
            }

            console.log("TK: All three firms updated.");
            return;
        }
    }

    function start() {
        updateFirm();

        const observer = new MutationObserver(updateFirm);

        observer.observe(document.body, {
            childList:true,
            subtree:true,
            characterData:true
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
