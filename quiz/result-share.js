
(() => {

    const sharePanel = document.createElement("details");

    sharePanel.className = "parent-share";

    sharePanel.innerHTML = `
        <summary>📤 For parents: Share result</summary>
        <p>Share without revealing the child's personal details.</p>

        <textarea id="shareMessage" rows="5" readonly
            aria-label="Result message"></textarea>

        <div class="share-actions">
            <button class="primary" id="shareResult" hidden>
                📤 Share result
            </button>

            <button class="secondary" id="copyResult">
                📋 Copy result
            </button>
        </div>

        <p id="shareStatus" role="status"></p>
    `;

    document.querySelector(".result-actions").after(sharePanel);

    function getShareMessage() {

        const points = document
            .getElementById("finalScore").textContent;

        const lines = [
            "🎉 Quiz challenge completed!",
            "🏆 Thiruporur Tech Kids",
            `⭐ Score: ${points}/100`,
            "Powered by DeepiDeva"
        ];

        if (
            location.hostname === "deepideva.in" &&
            location.protocol === "https:"
        ) {
            lines.push("https://deepideva.in/quiz/");
        }

        return lines.join("\n");
    }

    const message = document.getElementById("shareMessage");
    const status = document.getElementById("shareStatus");
    const shareButton = document.getElementById("shareResult");

    sharePanel.addEventListener("toggle", () => {
        if (sharePanel.open) {
            message.value = getShareMessage();
            status.textContent = "";
        }
    });

    shareButton.hidden = typeof navigator.share !== "function";

    shareButton.addEventListener("click", async () => {

        try {
            await navigator.share({
                title: "Thiruporur Tech Kids",
                text: getShareMessage()
            });

            status.textContent = "Sharing action completed.";

        } catch (error) {
            if (error.name !== "AbortError") {
                status.textContent = "Please use Copy Result instead.";
            }
        }
    });

    document.getElementById("copyResult")
        .addEventListener("click", async () => {

            message.value = getShareMessage();

            try {
                await navigator.clipboard.writeText(message.value);
                status.textContent = "Result copied successfully!";

            } catch (error) {
                message.focus();
                message.select();
                status.textContent = "Please copy the selected text.";
            }
        });

    document.getElementById("restartButton")
        .addEventListener("click", () => {
            sharePanel.open = false;
        });

})();
