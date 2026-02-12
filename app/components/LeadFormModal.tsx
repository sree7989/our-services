"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  service: string;
  onClose: () => void;
}

export default function LeadFormModal({ service, onClose }: Props) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    experience: "",
    education: "",
    country: "",
    resume: null as File | null,
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFile = (e: any) => {
    if (e.target.files[0]) {
      setFormData({ ...formData, resume: e.target.files[0] });
    }
  };

  const removeFile = () => {
    setFormData({ ...formData, resume: null });
  };

  const getCountries = () => {
    if (service === "study")
      return ["UK", "USA", "Canada", "Australia", "Germany"];
    if (service === "immigration")
      return [
        "Canada PR",
        "Australia PR",
        "Germany Opportunity Card",
        "UK Skilled Worker",
      ];
    return ["UK Visit", "Schengen Visa", "USA Tourist", "Dubai Visit"];
  };

  const formatFileSize = (size: number) => {
    return (size / 1024).toFixed(1) + " KB";
  };

  // ✅ ADDED SUBMIT HANDLER
  const handleSubmit = async (e: any) => {
    e.preventDefault(); // 🔥 prevent default GET behavior

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) data.append(key, value as any);
    });

    const res = await fetch("/api/assessment", {
      method: "POST",
      body: data,
    });

    if (res.ok) {
      onClose(); // close modal
      router.push("/start-your-journey/thankyou"); // redirect
    } else {
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
      <div className="relative bg-[#08142f] p-3 rounded-3xl shadow-2xl">

        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-orange-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
        >
          ✕
        </button>

        <div className="bg-gradient-to-b from-orange-500 to-orange-400 w-full max-w-md rounded-2xl px-6 py-5">

          <h2 className="text-lg font-bold text-white text-center mb-4">
            {service === "study" && "Study Abroad Application"}
            {service === "immigration" && "Immigration / PR Application"}
            {service === "visit" && "Visit / Tourist Visa Application"}
          </h2>

          {/* ✅ onSubmit added */}
          <form onSubmit={handleSubmit} className="space-y-3">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Age"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Contact Number"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="experience"
              placeholder="Years of Experience"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
            />

            <input
              type="text"
              name="education"
              placeholder="Highest Education"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
            />

            <select
              name="country"
              className="w-full bg-white rounded-lg px-4 py-2 text-sm outline-none"
              onChange={handleChange}
              required
            >
              <option value="">Select Country</option>
              {getCountries().map((country, index) => (
                <option key={index}>{country}</option>
              ))}
            </select>

            {/* Resume Upload Section */}
            {!formData.resume ? (
              <div className="bg-orange-100 border-2 border-dashed border-orange-300 rounded-xl py-4 text-center text-sm text-orange-700">
                <label className="cursor-pointer font-semibold">
                  Click to upload resume (Required)
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFile}
                    required
                  />
                </label>
                <p className="text-xs mt-1">PDF, DOC, DOCX (Max 5MB)</p>
              </div>
            ) : (
              <div className="bg-green-100 border border-green-300 rounded-xl px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-green-800">
                    {formData.resume.name}
                  </p>
                  <p className="text-xs text-green-600">
                    {formatFileSize(formData.resume.size)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="text-green-700 font-bold"
                >
                  ✕
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-white text-orange-600 py-2 rounded-lg font-semibold hover:bg-gray-100 transition mt-2"
            >
              Submit Application
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
