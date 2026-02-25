"use client";

import CountUp from "react-countup";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function JourneyHero() {

  const router = useRouter();

  const [startCount, setStartCount] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5MB");
      return;
    }

    setSelectedFile(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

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

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <div className="text-center md:text-left">

          <p className="text-orange-500 font-semibold tracking-widest uppercase mb-4">
            VJC Overseas – Trusted Since 2009
          </p>
<h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-[#0B3C5D] leading-tight">
  Your Trusted Partner
  <span className="block text-2xl md:text-3xl font-semibold text-[#0B3C5D] mt-0">
    for
  </span>
  <span className="block text-orange-500 mt-1 leading-tight">
    Global Education & Immigration Success
  </span>
</h1>

         <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
            We deliver structured guidance, transparent processing,
            and expert support to help you study, migrate, or travel abroad with confidence.
          </p>

         <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6">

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

        <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">

          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6 text-center">
            Start Your Global Journey Today
          </h3>

          <form
            id="hero-form"
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/start-your-journey/thankyou");
            }}
          >

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-gray-300 focus:ring-0 outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-gray-300 focus:ring-0 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-gray-300 focus:ring-0 outline-none"
            />

            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:border-gray-300 focus:ring-0 outline-none"
              required
            >
              <option value="">Select Service</option>
              <option>Immigration</option>
              <option>PR Visa</option>
              <option>Study Abroad</option>
              <option>Tourist Visa</option>
              <option>Air Tickets</option>
              <option>Job Seekers Visa</option>
              <option>Tour Packages</option>
            </select>

            <div>
              {!selectedFile ? (
                <label className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-orange-400 bg-white rounded-xl cursor-pointer transition">
                  <span className="text-orange-600 font-semibold text-lg">
                    Click to upload resume (Required)
                  </span>
                  <span className="text-orange-500 text-sm mt-1">
                    PDF, DOC, DOCX (Max 5MB)
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                    required
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between bg-green-100 border border-green-300 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-green-800 font-medium">
                      {selectedFile.name}
                    </p>
                    <p className="text-green-700 text-sm">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={removeFile}
                    className="text-green-700 text-xl font-bold hover:text-red-500 transition"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition duration-300"
            >
              Evaluate Eligibility
            </button>

          </form>

        </div>

      </div>

      <div
        ref={statsRef}
        className="max-w-6xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        <div className="p-8 rounded-2xl bg-white shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300">
          <h3 className="text-4xl font-extrabold text-[#0B3C5D]">
            {startCount && <CountUp end={8000} duration={2} />}+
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
            {startCount && <CountUp end={10000} duration={2} />}+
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