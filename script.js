(() => {
  // 1. LOADING SCREEN
  const loadingScreen = document.getElementById("loading-screen");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPercent = document.getElementById("loader-percent");
  const envelopeCover = document.getElementById("envelope-cover");
  const invitationMain = document.getElementById("invitation-main");

  let progress = 0;
  const loaderTimer = setInterval(() => {
    progress = Math.min(100, progress + Math.floor(Math.random() * 14) + 6);
    loaderBar.style.width = `${progress}%`;
    loaderPercent.textContent = `${progress}%`;

    if (progress >= 100) {
      clearInterval(loaderTimer);
      setTimeout(() => {
        loadingScreen.classList.add("fade-out");
        envelopeCover.classList.remove("hidden");
        setTimeout(() => loadingScreen.remove(), 650);
      }, 280);
    }
  }, 90);

  // 2. ENVELOPE OPEN INTERACTION
  const openBtn = document.getElementById("open-envelope-btn");
  const envelopeEl = openBtn.querySelector(".envelope");

  openBtn.addEventListener("click", () => {
    envelopeEl.classList.add("open");
    launchConfetti(80);

    setTimeout(() => {
      envelopeCover.classList.add("opening");
      invitationMain.classList.remove("hidden");
      initScrollReveals();
      setTimeout(() => envelopeCover.classList.add("hidden"), 560);
    }, 850);
  });

  // 3. SOFT MUSIC-BOX LULLABY (Web Audio API - zero external audio needed)
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = musicToggle.querySelector(".music-label");
  let audioCtx = null;
  let musicInterval = null;
  let isPlaying = false;

  const melody = [
    523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
    587.33, 698.46, 880.00, 698.46, // D5 F5 A5 F5
    523.25, 659.25, 783.99, 1046.50, // C5 E5 G5 C6
    880.00, 783.99, 659.25, 523.25  // A5 G5 E5 C5
  ];
  let noteIndex = 0;

  function playNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  musicToggle.addEventListener("click", () => {
    if (!isPlaying) {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      isPlaying = true;
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause Music";
      playNote(melody[noteIndex % melody.length]);
      noteIndex++;
      musicInterval = setInterval(() => {
        playNote(melody[noteIndex % melody.length]);
        noteIndex++;
      }, 650);
    } else {
      isPlaying = false;
      clearInterval(musicInterval);
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Tap to Play";
    }
  });

  // 4. LIVE COUNTDOWN TIMER (Saturday, October 24, 2026 - 8:00 AM)
  const targetDate = new Date("2026-10-24T08:00:00+08:00").getTime();
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(d).padStart(2, "0");
    hoursEl.textContent = String(h).padStart(2, "0");
    minutesEl.textContent = String(m).padStart(2, "0");
    secondsEl.textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 5. MONTHLY MILESTONES + INTERACTIVE LIGHTBOX
  const milestones = [
    { month: "1 Month", emoji: "🍼", note: "Welcome to the world, little bear!" },
    { month: "2 Months", emoji: "☁️", note: "Tiny smiles and dreamy naps" },
    { month: "3 Months", emoji: "🧸", note: "Growing stronger every single day" },
    { month: "4 Months", emoji: "🎈", note: "Big laughs and curious eyes" },
    { month: "5 Months", emoji: "⭐", note: "Bright little star shining sweet" },
    { month: "6 Months", emoji: "🍰", note: "Halfway to ONE!" },
    { month: "7 Months", emoji: "🎵", note: "Giggles, babbles, and happy tunes" },
    { month: "8 Months", emoji: "💙", note: "Loving cuddles and blue skies" },
    { month: "9 Months", emoji: "🚀", note: "Little explorer on the move" },
    { month: "10 Months", emoji: "✨", note: "Spreading joy everywhere" },
    { month: "11 Months", emoji: "🎀", note: "Almost one whole year of love" },
    { month: "12 Months", emoji: "🎂", note: "Happy 1st Birthday, Reion Aeden!" }
  ];

  const milestonesGrid = document.getElementById("milestones-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let activeMilestone = 0;

  milestones.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "milestone-card";
    card.setAttribute("aria-label", `View ${item.month}`);
    card.innerHTML = `
      <div class="milestone-circle">${item.emoji}</div>
      <span class="milestone-month">${item.month}</span>
    `;
    card.addEventListener("click", () => openLightbox(index));
    milestonesGrid.appendChild(card);
  });

  function openLightbox(index) {
    activeMilestone = index;
    const item = milestones[index];
    lightboxMedia.textContent = item.emoji;
    lightboxCaption.textContent = `${item.month} — ${item.note}`;
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  lightboxPrev.addEventListener("click", () => {
    openLightbox((activeMilestone - 1 + milestones.length) % milestones.length);
  });
  lightboxNext.addEventListener("click", () => {
    openLightbox((activeMilestone + 1) % milestones.length);
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lightboxPrev.click();
    if (e.key === "ArrowRight") lightboxNext.click();
  });

  // 6. COPY-TO-CLIPBOARD FOR GIFT GUIDE
  const toastEl = document.getElementById("toast");
  let toastTimeout;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.label;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${label}! (${value})`);
      } catch {
        showToast(`Please copy manually: ${value}`);
      }
    });
  });

  // 7. INTERACTIVE RSVP FORM (Netlify Forms + localStorage)
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpSuccess = document.getElementById("rsvp-success");
  const rsvpSuccessText = document.getElementById("rsvp-success-text");
  const rsvpEditBtn = document.getElementById("rsvp-edit-btn");
  const guestCountGroup = document.getElementById("guest-count-group");

  const savedRsvp = localStorage.getItem("rsvp_response");
  if (savedRsvp) {
    try {
      const parsed = JSON.parse(savedRsvp);
      showRsvpSuccess(parsed.name, parsed.attendance);
    } catch {
      localStorage.removeItem("rsvp_response");
    }
  }

  rsvpForm.addEventListener("change", (e) => {
    if (e.target.name === "attendance") {
      guestCountGroup.classList.toggle("hidden", e.target.value === "Not Attending");
    }
  });

  function showRsvpSuccess(name, attendance) {
    rsvpForm.classList.add("hidden");
    rsvpSuccess.classList.remove("hidden");
    rsvpSuccessText.textContent =
      attendance === "Attending"
        ? `We can't wait to celebrate with you, ${name}! 💙`
        : `Thank you for letting us know, ${name}. You'll be missed! 🤍`;
  }

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(rsvpForm);
    const name = formData.get("name").toString().trim();
    const attendance = formData.get("attendance").toString();

    // Submit to Netlify Forms when hosted on Netlify (silently falls back on local)
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString()
      });
    } catch {
      // Local preview fallback
    }

    localStorage.setItem("rsvp_response", JSON.stringify({ name, attendance }));
    showRsvpSuccess(name, attendance);
    if (attendance === "Attending") {
      launchConfetti(110);
    }
    showToast("RSVP received! Thank you 💙");
  });

  rsvpEditBtn.addEventListener("click", () => {
    rsvpSuccess.classList.add("hidden");
    rsvpForm.classList.remove("hidden");
  });

  // 8. SCROLL REVEAL
  function initScrollReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // 9. CONFETTI BURST
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  let confettiPieces = [];
  let confettiAnimating = false;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti(count = 70) {
    const colors = ["#8AB8E2", "#CFE4F7", "#C69D57", "#F0DFA8", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        r: 4 + Math.random() * 5,
        vx: -2 + Math.random() * 4,
        vy: 2.5 + Math.random() * 3.5,
        rot: Math.random() * 360,
        vrot: -6 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    if (!confettiAnimating) {
      confettiAnimating = true;
      requestAnimationFrame(stepConfetti);
    }
  }

  function stepConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
      ctx.restore();
    });
    confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 30);
    if (confettiPieces.length > 0) {
      requestAnimationFrame(stepConfetti);
    } else {
      confettiAnimating = false;
    }
  }
})();
