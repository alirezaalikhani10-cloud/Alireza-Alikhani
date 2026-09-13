"use client";

import { useLayoutEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Section from "./Section";
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  {
    id: "hero",
    label: <img src="/LOGO_2.png" alt="" className="h-5 w-auto sm:h-6" />,
    ariaLabel: "علیرضا علیخانی",
    content: <Hero />,
  },
  {
    id: "about",
    label: "درباره من",
    ariaLabel: "درباره من",
    content: <About />,
  },
  {
    id: "skills",
    label: "مهارت ها",
    ariaLabel: "مهارت ها",
    content: <Skills />,
  },
  {
    id: "portfolio",
    label: "نمونه کار",
    ariaLabel: "نمونه کار",
    content: <Projects />,
  },
  {
    id: "contact",
    label: "تماس با من",
    ariaLabel: "تماس با من",
    content: <Contact />,
  },
];

export default function App() {
  const containerRef = useRef(null);
  const panelRefs = useRef([]);

  const isNavScrolling = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lenis, setLenis] = useState(null);

  const addPanelRef = (element) => {
    if (element && !panelRefs.current.includes(element)) {
      panelRefs.current.push(element);
    }
  };

  const handleNavigate = (index) => {
    const target = document.getElementById(SECTIONS[index].id);

    if (!target || !lenis) return;

    // فعلاً آیتم انتخاب‌شده را فعال کن
    setActiveIndex(index);

    // به ScrollTrigger اجازه نده وسط انیمیشن
    // state را دوباره روی صفحه قبلی بگذارد
    isNavScrolling.current = true;

    lenis.scrollTo(target, {
      duration: 1.2,

      onComplete: () => {
        setActiveIndex(index);

        // بعد از تمام شدن اسکرول، کنترل دوباره دست ScrollTrigger
        requestAnimationFrame(() => {
          isNavScrolling.current = false;
        });
      },
    });
  };

  useLayoutEffect(() => {
    const lenisInstance = new Lenis();

    setLenis(lenisInstance);

    lenisInstance.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const panels = panelRefs.current;

      ScrollTrigger.matchMedia({
        "(min-width: 800px)": () => {
          panels.forEach((panel, i) => {
            ScrollTrigger.create({
              trigger: panel,
              start: "top top",
              pin: true,
              pinSpacing: false,

              end: () => (i === panels.length - 1 ? "+=0" : "bottom top"),

              onEnter: () => {
                if (!isNavScrolling.current) {
                  setActiveIndex(i);
                }
              },

              onEnterBack: () => {
                if (!isNavScrolling.current) {
                  setActiveIndex(i);
                }
              },
            });

            if (i < panels.length - 1) {
              gsap.to(panel, {
                scale: 0.92,
                opacity: 0.35,
                ease: "none",

                scrollTrigger: {
                  trigger: panels[i + 1],
                  start: "top bottom",
                  end: "top top",
                  scrub: true,
                },
              });
            }
          });
        },

        "(max-width: 799px)": () => {
          panels.forEach((panel, i) => {
            ScrollTrigger.create({
              trigger: panel,
              start: "top top",
              pin: true,
              pinSpacing: false,

              end: () => (i === panels.length - 1 ? "+=0" : "bottom top"),

              onEnter: () => {
                if (!isNavScrolling.current) {
                  setActiveIndex(i);
                }
              },

              onEnterBack: () => {
                if (!isNavScrolling.current) {
                  setActiveIndex(i);
                }
              },
            });
          });
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();

      gsap.ticker.remove(tickerCallback);

      lenisInstance.destroy();

      setLenis(null);
    };
  }, []);

  return (
    <>
      <Navbar
        sections={SECTIONS}
        activeIndex={activeIndex}
        onNavigate={handleNavigate}
      />

      <main ref={containerRef} className="relative">
        {SECTIONS.map((section, index) => (
          <Section
            key={section.id}
            id={section.id}
            ref={addPanelRef}
            label={section.label}
            index={index}
          >
            {section.content}
          </Section>
        ))}
      </main>
    </>
  );
}
