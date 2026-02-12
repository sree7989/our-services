"use client";

import CountUp from "react-countup";
import { useEffect, useRef, useState } from "react";

export default function JourneyHero() {

  const [startCount, setStartCount] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-16 px-6 relative overflow-hidden">

      <div className="max-w-7xl mx-auto text-center">

        <p className="text-orange-500 font-semibold tracking-widest uppercase mb-4">
          VJC Overseas – Trusted Since 2009
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#0B3C5D] leading-tight">
          Your Trusted Partner for
          <br />
          <span className="text-orange-500">
            Global Education & Immigration Success
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We deliver structured guidance, transparent processing,
          and expert support to help you study, migrate, or travel abroad with confidence.
        </p>

        {/* 🔥 ONLY THIS PART CHANGED */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">

          <button
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="bg-[#0B3C5D] text-white px-10 py-4 rounded-lg font-semibold shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            Explore Services
          </button>

          <button
            onClick={() =>
              document.getElementById("services")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="border-2 border-orange-500 text-orange-500 px-10 py-4 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition duration-300"
          >
            Talk to Expert
          </button>

        </div>
      </div>

      {/* Success Stats */}
      <div
        ref={statsRef}
        className="max-w-6xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >

        <div className="p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-4xl font-extrabold text-[#0B3C5D]">
            {startCount && <CountUp end={1000} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Student Admissions</p>
        </div>

        <div className="p-5 sm:p-6 md:p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-4xl font-extrabold text-orange-500">
            {startCount && <CountUp end={500} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">PR Approvals</p>
        </div>

        <div className="p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-4xl font-extrabold text-[#0B3C5D]">
            {startCount && <CountUp end={800} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Tourist Visas</p>
        </div>

        <div className="p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-4xl font-extrabold text-orange-500">
            {startCount && <CountUp end={16} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Years Experience</p>
        </div>

      </div>
    </section>
  );
}
