(function () {
 
  const portfolio = document.getElementById("portfolio");
  const accentColor = document.getElementById("accentColor");

  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const uploadPhotoBtn = document.getElementById("uploadPhotoBtn");
  const clearPhotoBtn = document.getElementById("clearPhotoBtn");
  const photoInput = document.getElementById("photoInput");

  const profileImg = document.getElementById("profileImg");
  const initialsEl = document.getElementById("initials");
  const avatarPicker = document.getElementById("avatarPicker");
  const portfolioBg = document.getElementById("portfolioBg");

  const sectionsListEl = document.getElementById("sectionsList");

  const educationList = document.getElementById("educationList");
  const experienceList = document.getElementById("experienceList");
  const projectsGrid = document.getElementById("projectsGrid");
  const skillsList = document.getElementById("skillsList");

  const addEducationBtn = document.getElementById("addEducationBtn");
  const addExperienceBtn = document.getElementById("addExperienceBtn");
  const addProjectBtn = document.getElementById("addProjectBtn");
  const addSkillBtn = document.getElementById("addSkillBtn");
  const resetBtn = document.getElementById("resetBtn");

  const validationBox = document.getElementById("validationBox");
  const validateBtn = document.getElementById("validateBtn");

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  const savedBadge = document.getElementById("savedBadge");
  const toggleControlsBtn = document.getElementById("toggleControlsBtn");
  const layout = document.querySelector(".layout");

  
  const LS_PHOTO_KEY = "spb:profilePhoto";
  const LS_BG_KEY = "spb:portfolioBg";
  const LS_ACCENT_KEY = "spb:formAccent";
  const DEFAULT_ACCENT = "#6a5cff";
  const LS_SELECTED_DESIGN_PREVIEW = "selectedDesignPreview";

  
  const LS_LAST_SAVED_AT = "spb:lastSavedAt";

  
  function debounce(fn, wait = 150) {
    let t = null;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  function clean(v) {
    return String(v || "").trim();
  }

  
  function formatTime(d) {
   
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  }


  let saveTimer = null;

  function setSaving() {
    if (!savedBadge) return;
    savedBadge.textContent = "Saving…";
  }

  function setSavedNow() {
    if (!savedBadge) return;
    const now = new Date();
    localStorage.setItem(LS_LAST_SAVED_AT, now.toISOString());
    savedBadge.textContent = `Saved ✓ · ${formatTime(now)}`;
  }

  function scheduleSaved(delayMs = 900) {
    
    setSaving();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(setSavedNow, delayMs);
  }

  function initSavedBadge() {
    if (!savedBadge) return;
    const last = localStorage.getItem(LS_LAST_SAVED_AT);
    if (last) {
      const d = new Date(last);
      savedBadge.textContent = `Saved ✓ · ${formatTime(d)}`;
    } else {
      savedBadge.textContent = "Saved ✓";
    }
  }

  
  function hexToRgba(hex, a) {
    const h = String(hex || "").replace("#", "");
    if (h.length !== 6) return `rgba(106,92,255,${a})`;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  function applyAccent(color) {
    document.documentElement.style.setProperty("--theme", color);
    document.documentElement.style.setProperty("--theme-soft", hexToRgba(color, 0.14));
    document.documentElement.style.setProperty("--theme-border", hexToRgba(color, 0.30));
    document.documentElement.style.setProperty("--theme-ring", hexToRgba(color, 0.22));
  }

  function initAccent() {
    const saved = localStorage.getItem(LS_ACCENT_KEY) || DEFAULT_ACCENT;
    applyAccent(saved);
    if (accentColor) accentColor.value = saved;
  }

  if (accentColor) {
    accentColor.addEventListener("input", () => {
      localStorage.setItem(LS_ACCENT_KEY, accentColor.value);
      applyAccent(accentColor.value);
      scheduleSaved();
    });
  }

  
  const nameEl = portfolio.querySelector('[data-field="fullName"]');

  function updateInitials() {
    if (!nameEl || !initialsEl) return;
    const name = clean(nameEl.textContent);
    const parts = name.split(/\s+/).filter(Boolean);
    const a = parts[0]?.[0] || "Y";
    const b = parts[1]?.[0] || "N";
    initialsEl.textContent = (a + b).toUpperCase();
  }
  updateInitials();

  
  function applyAvatarPhoto(dataUrl) {
    const avatar = portfolio.querySelector(".avatar");
    if (!avatar || !profileImg) return;
    profileImg.src = dataUrl;
    avatar.classList.add("has-photo");
  }

  function applyBackgroundPhoto(url) {
    if (!portfolioBg) return;
    portfolioBg.style.backgroundImage = url ? `url("${url}")` : "";
    portfolioBg.style.opacity = "1";
  }

  function clearAvatarPhoto() {
    const avatar = portfolio.querySelector(".avatar");
    if (!avatar || !profileImg) return;
    profileImg.removeAttribute("src");
    avatar.classList.remove("has-photo");
    localStorage.removeItem(LS_PHOTO_KEY);
  }

  function clearBackgroundPhoto() {
    applyBackgroundPhoto("");
    localStorage.removeItem(LS_BG_KEY);
    localStorage.removeItem(LS_SELECTED_DESIGN_PREVIEW);
  }

  function clearPhotoAll() {
    clearAvatarPhoto();
    clearBackgroundPhoto();
    if (photoInput) photoInput.value = "";
    scheduleSaved();
    updateProgressSafe();
  }

  function openAvatarPicker() {
    if (!photoInput) return;
    photoInput.dataset.mode = "avatar";
    photoInput.click();
  }

  if (avatarPicker) {
    avatarPicker.addEventListener("click", openAvatarPicker);
    avatarPicker.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openAvatarPicker();
      }
    });
  }

  if (uploadPhotoBtn) {
    uploadPhotoBtn.addEventListener("click", () => {
      if (!photoInput) return;
      photoInput.dataset.mode = "bg";
      photoInput.click();
    });
  }

  if (clearPhotoBtn) clearPhotoBtn.addEventListener("click", clearPhotoAll);

  if (photoInput) {
    photoInput.addEventListener("change", () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;

      const mode = photoInput.dataset.mode || "avatar";

      if (!file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        photoInput.value = "";
        return;
      }

      if (file.size > 6 * 1024 * 1024) {
        alert("Image too large. Please choose an image under ~6MB.");
        photoInput.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result);

        if (mode === "bg") {
          localStorage.setItem(LS_BG_KEY, dataUrl);
          applyBackgroundPhoto(dataUrl);
        } else {
          localStorage.setItem(LS_PHOTO_KEY, dataUrl);
          applyAvatarPhoto(dataUrl);
        }

        scheduleSaved();
        updateProgressSafe();
      };
      reader.readAsDataURL(file);
    });
  }

  function initPhotos() {
    const savedBg = localStorage.getItem(LS_BG_KEY);
    const designBg = localStorage.getItem(LS_SELECTED_DESIGN_PREVIEW);
    const bgToUse = designBg || savedBg;

    if (bgToUse) applyBackgroundPhoto(bgToUse);
    else applyBackgroundPhoto("");

    const savedAvatar = localStorage.getItem(LS_PHOTO_KEY);
    if (savedAvatar) applyAvatarPhoto(savedAvatar);
  }


  const sectionMeta = [
    { id: "hero", label: "Hero" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "awards", label: "Awards" },
    { id: "interests", label: "Interests" },
  ];

  function getSectionEl(id) {
    return portfolio.querySelector(`.p-section[data-section="${id}"]`);
  }

  function renderSectionsPanel() {
    if (!sectionsListEl) return;
    sectionsListEl.innerHTML = "";

    const currentOrder = Array.from(portfolio.querySelectorAll(".p-section"))
      .map((s) => s.getAttribute("data-section"))
      .filter(Boolean);

    currentOrder.forEach((id) => {
      const meta = sectionMeta.find((m) => m.id === id) || { id, label: id };
      const secEl = getSectionEl(id);
      if (!secEl) return;

      const isHidden = secEl.classList.contains("is-hidden");

      const item = document.createElement("div");
      item.className = "sec-item";

      const left = document.createElement("div");
      left.className = "sec-left";

      const toggle = document.createElement("input");
      toggle.type = "checkbox";
      toggle.checked = !isHidden;
      toggle.addEventListener("change", () => {
        secEl.classList.toggle("is-hidden", !toggle.checked);
        scheduleSaved();
      });

      const name = document.createElement("div");
      name.className = "sec-name";
      name.textContent = meta.label;

      left.appendChild(toggle);
      left.appendChild(name);

      const controls = document.createElement("div");
      controls.className = "sec-controls";

      const up = document.createElement("button");
      up.type = "button";
      up.className = "icon-btn";
      up.textContent = "↑";
      up.addEventListener("click", () => moveSection(id, -1));

      const down = document.createElement("button");
      down.type = "button";
      down.className = "icon-btn";
      down.textContent = "↓";
      down.addEventListener("click", () => moveSection(id, +1));

      controls.appendChild(up);
      controls.appendChild(down);

      item.appendChild(left);
      item.appendChild(controls);
      sectionsListEl.appendChild(item);
    });
  }

  function moveSection(id, dir) {
    const el = getSectionEl(id);
    if (!el) return;

    const sections = Array.from(portfolio.querySelectorAll(".p-section"));
    const idx = sections.indexOf(el);
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= sections.length) return;

    const target = sections[newIdx];
    if (dir < 0) portfolio.insertBefore(el, target);
    else portfolio.insertBefore(target, el);

    renderSectionsPanel();
    scheduleSaved();
  }


  const quickInputs = Array.from(
    document.querySelectorAll('.panel input[name], .panel textarea[name], .panel select[name]')
  );

  const fieldMap = new Map();
  Array.from(portfolio.querySelectorAll("[data-field]")).forEach((el) => {
    const key = el.getAttribute("data-field");
    if (!fieldMap.has(key)) fieldMap.set(key, []);
    fieldMap.get(key).push(el);
  });

  function setPreviewField(key, value) {
    const els = fieldMap.get(key) || [];
    els.forEach((el) => {
      if (document.activeElement === el) return;
      el.textContent = value;
    });
  }

 
  function titleCaseName(name) {
    return clean(name)
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (w[0] ? w[0].toUpperCase() + w.slice(1) : ""))
      .join(" ");
  }

  function normalizeUrlText(v) {
    let s = clean(v).toLowerCase();
    s = s.replace(/^https?:\/\//, "");
    s = s.replace(/^www\./, "");
    s = s.replace(/\/+$/, "");
    return s;
  }

  function normalizePhone(v) {
    const raw = clean(v);
    const hasPlus = raw.startsWith("+");
    const digits = raw.replace(/\D/g, "");
    return (hasPlus ? "+" : "") + digits;
  }

  
  const REQUIRED = ["fullName", "email", "phone", "website"];

  function isAnyRequiredField(name) {
    return REQUIRED.includes(name);
  }

  quickInputs.forEach((inp) => {
    inp.addEventListener("input", () => {
      const key = inp.name;
      const val = clean(inp.value);

      if (key === "email") {
        if (val) setPreviewField("email2", val);
      } else {
        if (val) setPreviewField(key, val);
      }

      if (key === "fullName") updateInitials();

      
      if (isAnyRequiredField(key)) scheduleSaved();

      updateProgressSafe();
    });


    inp.addEventListener("blur", () => {
      const key = inp.name;
      const val = clean(inp.value);
      if (!val) return;

      let next = val;
      if (key === "fullName") next = titleCaseName(val);
      if (key === "website" || key === "linkedin" || key === "github") next = normalizeUrlText(val);
      if (key === "phone") next = normalizePhone(val);

      if (next !== val) {
        inp.value = next;
        if (key === "email") setPreviewField("email2", next);
        else setPreviewField(key, next);

        if (key === "fullName") updateInitials();

        if (isAnyRequiredField(key)) scheduleSaved();
      }
    });
  });

  
  function hasValue(name) {
    const v = clean(quickInputs.find((i) => i.name === name)?.value);
    return v.length > 0;
  }

  function hasAvatarPhoto() {
    return !!localStorage.getItem(LS_PHOTO_KEY);
  }

  const PROGRESS_FIELDS = [
    { key: "fullName", weight: 14 },
    { key: "title", weight: 12 },
    { key: "email", weight: 14 },
    { key: "phone", weight: 14 },
    { key: "website", weight: 12 },
    { key: "location", weight: 10 },
    { key: "linkedin", weight: 8 },
    { key: "github", weight: 8 },
    { key: "photo", weight: 8 },
  ];

  function updateProgress() {
    if (!progressFill || !progressText) return 0;

    const percent = PROGRESS_FIELDS.reduce((sum, f) => {
      const ok = f.key === "photo" ? hasAvatarPhoto() : hasValue(f.key);
      return sum + (ok ? f.weight : 0);
    }, 0);

    progressFill.style.width = `${percent}%`;
    progressText.textContent = `${percent}%`;
    return percent;
  }

  const updateProgressSafe = debounce(updateProgress, 120);

  
  function isValidEmail(v) {
    const t = clean(v);
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(t);
  }

  function isValidPhone(v) {
    const t = clean(v);
    const digits = t.replace(/\D/g, "");
    return digits.length >= 8;
  }

  function isValidWebsite(v) {
    const t = clean(v);
    if (!t) return false;
    return /^((https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,})(\/.*)?$/i.test(t);
  }

  function markError(el, on) {
    if (!el) return;
    el.classList.toggle("spb-error", !!on);
  }

  function validateAll() {
    document.querySelectorAll(".spb-error").forEach((el) => el.classList.remove("spb-error"));

    const fullName = clean(quickInputs.find((i) => i.name === "fullName")?.value);
    const email = clean(quickInputs.find((i) => i.name === "email")?.value);
    const phone = clean(quickInputs.find((i) => i.name === "phone")?.value);
    const website = clean(quickInputs.find((i) => i.name === "website")?.value);

    const fullNameOk = fullName.length >= 2;
    const emailOk = isValidEmail(email);
    const phoneOk = isValidPhone(phone);
    const websiteOk = isValidWebsite(website);

    markError(quickInputs.find((i) => i.name === "fullName"), !fullNameOk);
    markError(quickInputs.find((i) => i.name === "email"), !emailOk);
    markError(quickInputs.find((i) => i.name === "phone"), !phoneOk);
    markError(quickInputs.find((i) => i.name === "website"), !websiteOk);

    markError(portfolio.querySelector('[data-field="email2"]'), !emailOk);
    markError(portfolio.querySelector('[data-field="phone"]'), !phoneOk);
    markError(portfolio.querySelector('[data-field="website"]'), !websiteOk);
    markError(portfolio.querySelector('[data-field="fullName"]'), !fullNameOk);

    const ok = fullNameOk && emailOk && phoneOk && websiteOk;

    if (validationBox) {
      validationBox.textContent = ok ? "All good ✓" : "Fix required fields ✕";
      validationBox.classList.toggle("ok", ok);
      validationBox.classList.toggle("bad", !ok);
    }

    return ok;
  }

  if (validateBtn) validateBtn.addEventListener("click", validateAll);

  //  PDF export
  async function exportPortfolioPDF() {
    const ok = validateAll();
    if (!ok) {
      const first = document.querySelector(".spb-error");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!window.html2canvas || !window.jspdf) {
      alert("PDF libs not loaded. Refresh the page and try again.");
      return;
    }

    try {
      const { jsPDF } = window.jspdf;
      await new Promise((r) => setTimeout(r, 150));

      const canvas = await window.html2canvas(portfolio, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.92);

      const pdf = new jsPDF("p", "mm", "a4");
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();

      const imgW = pageW;
      const imgH = (canvas.height * imgW) / canvas.width;

      if (imgH <= pageH) {
        pdf.addImage(imgData, "JPEG", 0, 0, imgW, imgH);
      } else {
        let remaining = imgH;
        let position = 0;

        while (remaining > 0) {
          pdf.addImage(imgData, "JPEG", 0, position, imgW, imgH);
          remaining -= pageH;
          position -= pageH;
          if (remaining > 0) pdf.addPage();
        }
      }

      pdf.save("portfolio.pdf");
    } catch (e) {
      console.error(e);
      alert("PDF export failed. Try a smaller background image or refresh and try again.");
    }
  }

  if (downloadPdfBtn) downloadPdfBtn.addEventListener("click", exportPortfolioPDF);

  // Quick add 
  function makeTimelineItem(titleText) {
    const wrap = document.createElement("div");
    wrap.className = "t-item";

    const when = document.createElement("div");
    when.className = "t-when editable";
    when.contentEditable = "true";
    when.textContent = "2025 – 2025";

    const what = document.createElement("div");
    what.className = "t-what";

    const title = document.createElement("div");
    title.className = "t-title editable";
    title.contentEditable = "true";
    title.textContent = titleText;

    const desc = document.createElement("div");
    desc.className = "t-desc editable";
    desc.contentEditable = "true";
    desc.textContent = "Describe details…";

    what.appendChild(title);
    what.appendChild(desc);

    wrap.appendChild(when);
    wrap.appendChild(what);

    return wrap;
  }

  function makeProjectCard() {
    const card = document.createElement("div");
    card.className = "project";

    const top = document.createElement("div");
    top.className = "project-top";

    const title = document.createElement("div");
    title.className = "project-title editable";
    title.contentEditable = "true";
    title.textContent = "New Project";

    const tags = document.createElement("div");
    tags.className = "project-tags editable";
    tags.contentEditable = "true";
    tags.textContent = "Tech • Tech • Tech";

    top.appendChild(title);
    top.appendChild(tags);

    const desc = document.createElement("div");
    desc.className = "project-desc editable";
    desc.contentEditable = "true";
    desc.textContent = "What it does…";

    const links = document.createElement("div");
    links.className = "project-links editable";
    links.contentEditable = "true";
    links.textContent = "Demo: ... • Code: ...";

    card.appendChild(top);
    card.appendChild(desc);
    card.appendChild(links);

    return card;
  }

  function makeSkillPill() {
    const pill = document.createElement("span");
    pill.className = "pill editable";
    pill.contentEditable = "true";
    pill.textContent = "New Skill";
    return pill;
  }

  function ensureSectionVisible(id) {
    const sec = getSectionEl(id);
    if (!sec) return;
    sec.classList.remove("is-hidden");
    renderSectionsPanel();
    sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (addEducationBtn) {
    addEducationBtn.addEventListener("click", () => {
      educationList.appendChild(makeTimelineItem("New education item — Program / School"));
      ensureSectionVisible("education");
      scheduleSaved();
      updateProgressSafe();
    });
  }

  if (addExperienceBtn) {
    addExperienceBtn.addEventListener("click", () => {
      experienceList.appendChild(makeTimelineItem("New experience item — Role / Company"));
      ensureSectionVisible("experience");
      scheduleSaved();
      updateProgressSafe();
    });
  }

  if (addProjectBtn) {
    addProjectBtn.addEventListener("click", () => {
      projectsGrid.appendChild(makeProjectCard());
      ensureSectionVisible("projects");
      scheduleSaved();
      updateProgressSafe();
    });
  }

  if (addSkillBtn) {
    addSkillBtn.addEventListener("click", () => {
      skillsList.appendChild(makeSkillPill());
      ensureSectionVisible("skills");
      scheduleSaved();
      updateProgressSafe();
    });
  }

  //  Collapse controls 
  let controlsCollapsed = false;

  if (toggleControlsBtn && layout) {
    toggleControlsBtn.addEventListener("click", () => {
      controlsCollapsed = !controlsCollapsed;
      layout.classList.toggle("is-controls-collapsed", controlsCollapsed);
      toggleControlsBtn.textContent = controlsCollapsed ? "Show controls" : "Hide controls";
    });
  }

  //  Reset 
  const DEMO_HTML = portfolio.innerHTML;

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      portfolio.innerHTML = DEMO_HTML;

      localStorage.removeItem(LS_PHOTO_KEY);
      localStorage.removeItem(LS_BG_KEY);
      localStorage.removeItem(LS_ACCENT_KEY);
      localStorage.removeItem(LS_SELECTED_DESIGN_PREVIEW);
      localStorage.removeItem(LS_LAST_SAVED_AT);

      quickInputs.forEach((i) => (i.value = ""));
      window.location.reload();
    });
  }

  // Init 
  initAccent();
  initPhotos();
  renderSectionsPanel();
  updateProgress();
  initSavedBadge();
})();
