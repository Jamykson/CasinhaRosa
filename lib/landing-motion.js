/*
 * Toda a parte de movimento da landing page da Casinha Rosa.
 * Roda só no navegador (chamada dentro de um useEffect) e devolve uma função
 * de limpeza, para funcionar com o React Strict Mode e com trocas de página.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

const NS = "http://www.w3.org/2000/svg";
const ROADS = {
  wide: { vb: "0 0 1000 400", d: "M40 300 C160 300 170 120 290 120 S420 320 520 300 S600 90 720 100 S860 300 960 220" },
  tall: { vb: "0 0 400 520", d: "M70 40 C330 40 330 150 200 160 S60 270 200 280 S340 390 200 400 S80 500 330 490" },
};

export function initLanding() {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);
  // Só para testes automatizados: NEXT_PUBLIC_EXPOSE_GSAP=1 npm run build
  if (process.env.NEXT_PUBLIC_EXPOSE_GSAP === "1") Object.assign(window, { gsap, ScrollTrigger });

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  let alive = true;
  let mm = null;
  const ctx = gsap.context(() => {});

  /* ---- paradas do caminho da história ---- */
  const road = $("#road"), roadBg = $("#road-bg"), roadSvg = $("#roadSvg"), stopsG = $("#stops");
  let stops = [];
  const buildRoad = (tall) => {
    const R = tall ? ROADS.tall : ROADS.wide;
    roadSvg.setAttribute("viewBox", R.vb);
    road.setAttribute("d", R.d);
    roadBg.setAttribute("d", R.d);
    stopsG.innerHTML = "";
    const L = road.getTotalLength();
    for (let i = 0; i < 6; i++) {
      const p = road.getPointAtLength((L * i) / 5);
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", "stop" + (i === 0 ? " on" : ""));
      g.setAttribute("transform", `translate(${p.x} ${p.y})`);
      const t = tall
        ? `<text x="${p.x > 200 ? -30 : 30}" y="9" text-anchor="middle">${i + 1}</text>`
        : `<text y="${i % 2 ? 42 : -26}" text-anchor="middle">${i + 1}</text>`;
      g.innerHTML = `<circle r="13"/>${t}`;
      stopsG.appendChild(g);
    }
    stops = $$(".stop");
  };
  buildRoad(matchMedia("(max-aspect-ratio: 4/5)").matches);

  /* ---- celular do Chá da tarde: escala inteira para caber em qualquer tela ---- */
  const pbox = $(".phone-box"), phone = $(".phone");
  const fitPhone = () => {
    const nop = root.classList.contains("nopin") || root.classList.contains("nopinres");
    pbox.style.height = "";
    if (nop) {
      const s = Math.min(1, (pbox.clientWidth - 8) / 284);
      phone.style.scale = s;
      pbox.style.height = 586 * s + 12 + "px";
    } else {
      const s = Math.max(0.4, Math.min(1.1, (pbox.clientHeight - 28) / 586, (pbox.clientWidth - 8) / 284));
      phone.style.scale = s;
    }
  };
  on(window, "resize", fitPhone);
  fitPhone();

  /* ---- nav sólida depois do hero ---- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > innerHeight * 0.85);
  on(window, "scroll", onScroll, { passive: true });
  onScroll();

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    root.classList.add("no-motion", "nopin");
    fitPhone();
    stops.forEach((s) => s.classList.add("on"));
    ctx.add(() => gsap.set("#traveler", { opacity: 0 }));
  }

  /* ---- granulado vivo no hero (canvas) ---- */
  const cv = $("#sprinkles"), cx = cv.getContext("2d");
  let W, H, dpr, parts = [], running = !reduce;
  const mouse = { x: -999, y: -999 };
  const cols = ["#c41840", "#9fd8dc", "#fff6f4", "#efb4c4", "#f6c453"];
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = W < 600 ? 34 : 72;
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, vy: 0.25 + Math.random() * 0.55, a: Math.random() * 6.28,
      va: (Math.random() - 0.5) * 0.03, l: 7 + Math.random() * 7, c: cols[(Math.random() * cols.length) | 0],
      ph: Math.random() * 6.28, vx: 0,
    }));
  };
  const draw = (t) => {
    if (!alive) return;
    cx.clearRect(0, 0, W, H);
    for (const p of parts) {
      if (running) {
        p.y += p.vy;
        p.x += Math.sin(t / 1400 + p.ph) * 0.35 + p.vx;
        p.vx *= 0.93;
        p.a += p.va;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { p.vx += (dx / d) * 0.6; p.y += (dy / d) * 0.6; p.va += 0.004; }
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      }
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.a);
      cx.strokeStyle = p.c;
      cx.lineWidth = 4.2;
      cx.lineCap = "round";
      cx.globalAlpha = 0.9;
      cx.beginPath();
      cx.moveTo(-p.l / 2, 0);
      cx.lineTo(p.l / 2, 0);
      cx.stroke();
      cx.restore();
    }
    if (running) requestAnimationFrame(draw);
  };
  size();
  on(window, "resize", size);
  const hero = $("#hero");
  on(hero, "pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  on(hero, "pointerleave", () => { mouse.x = mouse.y = -999; });
  if (reduce) draw(0);
  else {
    requestAnimationFrame(draw);
    ctx.add(() => {
      ScrollTrigger.create({
        trigger: "#hero", start: "top bottom", end: "bottom top",
        onToggle: (s) => { const was = running; running = s.isActive; if (running && !was) requestAnimationFrame(draw); },
      });
    });
  }

  ctx.add(() => {
    /* ---- barra de progresso ---- */
    gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

    /* ---- botões magnéticos ---- */
    if (!reduce && matchMedia("(hover:hover)").matches) {
      $$(".magnetic").forEach((b) => {
        const lbl = b.querySelector(".lbl");
        const xT = gsap.quickTo(b, "x", { duration: 0.5, ease: "power3" }), yT = gsap.quickTo(b, "y", { duration: 0.5, ease: "power3" });
        const lx = gsap.quickTo(lbl, "x", { duration: 0.5, ease: "power3" }), ly = gsap.quickTo(lbl, "y", { duration: 0.5, ease: "power3" });
        on(b, "pointermove", (e) => {
          const r = b.getBoundingClientRect(), mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
          xT(mx * 0.35); yT(my * 0.45); lx(mx * 0.15); ly(my * 0.2);
        });
        on(b, "pointerleave", () => { xT(0); yT(0); lx(0); ly(0); });
      });
    }
  });

  if (!reduce) {
    // Fontes: espera no máximo 1,2 s (o SplitText precisa delas para medir o texto).
    const fontsReady = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);

    /* ---- abertura: é toda em CSS (globals.css) e nunca espera o JavaScript.
       Se o GSAP chegar antes do título entrar, ele troca a entrada do título pela versão letra por letra. ---- */
    const heroAnim = $("#hero").getAnimations ? $("#hero").getAnimations()[0] : null;
    const k = parseFloat(getComputedStyle(root).getPropertyValue("--k")) || 1;
    const titleAt = 1600 * k; // ms: mesmo atraso do #hero-title no CSS
    fontsReady.then(() => {
      if (!alive || !heroAnim) return;
      const now = heroAnim.currentTime ?? Infinity;
      if (now >= titleAt - 60) return; // tarde demais: fica a entrada em CSS
      ctx.add(() => {
        const h1 = $("#hero-title"), subEl = $("#hero-sub");
        const title = SplitText.create(h1, { type: "words,chars", mask: "chars" });
        const sub = SplitText.create(subEl, { type: "words", mask: "words" });
        h1.style.animation = "none";
        subEl.style.animation = "none";
        const delay = (titleAt - now) / 1000;
        gsap.from(title.chars, { yPercent: 110, duration: 0.8 * k, stagger: 0.035 * k, ease: "power4.out", delay });
        gsap.from(sub.words, { yPercent: 105, duration: 0.6 * k, stagger: 0.04 * k, ease: "power3.out", delay: delay + 0.2 * k });
      });
    });

    /* ---- animações de rolagem: montadas logo depois da abertura, para não disputar o processador com ela ---- */
    const introDone = Promise.race([heroAnim ? heroAnim.finished.catch(() => {}) : Promise.resolve(), new Promise((r) => setTimeout(r, 4000))]);
    Promise.all([fontsReady, introDone]).then(() => {
      if (!alive) return;
      mm = gsap.matchMedia();
      mm.add(
        { any: "all", desk: "(min-width:861px)", tall: "(max-aspect-ratio: 4/5)", pinOk: "(min-height:501px)", resPin: "(min-height:700px), (min-width:861px)" },
        (mctx) => {
          const { desk, tall, pinOk, resPin } = mctx.conditions;
          root.classList.toggle("nopin", !pinOk);
          root.classList.toggle("nopinres", pinOk && !resPin);
          fitPhone();
          buildRoad(tall);
          gsap.set("#traveler", { x: 0, y: 0 });

          /* ---- hero: parallax na foto, texto saindo ---- */
          gsap.to("#hero .ph", { yPercent: 14, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true } });
          gsap.to(".hero-in", { y: -120, autoAlpha: 0, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "70% top", scrub: true } });

          if (pinOk) {
            /* ---- história: pin + scrub, caminho se desenha e o cupcake anda ---- */
            const caps = $$(".cap");
            gsap.set(caps.slice(1), { yPercent: 110, autoAlpha: 0 });
            const ht = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: "#historia", start: "top top", end: () => "+=" + innerHeight * (desk ? 3 : 2.4), pin: true, scrub: 0.8,
                onUpdate: (s) => {
                  const i = Math.min(5, Math.floor(s.progress * 5 + 0.15));
                  $("#chapNum").textContent = i + 1;
                  stops.forEach((st, k) => st.classList.toggle("on", k <= i));
                },
              },
            });
            ht.fromTo("#road", { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 5 }, 0)
              .to("#traveler", { motionPath: { path: "#road", align: "#road", alignOrigin: [0.5, 0.85], autoRotate: false }, duration: 5 }, 0)
              .to("#traveler", { rotation: 8, yoyo: true, repeat: 9, duration: 0.25, ease: "sine.inOut" }, 0);
            for (let i = 1; i < 6; i++) {
              const at = i - 0.15;
              ht.to(caps[i - 1], { yPercent: -110, autoAlpha: 0, duration: 0.25, ease: "power2.in" }, at)
                .to(caps[i], { yPercent: 0, autoAlpha: 1, duration: 0.3, ease: "power2.out" }, at + 0.2);
            }

            /* ---- carrossel horizontal guiado pela rolagem ---- */
            const track = $("#track");
            const hz = gsap.to(track, {
              x: () => -(track.scrollWidth - innerWidth), ease: "none",
              scrollTrigger: { trigger: "#delicias", start: "top top", end: () => "+=" + (track.scrollWidth - innerWidth), pin: true, scrub: 0.6, invalidateOnRefresh: true },
            });
            $$(".card", track).forEach((c, i) => {
              gsap.from(c, {
                yPercent: 18, rotation: i % 2 ? 5 : -5, scale: 0.9, transformOrigin: "50% 100%", ease: "back.out(1.6)", duration: 0.8,
                scrollTrigger: { trigger: c, containerAnimation: hz, start: "left 92%", toggleActions: "play none none reverse" },
              });
              const img = c.querySelector("img");
              if (img)
                gsap.fromTo(img, { xPercent: -5 }, {
                  xPercent: 5, ease: "none",
                  scrollTrigger: { trigger: c, containerAnimation: hz, start: "left right", end: "right left", scrub: true },
                });
            });

            /* ---- celular recebendo a conversa ---- */
            if (!resPin) {
              gsap.from("#chat .msg", { autoAlpha: 0, y: 24, stagger: 0.35, duration: 0.5, ease: "back.out(1.7)", scrollTrigger: { trigger: ".phone-box", start: "top 75%" } });
            } else {
              const msgs = $$("#chat .msg"), steps = $$(".step");
              gsap.set(msgs.slice(1), { autoAlpha: 0, y: 30, scale: 0.9, transformOrigin: "100% 100%" });
              gsap.set(msgs[0], { transformOrigin: "0% 100%" });
              const rt = gsap.timeline({
                scrollTrigger: {
                  trigger: ".res-stage", start: "top top", end: () => "+=" + innerHeight * 2.2, pin: true, scrub: 0.6,
                  onUpdate: (s) => {
                    const i = Math.min(3, Math.floor(s.progress * 4));
                    steps.forEach((st, k) => st.classList.toggle("on", k === i));
                  },
                },
              });
              rt.from(msgs[0], { autoAlpha: 0, y: 30, scale: 0.9, duration: 0.5 }, 0);
              const chat = $("#chat");
              for (let i = 1; i < 4; i++) {
                rt.to(msgs[i], { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.7)" }, i)
                  .to(chat, { scrollTop: () => Math.max(0, msgs[i].offsetTop + msgs[i].offsetHeight - chat.clientHeight + 12), duration: 0.5, ease: "power2.out" }, i);
              }
              rt.to({}, { duration: 0.6 });
              gsap.from(".phone", { y: 80, rotation: desk ? 6 : 0, ease: "power2.out", scrollTrigger: { trigger: "#reserva", start: "top 85%", end: "top top", scrub: true } });
            }
          } else {
            /* ---- telas baixas: sem pin, a mesma história com animações curtas ---- */
            stops.forEach((s) => s.classList.add("on"));
            gsap.fromTo("#road", { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 2, ease: "power1.inOut", scrollTrigger: { trigger: ".hist-fig", start: "top 80%" } });
            gsap.to("#traveler", { motionPath: { path: "#road", align: "#road", alignOrigin: [0.5, 0.85] }, duration: 2, ease: "power1.inOut", scrollTrigger: { trigger: ".hist-fig", start: "top 80%" } });
            $("#chapNum").textContent = "6";
            gsap.from("#chat .msg", { autoAlpha: 0, y: 24, stagger: 0.35, duration: 0.5, ease: "back.out(1.7)", scrollTrigger: { trigger: ".phone-box", start: "top 75%" } });
          }

          /* ---- faixa de texto gigante ---- */
          gsap.fromTo(".band-text .a", { xPercent: 0 }, { xPercent: -40, ease: "none", scrollTrigger: { trigger: ".band-text", start: "top bottom", end: "bottom top", scrub: true } });
          gsap.fromTo(".band-text .b", { xPercent: -40 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".band-text", start: "top bottom", end: "bottom top", scrub: true } });

          /* ---- números contando do zero ---- */
          $$(".num .v").forEach((el) => {
            const to = +el.dataset.to, dec = +el.dataset.dec, pre = el.dataset.pre || "", suf = el.dataset.suf || "";
            const o = { v: 0 };
            const fmt = (v) => pre + v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
            gsap.to(o, {
              v: to, duration: 1.8, ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
              onUpdate: () => { el.textContent = fmt(o.v); },
            });
            el.textContent = fmt(0);
          });

          /* ---- depoimentos: foto em parallax, frases entrando por linha ---- */
          gsap.fromTo(".fb-photo img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "#feedbacks", start: "top bottom", end: "bottom top", scrub: true } });
          $$("#feedbacks blockquote").forEach((b) => {
            const s = SplitText.create(b, { type: "lines", mask: "lines" });
            gsap.from(s.lines, { yPercent: 100, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 82%" } });
          });

          /* ---- fechamento: cereja inunda a tela ---- */
          gsap.fromTo("#flood", { clipPath: "circle(4% at 50% 100%)" }, {
            clipPath: "circle(150% at 50% 100%)", ease: "none",
            scrollTrigger: { trigger: "#final", start: "top bottom", end: "top 15%", scrub: true },
          });
          gsap.from("#final .inner > *", { y: 50, autoAlpha: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: "#final", start: "top 35%" } });
        }
      );
      ScrollTrigger.addEventListener("refreshInit", fitPhone);
      cleanups.push(() => ScrollTrigger.removeEventListener("refreshInit", fitPhone));
      ScrollTrigger.refresh();
    });
  }

  return () => {
    alive = false;
    cleanups.forEach((fn) => fn());
    mm?.revert();
    ctx.revert();
    root.classList.remove("no-motion", "nopin", "nopinres");
  };
}
