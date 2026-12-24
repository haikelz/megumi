import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import { createHalftone } from "./halftone";

gsap.registerPlugin(ScrollTrigger);

const FINE_PITCH = 8;
// Where her face sits on the stage, and which part of the picture stays in it.
const HILL_CROPS = {
  landscape: { face: [0.6, 0.24], nearFocus: [0.92, 0] },
  portrait: { face: [0.48, 0.24], nearFocus: [0.71, 0] },
} as const;
const LENGTHS = ["short", "ponytail", "long"];
const NAME_SIZE = { height: 232, width: 612 };
// The crossing of the two thickest strokes in 恵, and how far they reach from it.
const WINDOW_CENTER = { reachX: 80, reachY: 12, x: 511, y: 64.5 };

function dropPetals() {
  gsap.utils.toArray<HTMLElement>(".petals img").forEach((petal) => {
    const isBack = Boolean(petal.closest(".back"));

    gsap.fromTo(
      petal,
      { rotation: 0, x: 0, y: () => (isBack ? -innerHeight * 0.5 : 0) },
      {
        ease: "none",
        rotation: Number(petal.dataset.turn),
        scrollTrigger: {
          end: isBack ? "bottom bottom" : "bottom top",
          invalidateOnRefresh: true,
          scrub: 1.2,
          start: isBack ? "top bottom" : "top top",
          trigger: petal.closest("section"),
        },
        x: () => innerWidth * 0.08,
        y: () => (isBack ? 0 : innerHeight * Number(petal.dataset.fall)),
      },
    );
  });
}

function moveCover() {
  gsap.to(".cover h1", {
    "--walk": "22vw",
    ease: "none",
    scrollTrigger: {
      end: "bottom top",
      scrub: true,
      start: "top top",
      trigger: ".cover",
    },
  });
}

function whenLoaded(image: HTMLImageElement) {
  return new Promise<void>((resolve, reject) => {
    const settle = () => (image.naturalWidth ? resolve() : reject());

    if (image.complete) {
      settle();
      return;
    }

    image.addEventListener("load", settle, { once: true });
    image.addEventListener("error", settle, { once: true });
  });
}

function climbHill() {
  const section = document.querySelector<HTMLElement>(".hill");
  const canvas = section?.querySelector<HTMLCanvasElement>(".hill-screen");
  const far = section?.querySelector<HTMLImageElement>(".hill-far");
  const near = section?.querySelector<HTMLImageElement>(".hill-near img");
  if (!section || !canvas || !far || !near) return;
  if (section.classList.contains("is-still")) return;
  if (!document.createElement("canvas").getContext("webgl2")) {
    section.classList.add("is-still");
    return;
  }

  const portrait = matchMedia("(max-aspect-ratio: 1/1)");
  const stacked = matchMedia("(max-aspect-ratio: 1/1), (max-height: 30rem)");
  const scene = { colour: 0, farZoom: 1, fine: 0, morph: 0, nearZoom: 1.3 };
  let draw: ReturnType<typeof createHalftone> | undefined;

  function render() {
    const coarse = Math.min(innerWidth, innerHeight) / 6;
    draw?.({
      ...scene,
      ...HILL_CROPS[portrait.matches ? "portrait" : "landscape"],
      pitch: coarse * (FINE_PITCH / coarse) ** scene.fine,
    });
  }

  const timeline = gsap
    .timeline({
      defaults: { ease: "none" },
      onUpdate: render,
      scrollTrigger: {
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: render,
        scrub: 0.4,
        start: "top top",
        trigger: section,
      },
    })
    .to(scene, { duration: 0.32, ease: "power1.out", fine: 1 }, 0)
    .to(scene, { duration: 0.42, ease: "power1.in", farZoom: 2.4 }, 0.1)
    .to(
      ".hill-before",
      { duration: 0.08, ease: "power2.in", xPercent: -101 },
      0.36,
    )
    .to(scene, { duration: 0.14, morph: 1 }, 0.46)
    .to(scene, { duration: 0.4, ease: "power2.out", nearZoom: 1 }, 0.46)
    .to(scene, { colour: 1, duration: 0.22 }, 0.58)
    .from(
      ".hill-after",
      {
        duration: 0.1,
        ease: "power3.out",
        xPercent: () => (stacked.matches ? 0 : 101),
        yPercent: () => (stacked.matches ? 101 : 0),
      },
      0.78,
    )
    .fromTo(
      ".hill-fate span",
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.07, stagger: 0.05 },
      0.83,
    )
    .to({}, { duration: 0.05 });

  function showStills() {
    const end = Math.min(section!.getBoundingClientRect().bottom, innerHeight);

    draw = undefined;
    timeline.revert();
    section!.classList.add("is-still");
    ScrollTrigger.refresh();

    // The stills are shorter than the scroll they replace.
    const shift = section!.getBoundingClientRect().bottom - end;
    if (shift < 0) scrollBy({ behavior: "instant", top: shift });
  }

  canvas.addEventListener("webglcontextlost", showStills);
  Promise.all([far, near].map(whenLoaded))
    .then(() => {
      const colours = getComputedStyle(canvas);
      draw = createHalftone(canvas, {
        far,
        farFocus: [0.506, 0.6],
        ink: colours.getPropertyValue("--jacket").trim(),
        near,
        paper: colours.getPropertyValue("--paper").trim(),
      });
      render();
    })
    .catch(showStills);

  return () => canvas.removeEventListener("webglcontextlost", showStills);
}

function stretchLong() {
  gsap.from(".hair-long", {
    ease: "none",
    scaleY: 1,
    scrollTrigger: {
      end: "top 5%",
      scrub: 0.4,
      start: "top 75%",
      trigger: ".hair-heading",
    },
  });
}

function growHair(chooseLength: (id: string) => void) {
  const track = ScrollTrigger.create({
    end: "bottom bottom",
    onUpdate: ({ progress }) =>
      chooseLength(
        LENGTHS[Math.min(Math.floor(progress * 3), LENGTHS.length - 1)],
      ),
    start: "top top",
    trigger: ".hair-track",
  });

  function jumpToLength(event: Event) {
    const choice = (event.target as Element).closest<HTMLElement>(
      ".length, .figure",
    );
    if (!choice) return;

    const middle = (LENGTHS.indexOf(choice.dataset.length ?? "") + 0.5) / 3;
    scrollTo({
      behavior: "instant",
      top: track.start + (track.end - track.start) * middle,
    });
  }

  const pin = document.querySelector(".hair-pin");
  pin?.addEventListener("click", jumpToLength);

  return () => pin?.removeEventListener("click", jumpToLength);
}

function openNameWindow() {
  const section = document.querySelector<HTMLElement>(".clip");
  const stage = document.querySelector<HTMLElement>(".clip-stage");
  if (!section || !stage) return;

  const zoom = gsap.utils.toArray<SVGGElement>(".name-zoom");
  const view = { progress: 0 };

  function drawWindow() {
    const width = stage!.clientWidth;
    const height = stage!.clientHeight;
    const from = Math.min(width * 0.78, height * 1.9) / NAME_SIZE.width;
    const to = Math.max(
      width / 2 / WINDOW_CENTER.reachX,
      height / 2 / WINDOW_CENTER.reachY,
    );
    const scale = from * (to / from) ** view.progress;
    const travel = 1 - (1 - view.progress) ** 3;
    const startX = width / 2 + (WINDOW_CENTER.x - NAME_SIZE.width / 2) * from;
    const startY =
      height / 2 + (WINDOW_CENTER.y - NAME_SIZE.height / 2 - 17) * from;
    const x = startX + (width / 2 - startX) * travel - WINDOW_CENTER.x * scale;
    const y = startY + (height / 2 - startY) * travel - WINDOW_CENTER.y * scale;

    zoom.forEach((group) =>
      group.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`),
    );
  }

  const lines = gsap.utils.toArray<HTMLElement>(
    ".clip blockquote span, .clip blockquote footer",
  );
  gsap.set(lines, { xPercent: 101 });
  gsap.set(".name-window", { display: "block" });
  drawWindow();

  const timeline = gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onRefresh: drawWindow,
        scrub: 0.5,
        start: "top top",
        trigger: section,
      },
    })
    .fromTo(
      view,
      { progress: 0 },
      { duration: 0.5, ease: "power1.in", onUpdate: drawWindow, progress: 1 },
      0.04,
    )
    .to(".name-window", { autoAlpha: 0, duration: 0.01 }, 0.54)
    .to(
      lines,
      { duration: 0.1, ease: "power3.out", stagger: 0.045, xPercent: 0 },
      0.64,
    )
    .to({}, { duration: 0.06 });

  function revealFocus(event: FocusEvent) {
    const trigger = timeline.scrollTrigger;
    if (!trigger || !(event.target as Element).matches(":focus-visible"))
      return;
    scrollTo({ behavior: "instant", top: trigger.end });
  }

  section.addEventListener("focusin", revealFocus);

  return () => section.removeEventListener("focusin", revealFocus);
}

function openShutters() {
  const closed = [
    "inset(0% 100% 0% 0%)",
    "inset(100% 0% 0% 0%)",
    "inset(0% 0% 0% 100%)",
    "inset(0% 0% 100% 0%)",
  ];
  const tiles = gsap.utils.toArray<HTMLElement>(".bento > *");
  gsap.set(tiles, { clipPath: (index: number) => closed[index % 4] });

  ScrollTrigger.batch(tiles, {
    onEnter: (batch) =>
      gsap.to(batch, {
        clearProps: "clipPath",
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.09,
      }),
    once: true,
    start: "top 90%",
  });
}

function drawBackCover() {
  gsap
    .timeline({
      defaults: { ease: "power3.inOut" },
      scrollTrigger: { start: "top 55%", trigger: ".back" },
    })
    .fromTo(
      ".back-art img",
      { "--drawn": "0%" },
      { "--drawn": "130%", duration: 2.2, ease: "power1.inOut" },
      0,
    )
    .from(
      ".back-close b, .back-close span",
      { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, stagger: 0.5 },
      0.9,
    );
  gsap.from(".back-copy h2 span", {
    duration: 1,
    ease: "power4.out",
    scrollTrigger: { start: "top 80%", trigger: ".back-copy" },
    stagger: 0.12,
    xPercent: 130,
  });
}

function seePrints() {
  gsap.utils.toArray<HTMLElement>(".tile").forEach((tile) =>
    ScrollTrigger.create({
      end: "bottom 40%",
      start: "top 60%",
      toggleClass: "is-seen",
      trigger: tile,
    }),
  );
}

export function startMotion(chooseLength: (id: string) => void) {
  const motion = gsap.matchMedia();

  motion.add("(prefers-reduced-motion: no-preference)", () => {
    moveCover();
    dropPetals();
    const leaveHill = climbHill();
    stretchLong();
    const closeWindow = openNameWindow();
    openShutters();
    drawBackCover();

    return () => {
      leaveHill?.();
      closeWindow?.();
    };
  });
  motion.add(
    "(prefers-reduced-motion: no-preference) and (min-width: 60rem) and (min-height: 40rem) and (min-aspect-ratio: 5/4)",
    () => growHair(chooseLength),
  );
  motion.add("(hover: none)", seePrints);
}
