(() => {
    "use strict";

    console.log("[two.js][init] Финальный экран Explorer Jobs загружен");

    const timerElement = document.getElementById("vacancyTimer");
    const STORAGE_KEY = "explorerJobsVacancyTimer";
    const DURATION = 30 * 60 * 1000;

    if (!timerElement) {
        console.error("[two.js][timer] Элемент таймера не найден");
        return;
    }

    let startedAt = Number(localStorage.getItem(STORAGE_KEY));

    if (!startedAt || !Number.isFinite(startedAt)) {
        startedAt = Date.now();
        localStorage.setItem(STORAGE_KEY, String(startedAt));
    }

    function updateTimer() {
        const elapsed = Date.now() - startedAt;
        const remaining = Math.max(0, DURATION - elapsed);

        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        timerElement.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

        if (remaining <= 0) {
            clearInterval(timerInterval);
            console.log("[two.js][timer] Время подбора истекло");
        }
    }

    updateTimer();

    const timerInterval = setInterval(updateTimer, 1000);

    console.log("[two.js][timer] Таймер на 30 минут запущен");

})();
