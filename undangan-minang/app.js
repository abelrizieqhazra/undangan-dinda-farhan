(() => {
  "use strict";

  const DATA = window.INVITATION_DATA;
  const WISHES_KEY = "minang_invitation_wishes_v1";
  const LIKED_KEY = "minang_invitation_liked_v1";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  /* ================================================================
     TOAST NOTIFIKASI
     ================================================================ */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ================================================================
     SALIN TEKS KE CLIPBOARD
     ================================================================ */
  async function copyText(text, successMsg = "Berhasil disalin") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  }

  /* ================================================================
     PERSONALISASI NAMA TAMU (?to= atau ?kepada=)
     ================================================================ */
  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("to") || params.get("kepada") || "";
    const cleaned = raw.trim().replace(/\s+/g, " ").slice(0, 80);
    return cleaned || "Tamu Kehormatan";
  }

  /* ================================================================
     HYDRATE DATA KE DOM
     ================================================================ */
  function setFields(map) {
    Object.entries(map).forEach(([key, value]) => {
      $$(`[data-field="${key}"]`).forEach((el) => {
        el.textContent = value;
      });
    });
  }

  function hydrateContent() {
    const guest = getGuestName();
    document.title = DATA.meta.brandTitle;

    setFields({
      hashtag: DATA.meta.hashtag,
      "display-date": DATA.meta.displayDate,
      city: DATA.meta.city,
      "bride-nickname": DATA.couple.bride.nickname,
      "groom-nickname": DATA.couple.groom.nickname,
      "bride-role": DATA.couple.bride.roleTitle,
      "bride-full": DATA.couple.bride.fullName,
      "bride-clan": DATA.couple.bride.clan,
      "bride-order": DATA.couple.bride.childOrder,
      "bride-father": DATA.couple.bride.father,
      "bride-mother": DATA.couple.bride.mother,
      "bride-ig": DATA.couple.bride.instagramHandle,
      "groom-role": DATA.couple.groom.roleTitle,
      "groom-full": DATA.couple.groom.fullName,
      "groom-clan": DATA.couple.groom.clan,
      "groom-order": DATA.couple.groom.childOrder,
      "groom-father": DATA.couple.groom.father,
      "groom-mother": DATA.couple.groom.mother,
      "groom-ig": DATA.couple.groom.instagramHandle,
      salam: DATA.opening.salam,
      "pasambahan-quote": `“${DATA.opening.pasambahanQuote}”`,
      "invitation-intro": DATA.opening.invitationIntro,
      "quran-verse": DATA.opening.quranVerse,
      "quran-source": DATA.opening.quranSource,
      "dress-title": DATA.dressCode.title,
      "dress-desc": DATA.dressCode.description,
      "gift-intro": DATA.gifts.intro,
      "qris-label": DATA.gifts.qrisLabel,
      "qris-nmid": DATA.gifts.qrisNmid,
      "gift-recipient": DATA.gifts.physicalAddress.recipient,
      "gift-phone": DATA.gifts.physicalAddress.phone,
      "gift-address": DATA.gifts.physicalAddress.address,
      "closing-pantun": DATA.closing.pantun,
      "closing-thanks": DATA.closing.thankYou,
      "closing-salam": DATA.closing.salamPenutup,
    });

    $("#guestNameDisplay").textContent = guest;
    $("#guestNameDesktop").textContent = guest;
    if (guest !== "Tamu Kehormatan") {
      $("#rsvpName").value = guest;
    }

    $("#brideImg").src = DATA.couple.bride.photo;
    $("#groomImg").src = DATA.couple.groom.photo;
    $("#brideIg").href = DATA.couple.bride.instagram;
    $("#groomIg").href = DATA.couple.groom.instagram;

    if (DATA.meta.heroImage) {
      const bg = `url("${DATA.meta.heroImage}")`;
      $("#coverBackdrop").style.backgroundImage = bg;
      $("#showcaseBg").style.backgroundImage = bg;
      $("#heroMedia").style.backgroundImage = bg;
    }

    renderEvents();
    renderDressCode();
    renderStory();
    renderGallery();
    renderGifts();
    renderTurutMengundang();
  }

  /* ================================================================
     RENDER ACARA & KALENDER (.ICS)
     ================================================================ */
  function toIcsDate(iso) {
    return new Date(iso)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
  }

  function downloadIcs(ev) {
    const title = `${ev.title} — ${DATA.couple.bride.nickname} & ${DATA.couple.groom.nickname}`;
    const desc = `${ev.note}\\nAdat Minangkabau · ${DATA.meta.hashtag}`;
    const location = `${ev.venueName}, ${ev.venueAddress}`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Digital Minang//ID",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${ev.id}-${Date.now()}@undangan-minang`,
      `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
      `DTSTART:${toIcsDate(ev.calendarStart)}`,
      `DTEND:${toIcsDate(ev.calendarEnd)}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${desc}`,
      `LOCATION:${location}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ev.id}-${DATA.couple.bride.nickname}-${DATA.couple.groom.nickname}.ics`.toLowerCase();
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Jadwal ${ev.title} diunduh`);
  }

  function renderEvents() {
    const container = $("#eventsList");
    container.innerHTML = DATA.events
      .map(
        (ev) => `
      <article class="event-card reveal">
        <p class="event-kicker">${escapeHtml(ev.label)}</p>
        <h3 class="event-title">${escapeHtml(ev.title)}</h3>
        <div class="event-meta">
          <span class="event-date">${escapeHtml(ev.dateText)}</span>
          <span class="event-time">${escapeHtml(ev.timeText)}</span>
        </div>
        <p class="event-venue">${escapeHtml(ev.venueName)}</p>
        <p class="event-address">${escapeHtml(ev.venueAddress)}</p>
        ${ev.note ? `<p class="event-note">${escapeHtml(ev.note)}</p>` : ""}
        <div class="event-actions">
          <a href="${escapeHtml(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-maroon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Lihat Peta</span>
          </a>
          <button type="button" class="btn-outline-maroon" data-ics-id="${escapeHtml(ev.id)}">
            Simpan Kalender
          </button>
        </div>
      </article>`
      )
      .join("");

    $$("[data-ics-id]", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = DATA.events.find((item) => item.id === btn.dataset.icsId);
        if (ev) downloadIcs(ev);
      });
    });

    $("#btnSaveCalendarHero").addEventListener("click", () => {
      const target = DATA.events.find((e) => e.isCountdownTarget) || DATA.events[0];
      if (target) downloadIcs(target);
    });
  }

  function renderDressCode() {
    $("#swatchRow").innerHTML = DATA.dressCode.swatches
      .map(
        (s) => `
      <div class="swatch-item">
        <span class="swatch-dot" style="background:${escapeHtml(s.hex)}"></span>
        <span>${escapeHtml(s.name)}</span>
      </div>`
      )
      .join("");
  }

  function renderStory() {
    $("#storyTimeline").innerHTML = DATA.loveStory
      .map(
        (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-dot" aria-hidden="true"></span>
        <p class="timeline-date">${escapeHtml(item.date)}</p>
        <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
        <p class="timeline-text">${escapeHtml(item.text)}</p>
      </article>`
      )
      .join("");
  }

  /* ================================================================
     GALERI & LIGHTBOX
     ================================================================ */
  let activeGalleryIdx = 0;

  function renderGallery() {
    const grid = $("#galleryGrid");
    grid.innerHTML = DATA.gallery
      .map((item, idx) => {
        const cls =
          item.aspect === "tall"
            ? "gallery-item tall reveal"
            : item.aspect === "wide"
            ? "gallery-item span-2 reveal"
            : "gallery-item portrait reveal";
        return `
        <button type="button" class="${cls}" data-gallery-idx="${idx}" aria-label="Buka foto: ${escapeHtml(item.caption)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" loading="lazy" />
          <span class="gallery-cap">${escapeHtml(item.caption)}</span>
        </button>`;
      })
      .join("");

    $$("[data-gallery-idx]", grid).forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.galleryIdx)));
    });
  }

  function openLightbox(idx) {
    activeGalleryIdx = (idx + DATA.gallery.length) % DATA.gallery.length;
    const item = DATA.gallery[activeGalleryIdx];
    $("#lbImg").src = item.src;
    $("#lbImg").alt = item.caption;
    $("#lbCaption").textContent = item.caption;
    $("#lightbox").hidden = false;
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
  }

  function initLightbox() {
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => openLightbox(activeGalleryIdx - 1));
    $("#lbNext").addEventListener("click", () => openLightbox(activeGalleryIdx + 1));
    $("#lightbox").addEventListener("click", (e) => {
      if (e.target === $("#lightbox")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(activeGalleryIdx - 1);
      if (e.key === "ArrowRight") openLightbox(activeGalleryIdx + 1);
    });
  }

  /* ================================================================
     TANDA KASIH / AMPLOP DIGITAL
     ================================================================ */
  function buildIllustrativeQrisSvg() {
    // Pattern QR ilustratif artistik dengan motif songket marun
    const size = 21;
    const rects = [];
    const finder = (ox, oy) => {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          const edge = x === 0 || x === 6 || y === 0 || y === 6;
          const core = x >= 2 && x <= 4 && y >= 2 && y <= 4;
          if (edge || core) {
            rects.push(`<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="#3B0B14"/>`);
          }
        }
      }
    };
    finder(0, 0);
    finder(size - 7, 0);
    finder(0, size - 7);
    let seed = 15052027;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const inFinder =
          (x < 8 && y < 8) || (x > size - 9 && y < 8) || (x < 8 && y > size - 9);
        const inCenter = x >= 8 && x <= 12 && y >= 8 && y <= 12;
        if (inFinder || inCenter) continue;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        if ((seed & 3) < 2) {
          rects.push(`<rect x="${x}" y="${y}" width="0.92" height="0.92" rx="0.16" fill="#230A0F"/>`);
        }
      }
    }
    return `
      <svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi QRIS">
        ${rects.join("")}
        <rect x="8.2" y="8.2" width="4.6" height="4.6" rx="0.8" fill="#4E0D19"/>
        <path d="M10.5 9.1 L12 10.5 L10.5 11.9 L9 10.5 Z" fill="#F6E2AC"/>
      </svg>`;
  }

  function renderGifts() {
    const bankPanel = $("#bankPanel");
    bankPanel.innerHTML = DATA.gifts.accounts
      .map(
        (acc) => `
      <article class="bank-card ${escapeHtml(acc.accent || "maroon")}">
        <div class="bank-card-inner">
          <div class="bank-top">
            <span class="bank-chip" aria-hidden="true"></span>
            <span class="bank-name">${escapeHtml(acc.bank)}</span>
          </div>
          <p class="bank-number">${escapeHtml(acc.number.replace(/(\d{4})(?=\d)/g, "$1 "))}</p>
          <p class="bank-holder">a.n. ${escapeHtml(acc.holder)}</p>
          <div class="bank-footer">
            <span class="bank-code">Kode Bank: ${escapeHtml(acc.code)}</span>
            <button type="button" class="btn-copy-gold" data-copy-acc="${escapeHtml(acc.number)}" data-bank-name="${escapeHtml(acc.bank)}">
              Salin Rekening
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");

    $$("[data-copy-acc]", bankPanel).forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copyAcc, `Nomor rekening ${btn.dataset.bankName} disalin`);
      });
    });

    const qrisWrap = $("#qrisCodeWrap");
    if (DATA.meta.qrisImageUrl) {
      qrisWrap.innerHTML = `<img src="${escapeHtml(DATA.meta.qrisImageUrl)}" alt="Kode QRIS ${escapeHtml(DATA.gifts.qrisLabel)}" />`;
    } else {
      qrisWrap.innerHTML = buildIllustrativeQrisSvg();
    }

    $("#btnCopyAddress").addEventListener("click", () => {
      const a = DATA.gifts.physicalAddress;
      copyText(`${a.recipient} (${a.phone})\n${a.address}`, "Alamat pengiriman disalin");
    });

    $$(".gift-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        $$(".gift-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        $$(".gift-panel").forEach((p) => {
          p.classList.toggle("active", p.dataset.panel === target);
        });
      });
    });
  }

  function renderTurutMengundang() {
    $("#turutList").innerHTML = DATA.turutMengundang
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");
  }

  /* ================================================================
     COUNTDOWN TIMER
     ================================================================ */
  function initCountdown() {
    const targetEv = DATA.events.find((e) => e.isCountdownTarget) || DATA.events[0];
    const targetMs = new Date(targetEv.calendarStart).getTime();

    const update = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      $("#cdDays").textContent = String(days).padStart(2, "0");
      $("#cdHours").textContent = String(hours).padStart(2, "0");
      $("#cdMins").textContent = String(mins).padStart(2, "0");
      $("#cdSecs").textContent = String(secs).padStart(2, "0");
    };
    update();
    setInterval(update, 1000);
  }

  /* ================================================================
     RSVP & BUKU UCAPAN (LOCALSTORAGE)
     ================================================================ */
  function loadWishes() {
    try {
      const saved = localStorage.getItem(WISHES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return [...DATA.initialWishes];
  }

  function saveWishes(list) {
    try {
      localStorage.setItem(WISHES_KEY, JSON.stringify(list));
    } catch {}
  }

  function loadLikedSet() {
    try {
      const saved = JSON.parse(localStorage.getItem(LIKED_KEY) || "[]");
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  }

  function saveLikedSet(set) {
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(Array.from(set)));
    } catch {}
  }

  function renderWishes(wishes) {
    const liked = loadLikedSet();
    const listEl = $("#wishesList");

    let hadir = 0, ragu = 0, absen = 0;
    wishes.forEach((w) => {
      if (w.attendance === "Hadir") hadir++;
      else if (w.attendance === "Ragu") ragu++;
      else absen++;
    });

    $("#statTotal").textContent = wishes.length;
    $("#statHadir").textContent = hadir;
    $("#statRagu").textContent = ragu;
    $("#statAbsen").textContent = absen;

    listEl.innerHTML = wishes
      .map((w, idx) => {
        const isLiked = liked.has(idx);
        const guestText = w.attendance === "Hadir" && w.guests ? ` · ${w.guests} tamu` : "";
        return `
        <article class="wish-card">
          <div class="wish-top">
            <span class="wish-name">${escapeHtml(w.name)}</span>
            <span class="wish-badge ${escapeHtml(w.attendance)}">${escapeHtml(w.attendance)}${escapeHtml(guestText)}</span>
          </div>
          <p class="wish-msg">${escapeHtml(w.message)}</p>
          <div class="wish-foot">
            <span>${escapeHtml(w.time || "Baru saja")}</span>
            <button type="button" class="wish-like-btn ${isLiked ? "liked" : ""}" data-like-idx="${idx}" aria-label="Beri dukungan doa">
              <span>${isLiked ? "♥" : "♡"}</span>
              <span>${Number(w.likes || 0)}</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    $$("[data-like-idx]", listEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.likeIdx);
        const current = loadWishes();
        const likedSet = loadLikedSet();
        if (!current[idx]) return;
        if (likedSet.has(idx)) {
          likedSet.delete(idx);
          current[idx].likes = Math.max(0, (current[idx].likes || 1) - 1);
        } else {
          likedSet.add(idx);
          current[idx].likes = (current[idx].likes || 0) + 1;
        }
        saveLikedSet(likedSet);
        saveWishes(current);
        renderWishes(current);
      });
    });
  }

  function initRsvp() {
    let wishes = loadWishes();
    renderWishes(wishes);

    const radios = $$('input[name="attendance"]');
    const syncGuestField = () => {
      const selected = $('input[name="attendance"]:checked')?.value;
      $("#guestCountField").style.display = selected === "Berhalangan" ? "none" : "block";
    };
    radios.forEach((r) => r.addEventListener("change", syncGuestField));
    syncGuestField();

    $("#rsvpForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#rsvpName").value.trim();
      const message = $("#rsvpMessage").value.trim();
      const attendance = $('input[name="attendance"]:checked')?.value || "Hadir";
      const guests = attendance === "Berhalangan" ? 0 : Number($("#rsvpGuests").value || 1);

      if (!name || !message) {
        showToast("Mohon lengkapi nama dan ucapan terlebih dahulu.");
        return;
      }

      const newWish = {
        name,
        attendance,
        guests,
        message,
        time: "Baru saja",
        likes: 1,
      };

      wishes = [newWish, ...loadWishes()];
      saveWishes(wishes);
      // Shift saved like indices by +1 so existing likes remain consistent
      const oldLiked = Array.from(loadLikedSet()).map((i) => i + 1);
      saveLikedSet(new Set(oldLiked));

      renderWishes(wishes);
      $("#rsvpMessage").value = "";
      showToast("Tarimo kasih! Ucapan & konfirmasi Anda tersimpan.");
    });

    $("#btnSendWaRsvp").addEventListener("click", () => {
      const name = $("#rsvpName").value.trim() || getGuestName();
      const attendance = $('input[name="attendance"]:checked')?.value || "Hadir";
      const guests = attendance === "Berhalangan" ? "-" : `${$("#rsvpGuests").value || 1} orang`;
      const message = $("#rsvpMessage").value.trim() || "Salamaik menempuh hidup baru, semoga sakinah mawaddah warahmah.";
      const text = [
        `Assalamu'alaikum ${DATA.couple.bride.nickname} & ${DATA.couple.groom.nickname},`,
        `Konfirmasi Kehadiran (${DATA.meta.hashtag}):`,
        `• Nama: ${name}`,
        `• Status: ${attendance}`,
        `• Jumlah: ${guests}`,
        `• Doa/Ucapan: ${message}`,
      ].join("\n");
      const url = `https://wa.me/${DATA.meta.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  /* ================================================================
     AUDIO: MP3 KUSTOM ATAU WEB AUDIO TALEMPONG & SALUANG PENTATONIK
     ================================================================ */
  const MusicPlayer = (() => {
    let isPlaying = false;
    let audioCtx = null;
    let masterGain = null;
    let loopTimer = null;
    let stepIdx = 0;

    // Tangga nada pentatonik bernuansa Ranah Minang (Saluang/Talempong lembut)
    const scaleHz = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const pattern = [0, 2, 3, 2, 4, 3, 5, 3, 2, 1, 2, 0];

    function updateUi() {
      const btn = $("#musicToggle");
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
    }

    function playChime(freq, duration = 2.6, gainVal = 0.09) {
      if (!audioCtx || !masterGain) return;
      const now = audioCtx.currentTime;
      // Nada dasar lembut + harmonik bronze ringan
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const env = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + duration);

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2.003, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gainVal, now + 0.045);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(env);
      env.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    function startSynth() {
      if (!audioCtx) {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        audioCtx = new AudioCtor();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.24;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      clearInterval(loopTimer);
      playChime(scaleHz[0] / 2, 4.2, 0.07);
      playChime(scaleHz[pattern[stepIdx % pattern.length]], 2.8, 0.09);
      stepIdx++;
      loopTimer = setInterval(() => {
        const note = scaleHz[pattern[stepIdx % pattern.length]];
        playChime(note, 2.7, 0.085);
        if (stepIdx % 4 === 0) {
          playChime(scaleHz[0] / 2, 4.4, 0.06);
        }
        stepIdx++;
      }, 1150);
    }

    function stopSynth() {
      clearInterval(loopTimer);
      loopTimer = null;
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend().catch(() => {});
      }
    }

    function play() {
      if (DATA.meta.audioUrl) {
        const el = $("#bgAudioEl");
        if (!el.src) el.src = DATA.meta.audioUrl;
        el.play()
          .then(() => {
            isPlaying = true;
            updateUi();
          })
          .catch(() => {
            // Fallback ke synth lembut jika MP3 gagal dimuat
            startSynth();
            isPlaying = true;
            updateUi();
          });
      } else {
        startSynth();
        isPlaying = true;
        updateUi();
      }
    }

    function pause() {
      if (DATA.meta.audioUrl) {
        $("#bgAudioEl").pause();
      }
      stopSynth();
      isPlaying = false;
      updateUi();
    }

    function toggle() {
      if (isPlaying) pause();
      else play();
    }

    return { play, pause, toggle };
  })();

  /* ================================================================
     GERBANG COVER (BUKA UNDANGAN)
     ================================================================ */
  function initCoverGate() {
    const gate = $("#coverGate");
    const btn = $("#btnOpenInvitation");

    btn.addEventListener("click", () => {
      gate.classList.add("is-opening");
      document.body.classList.remove("cover-locked");
      window.scrollTo({ top: 0, behavior: "auto" });
      MusicPlayer.play();

      setTimeout(() => {
        gate.classList.add("is-opened");
        triggerInitialReveals();
      }, 1080);
    });

    $("#musicToggle").addEventListener("click", () => MusicPlayer.toggle());
  }

  /* ================================================================
     SCROLL REVEAL, PROGRES & NAVIGASI AKTIF
     ================================================================ */
  let revealObserver;

  function triggerInitialReveals() {
    $$(".reveal").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-visible");
      }
    });
  }

  function initScrollEffects() {
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -20px 0px" }
      );
      $$(".reveal").forEach((el) => revealObserver.observe(el));

      const sections = ["sec-beranda", "sec-mempelai", "sec-acara", "sec-galeri", "sec-rsvp"];
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              $$(".nav-item").forEach((a) => {
                a.classList.toggle("active", a.dataset.target === id);
              });
            }
          });
        },
        { threshold: 0.35 }
      );
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) navObserver.observe(el);
      });
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      $("#scrollProgress").style.width = `${pct}%`;
      if (!document.body.classList.contains("cover-locked")) {
        triggerInitialReveals();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ================================================================
     PARTIKEL EMAS & KELOPAK MELATI HALUS
     ================================================================ */
  function initGoldParticles() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = $("#goldCanvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0, height = 0;
    const particles = [];
    const count = 24;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.1 + Math.random() * 2.2,
        vy: 0.22 + Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: 0.22 + Math.random() * 0.45,
        petal: i % 5 === 0,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.015,
      });
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.22;
        p.rot += p.vrot;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x > width + 12) p.x = -12;
        if (p.x < -12) p.x = width + 12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.petal) {
          ctx.fillStyle = `rgba(248, 240, 224, ${p.alpha * 0.7})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.9, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(232, 196, 118, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ================================================================
     MODAL GENERATOR LINK TAMU (?admin=1 ATAU TOMBOL FOOTER)
     ================================================================ */
  function initGuestTool() {
    const modal = $("#guestToolModal");
    const openModal = () => {
      const base = window.location.origin + window.location.pathname;
      $("#baseUrlInput").value = base.startsWith("http")
        ? base
        : "https://undangan-dinda-farhan.netlify.app/";
      modal.hidden = false;
    };
    const closeModal = () => {
      modal.hidden = true;
    };

    $("#btnOpenGuestTool").addEventListener("click", openModal);
    $("#btnCloseGuestTool").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    $("#btnGenerateLinks").addEventListener("click", () => {
      const baseRaw = $("#baseUrlInput").value.trim().replace(/[?#].*$/, "");
      const lines = $("#guestListInput")
        .value.split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

      const box = $("#generatedLinks");
      if (!lines.length) {
        box.innerHTML = `<p class="modal-desc">Masukkan minimal satu nama tamu.</p>`;
        return;
      }

      box.innerHTML = lines
        .map((name) => {
          const url = `${baseRaw}?to=${encodeURIComponent(name)}`;
          const waText = [
            `Assalamu'alaikum Warahmatullahi Wabarakatuh`,
            ``,
            `Kepada Yth. *${name}*`,
            ``,
            `Dengan penuh rasa hormat dan kerendahan hati, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri Baralek Pernikahan kami:`,
            `*${DATA.couple.bride.nickname} & ${DATA.couple.groom.nickname}*`,
            `${DATA.meta.displayDate} · ${DATA.meta.city}`,
            ``,
            `Link Undangan Digital:`,
            url,
            ``,
            `Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
            `Wassalamu'alaikum Warahmatullahi Wabarakatuh.`,
          ].join("\n");
          const waHref = `https://wa.me/?text=${encodeURIComponent(waText)}`;
          return `
          <div class="gen-row">
            <div class="gen-name">${escapeHtml(name)}</div>
            <div class="gen-url">${escapeHtml(url)}</div>
            <div class="gen-btns">
              <button type="button" data-copy-link="${escapeHtml(url)}">Salin Link</button>
              <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer">Kirim WhatsApp</a>
            </div>
          </div>`;
        })
        .join("");

      $$("[data-copy-link]", box).forEach((btn) => {
        btn.addEventListener("click", () =>
          copyText(btn.dataset.copyLink, "Link tamu berhasil disalin")
        );
      });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("admin") === "1") {
      openModal();
    }
  }

  /* ================================================================
     INIT
     ================================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    initCountdown();
    initLightbox();
    initRsvp();
    initCoverGate();
    initScrollEffects();
    initGuestTool();
    initGoldParticles();
  });
})();
