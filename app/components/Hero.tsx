"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import { products as dishes } from "../data/products";

const STEP = 360 / Math.max(dishes.length, 1);
const SPIN_SPEED = 20; // degrees per second, intro spin
const DISH_HOLD = 2200; // time each dish stays in focus after zoom

// INTRO TIMING (ms)
const TABLE_HOLD = 1800; // small full table spins in the centre
const ZOOM_TIME = 1200; // table zooms into the corner

const ZOOM = {
  duration: ZOOM_TIME / 1000,
  ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
};

const indexFor = (rotation: number) => {
  const n = Math.max(dishes.length, 1);
  return ((Math.round(-rotation / STEP) % n) + n) % n;
};

type Phase = "hidden" | "table" | "zoom";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [phase, setPhase] = useState<Phase>("hidden");
  const [contentVisible, setContentVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const rotationRef = useRef(0);
  const targetRef = useRef(0);
  const lastMoveRef = useRef(0);
  const dragRef = useRef<{ x: number; rotation: number } | null>(null);

  // SECTION SIZE
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() =>
      setSize({ w: el.clientWidth, h: el.clientHeight })
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  // INTRO: TABLE -> ZOOM -> TEXT
  useEffect(() => {
    let timers: number[] = [];

    const reveal = () => {
      timers.forEach(window.clearTimeout);
      setPhase("table");
      timers = [
        window.setTimeout(() => setPhase("zoom"), TABLE_HOLD),
        window.setTimeout(
          () => setContentVisible(true),
          TABLE_HOLD + ZOOM_TIME * 0.7
        ),
      ];
    };

    window.addEventListener("restaurant-food-reveal", reveal);

    return () => {
      window.removeEventListener("restaurant-food-reveal", reveal);
      timers.forEach(window.clearTimeout);
    };
  }, []);

  const updateRotation = useCallback((value: number) => {
    rotationRef.current = value;
    setRotation(value);
  }, []);

  const selectDish = useCallback(
    (index: number) => {

      const base = -((index + dishes.length) % dishes.length) * STEP;
      const turns = Math.round((targetRef.current - base) / 360);

      targetRef.current = base + 360 * turns;
      lastMoveRef.current = performance.now();
      setActive(indexFor(targetRef.current));
    },
    []
  );

  // ROTATION: free spin on intro, then step-and-hold
  useEffect(() => {
    if (phase === "hidden" || isDragging || dishes.length <= 1) return;

    let frame = 0;
    let previous = 0;

    // line a dish up with the focus point
    if (phase === "zoom") {
      targetRef.current = Math.round(targetRef.current / STEP) * STEP;
      lastMoveRef.current = performance.now();
      setActive(indexFor(targetRef.current));
    }

    const animate = (time: number) => {
      const delta = previous ? Math.min(time - previous, 50) : 0;
      previous = time;

      if (phase === "table") {
        targetRef.current -= (SPIN_SPEED * delta) / 1000;
      } else if (time - lastMoveRef.current > DISH_HOLD) {
        targetRef.current -= STEP;
        lastMoveRef.current = time;
        setActive(indexFor(targetRef.current));
      }

      const current = rotationRef.current;
      updateRotation(
        current + (targetRef.current - current) * Math.min(delta / 180, 1)
      );

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [phase, isDragging, updateRotation]);

  // DRAG
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    dragRef.current = { x: e.clientX, rotation: rotationRef.current };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;

    const difference = e.clientX - dragRef.current.x;

    // capture only after a real drag, so dish clicks still work
    if (!isDragging) {
      if (Math.abs(difference) < 5) return;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    targetRef.current = dragRef.current.rotation + difference * 0.35;
    updateRotation(targetRef.current);
    setActive(indexFor(targetRef.current));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  // TABLE GEOMETRY
  const { w, h } = size;
  const isMobile = w < 1024;
  const zoomed = phase === "zoom";

  // where the active dish sits on the table
  const focusRotation = 318;

  const intro = {
    d: isMobile ? Math.min(w * 0.72, h * 0.42) : h * 0.84,
    x: w * 0.5,
    y: h * (isMobile ? 0.4 : 0.54),
    dish: isMobile ? Math.min(w * 0.18, h * 0.12) : h * 0.17,
    orbit: 34,
  };

  const finalMobileDiameter = Math.min(w * 1.5, h * 0.7);
  const final = {
    d: isMobile ? finalMobileDiameter : h * 2.05,
    x: w * (isMobile ? 0.5 : 0.8),
    y: isMobile
      ? h * 0.52 + finalMobileDiameter / 2
      : h * 1.38,
    dish: isMobile ? Math.min(w * 0.22, h * 0.12) : h * 0.25,
    orbit: 34,
  };

  const table = zoomed ? final : intro;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate h-screen min-h-[700px] w-full overflow-hidden bg-[#e51c2b] text-[#fff1dc]"
    >
      {/* RED BACKGROUND TEXTURE */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 75% 45%,rgba(255,190,110,.2),transparent 48%),repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,215,164,.025) 4px),repeating-linear-gradient(90deg,transparent,transparent 3px,rgba(255,215,164,.02) 4px)",
        }}
      />

      {/* TABLE */}
      {w > 0 && (
        <motion.div
          className="pointer-events-none absolute z-10"
          initial={false}
          animate={{
            width: table.d,
            height: table.d,
            left: table.x - table.d / 2,
            top: table.y - table.d / 2,
            opacity: phase === "hidden" ? 0 : 1,
            scale: phase === "hidden" ? 0.7 : 1,
          }}
          transition={{
            default: ZOOM,
            opacity: { duration: 0.5 },
            scale: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 42% 43%,#fffdf5 0%,#fbf5e9 70%,#eee1cd 100%)",
              border: "8px solid rgba(255,255,255,.9)",
              boxShadow:
                "0 15px 70px rgba(75,15,20,.25), inset 0 0 60px rgba(160,120,75,.08)",
            }}
          />
          <div className="absolute inset-[8%] rounded-full border border-dashed border-[#c9a987]/45" />
          <div className="absolute inset-[19%] rounded-full border border-[#c9a987]/30" />
          <div className="pointer-events-none absolute inset-0 z-[2] hidden flex-col items-center justify-center text-center text-[#8b6045] max-lg:flex">
            <span className="text-[9px] tracking-[3px]">LE COQ</span>
            <span className="mt-1 text-[17px] font-black text-[#482619]">
              O’RIZ&CO
            </span>
            <span className="mt-1 text-[6px] tracking-[1.5px]">
              GRILL · RICE · FLAVOUR
            </span>
          </div>

          {/* FOOD ORBIT */}
          <div
            className={`absolute inset-0 rounded-full touch-pan-y ${
              zoomed
                ? "pointer-events-auto cursor-grab active:cursor-grabbing"
                : ""
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div
              className="absolute inset-0"
              style={{ transform: `rotate(${rotation + focusRotation}deg)` }}
            >
              {dishes.map((dish, index) => {
                const angle =
                  (index / dishes.length) * Math.PI * 2 - Math.PI / 2;
                const isActive = zoomed && active === index;
                const dishSize = table.dish * (isActive ? 1.35 : 1);

                return (
                  <motion.div
                    key={`${dish.subtitle}-${index}`}
                    className="absolute h-0 w-0"
                    initial={false}
                    animate={{
                      left: `${50 + table.orbit * Math.cos(angle)}%`,
                      top: `${50 + table.orbit * Math.sin(angle)}%`,
                    }}
                    transition={ZOOM}
                    style={{
                      rotate: -(rotation + focusRotation),
                      zIndex: isActive ? 50 : 10,
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => selectDish(index)}
                      aria-label={`Select ${dish.subtitle}`}
                      aria-pressed={isActive}
                      className={`absolute rounded-full border-[5px] border-white bg-white transition-shadow duration-500 ${
                        isActive
                          ? "shadow-[0_0_0_5px_rgba(255,181,45,.9),0_0_0_12px_rgba(255,190,50,.25),0_15px_40px_rgba(65,25,10,.3)]"
                          : "shadow-[0_8px_24px_rgba(40,20,10,.22)]"
                      }`}
                      // centres the dish on its orbit point
                      style={{ x: "-50%", y: "-50%" }}
                      initial={false}
                      animate={{ width: dishSize, height: dishSize }}
                      transition={ZOOM}
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        draggable={false}
                        loading={isActive ? "eager" : "lazy"}
                        fetchPriority={isActive ? "high" : "low"}
                        className="pointer-events-none h-full w-full rounded-full object-cover"
                      />
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}

      {/* PRODUCT DETAILS */}
      <motion.div
        className="absolute left-0 top-[112px] z-30 w-full px-6 lg:left-[6%] lg:top-[22%] lg:w-[32%] lg:px-0"
        initial={{ opacity: 0, x: -55 }}
        animate={{
          opacity: contentVisible ? 1 : 0,
          x: contentVisible ? 0 : -55,
        }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: contentVisible ? "auto" : "none" }}
      >
        <p className="mb-3 text-[10px] font-black tracking-[4px] text-[#ffe08a] lg:mb-4 lg:text-xs lg:tracking-[5px]">
          LE COQ O’RIZ&CO
        </p>

        {dishes.length > 0 && (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="mb-2 text-[10px] font-bold tracking-[3px] text-[#ffe3a4] lg:mb-3 lg:text-xs lg:tracking-[4px]">
                {dishes[active].subtitle}
              </p>

              <h1 className="text-[clamp(2.2rem,10vw,3.8rem)] font-black uppercase leading-[0.9] tracking-[-1.5px] lg:text-[clamp(2.4rem,5vw,5.5rem)] lg:tracking-[-2px]">
                {dishes[active].name.split(" ")[0]}
                <br />
                <span className="text-[#ffe0a0]">
                  {dishes[active].name.split(" ").slice(1).join(" ")}
                </span>
              </h1>

              <p className="mt-3 max-w-md text-xs leading-5 text-white/85 lg:mt-4 lg:text-sm lg:leading-6">
                {dishes[active].description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-5 lg:gap-5">
                <span className="text-[26px] font-black text-white lg:text-3xl">
                  {dishes[active].price}
                </span>
                <a
                  href="#set-your-table"
                  className="flex items-center gap-2 rounded-full bg-[#fff0d5] px-5 py-3 text-[9px] font-black tracking-[1.5px] text-[#651c24] transition hover:-translate-y-1 hover:bg-[#ffc85c] lg:gap-3 lg:px-7 lg:py-4 lg:text-[11px] lg:tracking-[2px]"
                >
                  VIEW THE DISH
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        <div className="mt-4 flex items-center gap-3 lg:mt-6 lg:gap-4">
          <button
            type="button"
            onClick={() => selectDish(active - 1)}
            aria-label="Previous dish"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition hover:bg-white hover:text-[#b51d30] lg:h-11 lg:w-11"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => selectDish(active + 1)}
            aria-label="Next dish"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#a9152b] transition hover:bg-[#7d1023] lg:h-11 lg:w-11"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>

      {/* OPENING HOURS */}
      <motion.div
        className="absolute bottom-8 right-8 z-40 hidden rounded-full bg-[#624631] px-5 py-3 text-[10px] font-bold tracking-[2px] text-white shadow-lg lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: contentVisible ? 1 : 0 }}
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#e9b91f]" />
        OPEN DAILY · UNTIL 23:30
      </motion.div>
    </section>
  );
}