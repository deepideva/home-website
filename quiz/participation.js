
const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);

const API_URL = isLocal
    ? `http://${location.hostname}:8002/api`
    : null;

async function refreshStats() {

    const status = document.getElementById("statsStatus");

    if (!API_URL) {
        status.textContent = "Counters not connected";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/stats`, {
            cache: "no-store",
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        const data = await response.json();

        document.getElementById("totalAttempts")
            .textContent = data.total_attempts;

        document.getElementById("activeSessions")
            .textContent = data.active_sessions;

        document.getElementById("completedQuizzes")
            .textContent = data.completed_quizzes;

        status.textContent = "🟢 Live statistics";

    } catch (error) {
        status.textContent = "⚪ Counters unavailable";

        for (const id of [
            "totalAttempts",
            "activeSessions",
            "completedQuizzes"
        ]) {
            document.getElementById(id).textContent = "—";
        }
    }
}

refreshStats();

setInterval(() => {
    if (!document.hidden) {
        refreshStats();
    }
}, 30000);

// -----------------------------
// Quiz Lifecycle Integration
// -----------------------------

let activeAttempt = null;

async function sendQuizEvent(endpoint, data = {}) {

    if (!API_URL) return null;

    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "omit",
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
}


// Start a quiz session

function startQuizSession() {

    if (!API_URL || activeAttempt?.phase === "playing") {
        return;
    }

    const attempt = {
        phase: "playing",
        token: null
    };

    activeAttempt = attempt;

    attempt.ready = sendQuizEvent("start")
        .then(data => {
            attempt.token = data.session_token;
            refreshStats();
            return attempt.token;
        })
        .catch(() => {
            console.warn("Participation API unavailable");
            return null;
        });
}


// Complete a quiz session

async function completeQuizSession() {

    const attempt = activeAttempt;

    if (!attempt || attempt.phase !== "playing") return;

    attempt.phase = "completed";

    const token = await attempt.ready;

    if (!token) return;

    try {
        await sendQuizEvent("complete", {
            session_token: token
        });

        refreshStats();

    } catch (error) {
        console.warn("Completion could not be recorded");
    }
}


// Keep the active session alive

setInterval(async () => {

    const attempt = activeAttempt;

    if (
        !attempt ||
        attempt.phase !== "playing" ||
        !attempt.token ||
        document.hidden
    ) return;

    try {
        await sendQuizEvent("heartbeat", {
            session_token: attempt.token
        });
    } catch (error) {
        console.warn("Heartbeat unavailable");
    }

}, 30000);


// Connect to existing quiz buttons

document.getElementById("startForm")
    .addEventListener("submit", () => {

        if (!document.getElementById("quiz").hidden) {
            startQuizSession();
        }
    });

document.getElementById("nextButton")
    .addEventListener("click", () => {

        if (!document.getElementById("result").hidden) {
            completeQuizSession();
        }
    });


// Stop heartbeats when leaving a quiz

function leaveQuizSession() {

    if (activeAttempt?.phase === "playing") {
        activeAttempt.phase = "abandoned";
    }

    activeAttempt = null;
}

document.getElementById("restartButton")
    .addEventListener("click", leaveQuizSession);

document.getElementById("homeLink")
    .addEventListener("click", () => {

        if (!document.getElementById("welcome").hidden) {
            leaveQuizSession();
        }
    });

    // Hide participation dashboard when backend is not configured
if (!API_URL) {
    document.querySelector(".participation-dashboard").hidden = true;
}