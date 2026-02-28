interface Props {
  onSelect: (value: string) => void;
}

export default function ServiceSelector({ onSelect }: Props) {
  return (
    <section id="services" className="relative pt-10 pb-2 bg-gray-50 px-6 overflow-hidden">

      {/* Background World Map */}
      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none">
        <img 
          src="/world-map.png" 
          alt="World Map" 
          className="w-[600px] max-w-none"
        />
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#0B3C5D] mb-4">
        Choose Your <span className="text-orange-500">Service</span>
      </h2>

      <div className="flex justify-center mb-20">
        <div className="w-24 h-1 bg-gradient-to-r from-[#0B3C5D] to-orange-500 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-12 items-start max-w-6xl mx-auto relative z-10">
        {/* Study */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-[#0B3C5D]">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">Study Abroad</h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Admissions, scholarships, documentation support,
            and complete student visa assistance.
          </p>
          <button
            onClick={() => onSelect("study")}
            className="bg-[#0B3C5D] text-white px-6 py-3 rounded-md hover:bg-[#092c45] transition"
          >
            Apply for Study
          </button>
        </div>

        {/* Immigration */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-orange-500">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Immigration / PR
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Profile evaluation, skilled migration programs,   
            and structured permanent residency processing.
          </p>
          <button
            onClick={() => onSelect("immigration")}
            className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition"
          >
            Check Eligibility
          </button>
        </div>

        {/* Visit */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-[#0B3C5D]">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Visit / Tourist Visa
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Fast visa processing, documentation guidance,
            and end-to-end travel support.
          </p>
          <button
            onClick={() => onSelect("visit")}
            className="bg-[#0B3C5D] text-white px-6 py-3 rounded-md hover:bg-[#092c45] transition"
          >
            Apply for Visit
          </button>
        </div>

        {/* Job Seeker Visa */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-orange-500">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Job Seeker Visa
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Professional guidance for overseas job search visas
            with documentation and profile support.
          </p>
          <button
            onClick={() => onSelect("jobseeker")}
            className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition"
          >
            Apply Now
          </button>
        </div>

        {/* Resume Marketing */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-[#0B3C5D]">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Resume Marketing
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Professional resume creation and global marketing
            to improve overseas job opportunities.
          </p>
          <button
            onClick={() => onSelect("resume")}
            className="bg-[#0B3C5D] text-white px-6 py-3 rounded-md hover:bg-[#092c45] transition"
          >
            Get Started
          </button>
        </div>

        {/* Air Tickets */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-orange-500">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Air Tickets
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Affordable international flight bookings
            with complete travel coordination support.
          </p>
          <button
            onClick={() => onSelect("airtickets")}
            className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition"
          >
            Book Now
          </button>
        </div>

        {/* Tour Packages */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-[#0B3C5D]">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Tour Packages
          </h3>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Customized international tour packages
            with visa, travel, and accommodation support.
          </p>
          <button
            onClick={() => onSelect("tour")}
            className="bg-[#0B3C5D] text-white px-6 py-3 rounded-md hover:bg-[#092c45] transition"
          >
            Explore Packages
          </button>
        </div>

        {/* 🔥 UPDATED BUTTON ONLY */}
        <div className="md:col-span-2 flex flex-col items-center justify-center -mt-4">
          <img
            src="/travel-illustration.png"
            alt="Travel Illustration"
            className="h-[290px] md:h-[310px] w-auto object-contain -mt-2"
          />

          <button
            onClick={() => {
              document.getElementById("hero-form")?.scrollIntoView({
                behavior: "smooth",
                block: "center"
              });
            }}
            className="
              -mt-6
              px-8 py-3
              rounded-full
              text-white
              font-semibold
              bg-gradient-to-r from-sky-400 to-orange-500
              transition-all duration-500 ease-in-out
              hover:from-orange-500 hover:to-sky-400
              hover:scale-105
              shadow-lg hover:shadow-xl
            "
          >
            Explore The World
          </button>
        </div>

      </div>

    </section>
  );
}