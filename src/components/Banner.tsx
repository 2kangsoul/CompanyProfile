"use client";

import { useState, useEffect } from "react";

export default function Banner(): React.JSX.Element {
  const texts = [
    "Software Engineer",
    "Full-Stack Developer",
    "React Developer",
  ];
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentText = texts[currentTextIndex];

    if (!isDeleting) {
      if (displayedText.length < currentText.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(50);
        }, 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayedText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayedText(currentText.slice(0, displayedText.length - 1));
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
        setTypingSpeed(100);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayedText, isDeleting, currentTextIndex, texts, typingSpeed]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="flex justify-center lg:justify-end relative w-full lg:w-auto">
            <div className="relative top-10">
              <div className="lg:hidden -top-150 z-10">
                <div className="relative inline-block">
                  <img
                    src="/assets/arrow.png"
                    alt="Arrow pointer"
                    className="absolute top-5 rotate-z-280 w-16 h-16"
                  />
                  <div className="relative">
                    <p className="text-white text-lg whitespace-nowrap">
                      Hello! I Am{" "}
                      <span className="text-purple-400">
                        Alsa Rizki Januareza
                      </span>
                    </p>
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/10"></div>
                </div>
              </div>
              
              {/* Ukuran foto telah disesuaikan di sini agar selalu rapi */}
              <img
                src="/ai.jpg"
                alt="Alsa Rizki"
                className="w-48 h-48 lg:w-[310px] lg:h-[310px] object-cover rounded-[2rem] shadow-2xl mx-auto border-4 border-white/5 transform -translate-y-4 -translate-x-4 lg:-translate-y-6 lg:-translate-x-6"
              />
              
            </div>
          </div>
          <div className="flex-1 space-y-6 text-center lg:text-left mt-20 lg:mt-0">
            <div className="hidden lg:inline-block relative">
              <img
                src="/assets/arrow.png"
                alt="Arrow pointer"
                className="absolute w-20 h-20"
                style={{ left: "-100px", top: "-50px" }}
              />
              <div style={{ bottom: 40, position: "relative" }}>
                <p className="text-white text-lg">
                  Hello! I Am{" "}
                  <span className="text-purple-400">Alsa Rizki Januareza</span>
                </p>
              </div>
              <div className="absolute -bottom-2 left-8 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/10"></div>
            </div>
            <div className="mt-8">
              <p className="text-2xl"> A Developer who </p>
              <h1 className="text-5xl tracking-tight lg:text-7xl font-semibold text-white leading-tight">
                Crafts the perfect
                <br /> first{" "}
                <span className="relative inline-block">
                  <img
                    src="/assets/circle.png"
                    alt="Circle"
                    className="absolute mt-2 w-32 h-auto"
                  />
                  <span className="bg-gradient-to-r from-violet-600 via-violet-400 to-violet-600 bg-clip-text text-transparent">
                    impression
                  </span>
                </span>
                ...
              </h1>
              <p className="text-md text-white/80 mt-4">
                Because in the digital world, you only get milliseconds to wow
                them.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 text-center lg:text-left space-y-3">
          <p className="text-5xl text-white font-bold">
            I&apos;m a {displayedText}
            <span className="animate-pulse">|</span>
          </p>
          <p className="text-lg lg:text-xl text-white/90 tracking-wide flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <span>Honed my Software Engineering skills at</span>
            <span className="flex items-center gap-2">
              <img
                src="/assets/Puwadhika.png"
                alt="Purwadhika"
                className="w-6 h-6 object-cover rounded-full"
              />
              <span className="text-blue-400 font-semibold">
                Purwadhika & Universitas Raharja
              </span>
            </span>
          </p>
          <p className="text-lg text-white/80 max-w-2xl mt-4 mx-auto lg:mx-0">
            An IT graduate from Universitas Raharja and a Purwadhika bootcamp
            alumni. I specialize in Full-Stack Development, focusing on building
            seamless front-end interfaces, scalable back-end architectures, and
            efficient database systems.
          </p>

          <div className="pt-0">
            <a
              href="#lab"
              className="inline-block px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full transition-all"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}