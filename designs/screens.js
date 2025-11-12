(() => {
  const navButtons = document.querySelectorAll("[data-screen-target]");
  const screens = document.querySelectorAll(".screen");

  const setActiveScreen = (target) => {
    screens.forEach((screen) => {
      screen.classList.toggle("active", screen.dataset.screen === target);
    });
    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.screenTarget === target);
    });
  };

  navButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveScreen(button.dataset.screenTarget));
  });

  const secondsControl = document.getElementById("seconds-control");
  const secondsReadout = document.getElementById("seconds-readout");

  const formatSeconds = (value) => `${String(value).padStart(2, "0")}s`;
  if (secondsControl && secondsReadout) {
    secondsReadout.textContent = formatSeconds(secondsControl.value);
    secondsControl.addEventListener("input", (event) => {
      secondsReadout.textContent = formatSeconds(event.target.value);
      const tempoFill = document.querySelector("[data-tempo-fill]");
      if (tempoFill) {
        const percent = (event.target.value / 10) * 100;
        tempoFill.style.width = `${Math.max(10, percent)}%`;
      }
    });
  }

  const countdownEl = document.querySelector("[data-countdown]");
  if (countdownEl) {
    let counter = 10;
    setInterval(() => {
      counter = counter <= 0 ? 10 : counter - 1;
      const minutes = String(Math.floor(counter / 60)).padStart(2, "0");
      const seconds = String(counter % 60).padStart(2, "0");
      countdownEl.textContent = `${minutes}:${seconds}`;
    }, 1000);
  }

  const playbackBadge = document.querySelector("[data-playback-state]");
  if (playbackBadge) {
    const states = ["Ready", "Listening", "Guess Locked"];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % states.length;
      playbackBadge.textContent = states[idx];
    }, 4000);
  }
})();
