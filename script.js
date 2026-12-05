/* ============ NAV ============ */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ============ REVEAL ON SCROLL ============ */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ============ ACTIVE NAV LINK ============ */
const sections = [...document.querySelectorAll("main section[id]")];
const linkMap = new Map();
navLinks.querySelectorAll('a[href^="#"]').forEach((a) => {
  const id = a.getAttribute("href").slice(1);
  if (id) linkMap.set(id, a);
});
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          linkMap.forEach((a) => (a.style.color = ""));
          const link = linkMap.get(e.target.id);
          if (link) link.style.color = "var(--accent)";
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ============ SPOTLIGHT ============ */
const root = document.documentElement;
let rafSpot = null;
window.addEventListener("pointermove", (e) => {
  if (rafSpot) return;
  rafSpot = requestAnimationFrame(() => {
    root.style.setProperty("--mx", e.clientX + "px");
    root.style.setProperty("--my", e.clientY + "px");
    rafSpot = null;
  });
});

/* ============ SKILL CARD GLOW ============ */
document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--sx", `${e.clientX - r.left}px`);
    card.style.setProperty("--sy", `${e.clientY - r.top}px`);
  });
});

/* ============ NETWORK CANVAS ============ */
(() => {
  const canvas = document.getElementById("network");
  if (!canvas) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  let nodes = [];
  const mouse = { x: -9999, y: -9999 };

  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.max(28, Math.floor((w * h) / 26000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: Math.random() * 1.5 + 0.6,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const linkDist = 140;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < linkDist) {
          const o = (1 - d / linkDist) * 0.34;
          ctx.strokeStyle = `rgba(96, 165, 250, ${o})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 170) {
        const o = (1 - md / 170) * 0.5;
        ctx.strokeStyle = `rgba(52, 224, 196, ${o})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(120, 190, 255, .55)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("pointerleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  resize();
  requestAnimationFrame(draw);
})();

/* ============ CONTACT FORM ============ */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
  if (!name) form.name.closest(".field").classList.add("invalid");
  if (!emailOk) form.email.closest(".field").classList.add("invalid");
  if (!message) form.message.closest(".field").classList.add("invalid");

  if (!name || !emailOk || !message) {
    note.textContent = "Please fill in all fields with a valid email.";
    note.classList.remove("ok");
    return;
  }

  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
  window.location.href = `mailto:aliaboalnaga9@gmail.com?subject=${subject}&body=${body}`;
  note.textContent = "Opening your email app… If nothing happens, email me directly at aliaboalnaga9@gmail.com.";
  note.classList.add("ok");
  form.reset();
});

/* ============ YEAR ============ */
document.getElementById("year").textContent = new Date().getFullYear();

/* ============ INTERACTIVE TERMINAL ============ */
(() => {
  const form = document.getElementById("termForm");
  const input = document.getElementById("termInput");
  const body = document.getElementById("termBody");
  if (!form || !input || !body) return;

  const PROMPT = 'ali@portfolio:~$';
  const history = [];
  let hIndex = -1;

  const outputs = {
    help: [
      '<span class="term-out">Available commands:</span>',
      '<span class="term-out">  whoami      about me</span>',
      '<span class="term-out">  skills      technical stack</span>',
      '<span class="term-out">  experience  work history</span>',
      '<span class="term-out">  education   academic background</span>',
      '<span class="term-out">  certs       certifications</span>',
      '<span class="term-out">  contact     how to reach me</span>',
      '<span class="term-out">  cv          download my resume</span>',
      '<span class="term-out">  ls, ping, date, clear, exit</span>',
    ],
    whoami: [
      '<span class="term-out">Ali Abo El-Naga — Network &amp; IT Engineer</span>',
      '<span class="term-out">Kafr Elshiekh, Egypt · open to opportunities</span>',
    ],
    skills: [
      '<span class="term-out">networking   routing · switching · TCP/IP · firewalls</span>',
      '<span class="term-out">security     threat hunting · monitoring · intrusion analysis</span>',
      '<span class="term-out">code         C · C++ · Embedded C · Java · Python</span>',
      '<span class="term-out">tools        GNS3 · Packet Tracer · MATLAB · Proteus · Altium</span>',
    ],
    experience: [
      '<span class="term-out">[2026–now] Teaching Assistant — El Shorouk Academy</span>',
      '<span class="term-out">[2024–2026] IT Support Specialist — Versay Company</span>',
      '<span class="term-out">[2024–2025] Network &amp; Cybersecurity Trainee — NTI</span>',
    ],
    education: [
      '<span class="term-out">B.Sc. Communication &amp; Computer Engineering — Benha University · GPA 3.10</span>',
      '<span class="term-out">Higher Diploma, Mechatronics — AASTMT · GPA 3.85</span>',
      '<span class="term-out">BTEC HND, Electrical &amp; Electronic Engineering — Distinction</span>',
    ],
    certs: [
      '<span class="term-out ok">✔ CCNA — Cisco Certified Network Associate</span>',
      '<span class="term-out ok">✔ CyberOps Associate — Cisco</span>',
      '<span class="term-out ok">✔ HCIA Security V3.0 — Huawei</span>',
    ],
    contact: [
      '<span class="term-out">email     <a href="mailto:aliaboalnaga9@gmail.com">aliaboalnaga9@gmail.com</a></span>',
      '<span class="term-out">phone     <a href="tel:+201013030618">+20 101 303 0618</a></span>',
      '<span class="term-out">linkedin  <a href="https://www.linkedin.com/in/ali-aboalnaga-430497255" target="_blank" rel="noopener">ali-aboalnaga</a></span>',
    ],
    cv: [
      '<span class="term-out">Downloading resume… <a href="assets/Ali-Abo-El-Naga-CV.pdf" download>Ali-Abo-El-Naga-CV.pdf</a></span>',
    ],
    ls: [
      '<span class="term-out">about.txt  skills.txt  experience/  education/  certs/  contact.md  cv.pdf</span>',
    ],
    ping: [
      '<span class="term-out ok">PING aliaboalnaga9@gmail.com: 4 packets transmitted, 4 received, 0% packet loss</span>',
    ],
    date: ['<span class="term-out">' + new Date().toString() + '</span>'],
    sudo: [
      '<span class="term-out">ali is not in the sudoers file. This incident will be reported. 😄</span>',
    ],
    exit: [
      '<span class="term-out">Connection closed. (Just kidding — keep scrolling.)</span>',
    ],
  };

  const scrollDown = () => { body.scrollTop = body.scrollHeight; };

  const print = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    body.appendChild(div);
    scrollDown();
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    input.value = "";
    if (!raw) return;

    history.push(raw);
    hIndex = history.length;

    const line = document.createElement("div");
    line.className = "term-line";
    const prompt = document.createElement("span");
    prompt.className = "tp";
    prompt.textContent = PROMPT;
    const typed = document.createElement("span");
    typed.textContent = " " + raw;
    line.append(prompt, typed);
    body.appendChild(line);

    const cmd = raw.toLowerCase().split(/\s+/)[0];

    if (cmd === "clear") {
      body.innerHTML = "";
    } else if (outputs[cmd]) {
      outputs[cmd].forEach(print);
    } else if (cmd === "open" || cmd === "cd" || cmd === "cat") {
      print('<span class="term-out">Try: whoami, skills, experience, education, certs, contact</span>');
    } else {
      const msg = document.createElement("div");
      msg.className = "term-out";
      msg.textContent = "command not found: " + cmd + " — type 'help' for the list.";
      body.appendChild(msg);
    }
    scrollDown();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (!history.length) return;
      e.preventDefault();
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex] || "";
    } else if (e.key === "ArrowDown") {
      if (!history.length) return;
      e.preventDefault();
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || "";
    }
  });

  document.querySelector(".terminal").addEventListener("click", (e) => {
    if (e.target.tagName !== "A") input.focus();
  });
})();
