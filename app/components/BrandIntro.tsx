
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const letters = Array.from("O’RIZ&CO");

export default function BrandIntro() {
  const [stage, setStage] = useState<
    "intro" | "reveal" | "done"
  >("intro");

  useEffect(() => {
    // INTRO COMPLETE: REVEAL TABLE + HEADER TOGETHER
    const revealTimer = window.setTimeout(() => {
      setStage("reveal");

      // Reveal the cream plate and food
      window.dispatchEvent(
        new Event("restaurant-food-reveal")
      );

      // Reveal the navigation header at the same time
      window.dispatchEvent(
        new Event("restaurant-header-reveal")
      );
    }, 1900);

    // REMOVE INTRO OVERLAY
    const finishTimer = window.setTimeout(() => {
      setStage("done");

      window.dispatchEvent(
        new Event("restaurant-intro-complete")
      );
    }, 2900);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{
            opacity: stage === "reveal" ? 0 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeInOut",
          }}
        >
          {/* DARK INTRO BACKGROUND */}
          <div className="absolute inset-0 bg-[#21050b]" />

          {/* RED CINEMATIC GLOW */}
          <motion.div
            className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,25,45,.8), transparent 70%)",
            }}
            animate={{
              opacity: [0.35, 0.85, 0.4],
              scale: [0.8, 1.2, 0.9],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* CENTRE LOGO */}
          <AnimatePresence>
            {stage === "intro" && (
              <motion.div
                className="absolute left-1/2 top-1/2 z-10 flex h-[112px] w-[245px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[50%] border border-red-300/50 bg-[#cf1028]"
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  filter: "blur(12px)",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  scale: 1.2,
                  filter: "blur(10px)",
                }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                }}
                style={{
                  boxShadow:
                    "0 0 30px rgba(255,20,40,.8), 0 0 90px rgba(255,20,40,.45)",
                }}
              >
                {/* BRAND NAME */}
                <motion.span
                  className="text-[8px] font-black tracking-[5px] text-white"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  LE COQ
                </motion.span>

                {/* LETTER BY LETTER ANIMATION */}
                <motion.div
                  className="mt-1 flex whitespace-nowrap text-[32px] font-black tracking-[-1.5px] text-white"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        delayChildren: 0.45,
                        staggerChildren: 0.09,
                      },
                    },
                  }}
                >
                  {letters.map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      className="inline-block"
                      variants={{
                        hidden: {
                          opacity: 0,
                          y: 20,
                          scale: 0.3,
                          rotateX: -90,
                          filter: "blur(12px)",
                        },
                        visible: {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          rotateX: 0,
                          filter: "blur(0px)",
                          transition: {
                            type: "spring",
                            stiffness: 220,
                            damping: 13,
                          },
                        },
                      }}
                      style={{
                        textShadow:
                          "0 0 12px rgba(255,255,255,.6)",
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>

                {/* TAGLINE */}
                <motion.span
                  className="mt-1 text-[6px] font-bold tracking-[2px] text-white/80"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.4 }}
                >
                  GRILL · RICE · FLAVOUR
                </motion.span>

                {/* FLAME */}
                <motion.span
                  className="absolute -top-7 text-2xl"
                  animate={{
                    scale: [0.8, 1.2, 0.9],
                    rotate: [-8, 8, -5, 5],
                    y: [0, -4, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    repeatType: "mirror",
                  }}
                >
                  🔥
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
