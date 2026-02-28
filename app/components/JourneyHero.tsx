"use client";

import CountUp from "react-countup";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function JourneyHero() {
  const router = useRouter();

  const [startCount, setStartCount] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should be less than 5MB");
      return;
    }

    setSelectedFile(file);
    setError("");
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  // ✅ Count animation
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

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // ✅ FORM SUBMIT
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!selectedFile) {
      setError("Resume is required");
      return;
    }

    setLoading(true);

    const form = e.currentTarget;

    const formData = new FormData();
    formData.append("name", (form.elements.namedItem("name") as HTMLInputElement).value);
    formData.append("phone", (form.elements.namedItem("phone") as HTMLInputElement).value);
    formData.append("email", (form.elements.namedItem("email") as HTMLInputElement).value);
    formData.append("service", (form.elements.namedItem("service") as HTMLSelectElement).value);
    formData.append("resume", selectedFile);

    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed");

      router.push("/start-your-journey/thankyou");
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-orange-500 font-semibold tracking-widest uppercase mb-4">
            VJC Overseas – Trusted Since 2009
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-[#0B3C5D] leading-tight">
            Your Trusted Partner
            <span className="block text-orange-500 mt-2">
              for Global Education & Immigration Success
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            We deliver structured guidance, transparent processing,
            and expert support to help you study, migrate, or travel abroad.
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

        {/* RIGHT FORM */}
        <div className="bg-white shadow-2xl rounded-2xl p-8 border border-gray-100">

          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6 text-center">
            Start Your Global Journey Today
          </h3>

          <form className="space-y-4" onSubmit={handleSubmit}>

            <input
              name="name"
              required
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none"
            />

            <input
              name="phone"
              required
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none"
            />

            <input
              type="email"
              name="email"
              required
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none"
            />

            <select
              name="service"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none"
            >
              <option value="">Select Service</option>
              <option value="Immigration">Immigration</option>
              <option value="PR Visa">PR Visa</option>
              <option value="Study Abroad">Study Abroad</option>
              <option value="Tourist Visa">Tourist Visa</option>
              <option value="Air Tickets">Air Tickets</option>
              <option value="Job Seekers Visa">Job Seekers Visa</option>
              <option value="Tour Packages">Tour Packages</option>
            </select>

            {/* Resume Upload */}
            <div>
              {!selectedFile ? (
                <label className="flex flex-col items-center justify-center w-full p-5 border-2 border-dashed border-orange-400 bg-white rounded-xl cursor-pointer">
                  <span className="text-orange-600 font-semibold">
                    Click to upload resume (Required)
                  </span>
                  <span className="text-orange-500 text-sm">
                    PDF, DOC, DOCX (Max 5MB)
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>
              ) : (
                <div className="flex justify-between bg-green-100 border border-green-300 rounded-xl px-4 py-3">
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
                    className="text-red-500 font-bold"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition disabled:opacity-60"
            >
              {loading ? "Processing..." : "Evaluate Eligibility"}
            </button>

          </form>
        </div>
      </div>

      {/* STATS */}
      <div
        ref={statsRef}
        className="max-w-6xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
      >
        <div className="p-6 bg-white shadow-md rounded-2xl">
          <h3 className="text-4xl font-bold text-[#0B3C5D]">
            {startCount && <CountUp end={8000} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Student Admissions</p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-2xl">
          <h3 className="text-4xl font-bold text-orange-500">
            {startCount && <CountUp end={500} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">PR Approvals</p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-2xl">
          <h3 className="text-4xl font-bold text-[#0B3C5D]">
            {startCount && <CountUp end={10000} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Tourist Visas</p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-2xl">
          <h3 className="text-4xl font-bold text-orange-500">
            {startCount && <CountUp end={16} duration={2} />}+
          </h3>
          <p className="text-gray-500 mt-2">Years Experience</p>
        </div>
      </div>
    </section>
  );
}