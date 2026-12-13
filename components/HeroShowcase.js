"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import PromptImage from "./PromptImage";
import SearchBar from "./SearchBar";
import styles from "./hero.module.css";

function Star({ position }) {
  return (
    <svg
      viewBox="0 0 60 60"
      aria-hidden="true"
      className={styles.star + " " + styles[position]}
    >
      <path
        fill="currentColor"
        d="M30 0C34 22 38 26 60 30C38 34 34 38 30 60C26 38 22 34 0 30C22 26 26 22 30 0"
      />
    </svg>
  );
}

function Headline() {
  return (
    <>
      <div className={styles.kicker}>
        <Sparkles size={18} aria-hidden="true" />
        Free AI photo prompts
      </div>
      <h1 aria-label="Copy. Paste. Create.">
        <span className={styles.lead} aria-hidden="true">
          <span className={styles.one}>Copy.</span>{" "}
          <span className={styles.two}>Paste.</span>
        </span>
        <span className={styles.finish} aria-hidden="true">
          <em className={styles.ink}>
            {Array.from("Create.", (letter, i) => (
              <span className={styles.glyph} key={i} style={{ "--i": i }}>
                {letter}
              </span>
            ))}
            <svg
              viewBox="0 0 380 30"
              preserveAspectRatio="none"
              className={styles.swoosh}
            >
              <path
                d="M4 23Q138 -7 371 12Q199 9 110 25"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="5"
                fill="none"
                pathLength="1"
              />
            </svg>
            <Star position="titleStar" />
          </em>
        </span>
      </h1>
      <p className={styles.explain}>
        <span>Pick a photo and copy its prompt.</span>{" "}
        <span>Paste it into your favourite AI tool.</span>
      </p>
      <SearchBar />
    </>
  );
}

// Only the centre image and its two neighbours on each side need to load.
function slot(index, active, count) {
  const distance = (index - active + count) % count;
  return distance > count / 2 ? distance - count : distance;
}

export default function HeroShowcase({ slides }) {
  const [items, setItems] = useState(slides);
  const [selected, setSelected] = useState(slides[0]?.category);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(true);
  const section = useRef(null);
  const pointer = useRef(null);
  const swiped = useRef(false);
  const active = Math.max(
    0,
    items.findIndex((r) => r.category === selected),
  );
  const current = items[active];
  const idle = visible && !hover && !focus && !paused;
  const move = (delta) =>
    setSelected(items[(active + delta + items.length) % items.length].category);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setPaused(motion.matches);
    onMotion();
    motion.addEventListener("change", onMotion);
    let inView = true;
    const check = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      check();
    });
    observer.observe(section.current);
    document.addEventListener("visibilitychange", check);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", check);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  useEffect(() => {
    if (!idle || items.length < 2) return;
    const timer = setTimeout(
      () => setSelected(items[(active + 1) % items.length].category),
      4600,
    );
    return () => clearTimeout(timer);
  }, [active, idle, items]);

  // Keep the previous slides on a network error. Don't change a link under a visitor's finger.
  const lastRefresh = useRef(0);
  useEffect(() => {
    if (!idle) return;
    const controller = new AbortController();
    async function refresh() {
      if (Date.now() - lastRefresh.current < 59000) return;
      try {
        const res = await fetch("/api/hero", { signal: controller.signal });
        if (!res.ok) return;
        const next = await res.json();
        if (controller.signal.aborted || !Array.isArray(next) || !next.length)
          return;
        lastRefresh.current = Date.now();
        if (JSON.stringify(next) !== JSON.stringify(items)) {
          setItems(next);
          setSelected(next[0].category);
        }
      } catch {
        // A later poll can recover without interrupting the current gallery.
      }
    }
    refresh();
    const timer = setInterval(refresh, 60000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [idle, items]);

  function startSwipe(e) {
    swiped.current = false;
    pointer.current = { x: e.clientX, y: e.clientY };
  }
  function endSwipe(e) {
    if (!pointer.current) return;
    const dx = e.clientX - pointer.current.x,
      dy = e.clientY - pointer.current.y;
    pointer.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      move(dx > 0 ? -1 : 1);
    }
  }

  return (
    <section
      ref={section}
      className={styles.hero}
      aria-label="Free AI photo prompts"
      data-paused={paused || !visible}
      onPointerMove={(e) => {
        if (paused || e.pointerType !== "mouse") return;
        e.currentTarget.style.setProperty(
          "--mx",
          e.clientX / window.innerWidth - 0.5,
        );
        e.currentTarget.style.setProperty(
          "--my",
          e.clientY / window.innerHeight - 0.5,
        );
      }}
      onFocusCapture={(e) => {
        if (e.target.matches(":focus-visible") || e.target.tagName === "SELECT")
          setFocus(true);
      }}
      onBlurCapture={() => setFocus(false)}
    >
      <div className={styles.orbit}>
        <div className={styles.intro}>
          <Headline />
          {current && (
            <label className={styles.chips}>
              Jump to
              <select
                value={current.category}
                aria-label="Choose category"
                onChange={(e) => setSelected(e.target.value)}
              >
                {items.map((r) => (
                  <option key={r.category} value={r.category}>
                    {r.categoryName}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        {current && (
          <div
            className={styles.showcase}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(true);
            }}
            onPointerLeave={() => setHover(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                move(e.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <div
              className={styles.space}
              onPointerDown={startSwipe}
              onPointerUp={endSwipe}
              onPointerCancel={() => {
                pointer.current = null;
              }}
              onClickCapture={(e) => {
                if (swiped.current && e.detail) {
                  e.preventDefault();
                  e.stopPropagation();
                  swiped.current = false;
                }
              }}
            >
              <div className={styles.ring} />
              <div className={styles.ring + " " + styles.second} />
              <Star position="s1" />
              <Star position="s2" />
              <Star position="s3" />
              <div className={styles.deck}>
                {items.map((item, i) => {
                  const offset = slot(i, active, items.length);
                  if (Math.abs(offset) > 2) return null;
                  const center = offset === 0;
                  const Element = center ? "a" : "button";
                  return (
                    <div
                      key={item.id}
                      className={styles.card}
                      data-slot={offset}
                      style={{ zIndex: 5 - Math.abs(offset) }}
                    >
                      <div className={styles.frame}>
                        <PromptImage
                          src={item.image}
                          alt={item.title + " visual reference"}
                          fill
                          draggable={false}
                          className={styles.photo}
                          sizes="(max-width: 760px) 44vw, (max-width: 1200px) 24vw, 340px"
                          loading="eager"
                          fetchPriority={center ? "high" : "low"}
                        />
                        <Element
                          className={styles.target}
                          {...(center
                            ? {
                                href: "/prompt/" + item.slug,
                                target: "_blank",
                                rel: "noopener",
                                draggable: false,
                              }
                            : {
                                type: "button",
                                onClick: () => setSelected(item.category),
                                tabIndex: -1,
                              })}
                          aria-label={
                            center
                              ? "Open " + item.title + " in a new tab"
                              : "Show " + item.categoryName
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className={styles.caption}>
                <div>
                  <small>AI photo prompt</small>
                  <strong>{current.categoryName}</strong>
                </div>
                <a
                  className={styles.view}
                  href={"/prompt/" + current.slug}
                  target="_blank"
                  rel="noopener"
                  aria-label={"View " + current.title + " in a new tab"}
                >
                  View <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            {items.length > 1 && (
              <div className={styles.steps}>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous category"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className={styles.counter}>
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next category"
                >
                  <ChevronRight size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Play animation" : "Pause animation"}
                >
                  {paused ? <Play size={16} /> : <Pause size={16} />}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
