setTimeout(function () {
    if (window.location.pathname.includes("index.html") || window.location.pathname.endsWith("/")) {
        window.location.href = "lock.html";
    }
}, 3000);

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });

    const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    const timeElement = document.getElementById("time");
    const dateElement = document.getElementById("date");

    if (timeElement) timeElement.textContent = time;
    if (dateElement) dateElement.textContent = date;
}

updateClock();
setInterval(updateClock, 1000);