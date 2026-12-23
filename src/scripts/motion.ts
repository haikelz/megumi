import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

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
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        end: "bottom top",
        scrub: true,
        start: "top top",
        trigger: ".cover",
      },
    })
    .to(".cover-art", { yPercent: 14 }, 0)
    .to(".cover > .name", { yPercent: 90 }, 0);
}

function climbHill() {
  gsap.from(".hill-before > *", {
    clearProps: "clipPath",
    clipPath: "inset(-20% 100% -20% 0%)",
    duration: 0.9,
    ease: "power4.inOut",
    scrollTrigger: { start: "top 45%", trigger: ".hill" },
    stagger: 0.15,
  });
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        end: "bottom bottom",
        scrub: 0.5,
        start: "top top",
        trigger: ".hill",
      },
    })
    .fromTo(".hill-far", { scale: 1 }, { duration: 0.7, scale: 2.6 }, 0.1)
    .to(".hill-before", { duration: 0.08, opacity: 0 }, 0.26)
    .fromTo(
      ".hill-near",
      { opacity: 0 },
      { duration: 0.001, opacity: 1 },
      0.48,
    )
    .fromTo(
      ".hill-near",
      { clipPath: "inset(0% 49% 0% 50%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.3, ease: "power2.inOut" },
      0.45,
    )
    .fromTo(
      ".hill-near img",
      { scale: 1.3 },
      { duration: 0.35, ease: "power2.out", scale: 1 },
      0.45,
    )
    .fromTo(
      ".hill-fate span",
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.12, stagger: 0.1 },
      0.68,
    )
    .fromTo(
      ".hill-after p:last-child",
      { clipPath: "inset(-20% 100% -20% 0%)" },
      { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.08 },
      0.88,
    )
    .to({}, { duration: 0.1 });
}

function wipeHairHeading() {
  SplitText.create(".hair-heading h2", {
    autoSplit: true,
    onSplit: ({ lines }) =>
      gsap.fromTo(
        lines,
        { clipPath: "inset(-10% 100% -30% 0%)" },
        {
          clipPath: "inset(-10% 0% -30% 0%)",
          duration: 1,
          ease: "power4.inOut",
          scrollTrigger: { start: "top 75%", trigger: ".hair-heading" },
          stagger: 0.12,
        },
      ),
    type: "lines",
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
    const startX =
      width / 2 + (WINDOW_CENTER.x - NAME_SIZE.width / 2) * from;
    const startY =
      height / 2 + (WINDOW_CENTER.y - NAME_SIZE.height / 2 - 17) * from;
    const x = startX + (width / 2 - startX) * travel - WINDOW_CENTER.x * scale;
    const y =
      startY + (height / 2 - startY) * travel - WINDOW_CENTER.y * scale;

    zoom.forEach((group) =>
      group.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`),
    );
  }

  const portrait = matchMedia("(max-aspect-ratio: 1/1)");
  const quote = SplitText.create(".clip blockquote p", {
    aria: "none",
    type: "words",
  });
  gsap.set(quote.words, { opacity: 0.5 });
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
    .from(
      ".clip blockquote",
      {
        duration: 0.16,
        ease: "power3.out",
        xPercent: () => (portrait.matches ? 0 : 101),
        yPercent: () => (portrait.matches ? 101 : 0),
      },
      0.62,
    )
    .from(
      ".clip-media",
      {
        duration: 0.16,
        ease: "power3.out",
        scale: () => (portrait.matches ? 1 / 0.6 : 1),
      },
      0.62,
    )
    .to(quote.words, { duration: 0.03, opacity: 1, stagger: 0.014 }, 0.74)
    .to({}, { duration: 0.06 });

  function revealFocus(event: FocusEvent) {
    const trigger = timeline.scrollTrigger;
    if (!trigger || !(event.target as Element).matches(":focus-visible")) return;
    scrollTo({ behavior: "instant", top: trigger.end });
  }

  section.addEventListener("focusin", revealFocus);

  return () => {
    section.removeEventListener("focusin", revealFocus);
    quote.revert();
  };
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
  gsap.set(".tile img", { scale: 1.35 });

  ScrollTrigger.batch(tiles, {
    onEnter: (batch) => {
      gsap.to(batch, {
        clearProps: "clipPath",
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1,
        ease: "power4.inOut",
        stagger: 0.09,
      });
      gsap.to(
        batch.flatMap((tile) => [...tile.querySelectorAll("img")]),
        {
          clearProps: "all",
          duration: 1.5,
          ease: "power3.out",
          scale: 1,
          stagger: 0.09,
        },
      );
    },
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
      ".back > img",
      { "--drawn": "0%" },
      { "--drawn": "130%", duration: 2.2, ease: "power1.inOut" },
      0,
    )
    .from(
      ".back-close b, .back-close span",
      { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, stagger: 0.5 },
      0.9,
    );
  SplitText.create(".back-copy h2", {
    autoSplit: true,
    linesClass: "line",
    mask: "lines",
    onSplit: ({ lines }) =>
      gsap.from(lines, {
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { start: "top 80%", trigger: ".back-copy" },
        stagger: 0.12,
        yPercent: 125,
      }),
    type: "lines",
  });
}

export function startMotion(chooseLength: (id: string) => void) {
  const motion = gsap.matchMedia();

  motion.add("(prefers-reduced-motion: no-preference)", () => {
    moveCover();
    dropPetals();
    climbHill();
    wipeHairHeading();
    const closeWindow = openNameWindow();
    openShutters();
    drawBackCover();

    return closeWindow;
  });
  motion.add(
    "(prefers-reduced-motion: no-preference) and (min-width: 60rem) and (min-height: 40rem)",
    () => growHair(chooseLength),
  );
}
