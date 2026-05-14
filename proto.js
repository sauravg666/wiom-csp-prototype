// Click-anywhere-flash: when the user taps a non-interactive area of any
// phone frame, every hotspot in that frame pulses for ~1.2s so the user can
// see where the tappable areas are. Loaded once per screen page.

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".frame").forEach((frame) => {
        frame.addEventListener("click", (e) => {
            // Bail if the click landed on (or inside) a hotspot — the
            // anchor's own navigation already happened.
            if (e.target.closest(".hotspot")) return;
            frame.classList.remove("reveal");
            // Force a reflow so the animation restarts on repeated clicks.
            void frame.offsetWidth;
            frame.classList.add("reveal");
            // Drop the class once the animation has settled so subsequent
            // clicks re-trigger cleanly.
            window.setTimeout(() => frame.classList.remove("reveal"), 1300);
        });
    });
});
