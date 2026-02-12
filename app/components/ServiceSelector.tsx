interface Props {
  onSelect: (value: string) => void;
}

export default function ServiceSelector({ onSelect }: Props) {
  return (
   <section id="services" className="pt-10 pb-6 bg-gray-50 px-6">

      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#0B3C5D] mb-4">
  Choose Your <span className="text-orange-500">Service</span>
</h2>

<div className="flex justify-center mb-20">
  <div className="w-24 h-1 bg-gradient-to-r from-[#0B3C5D] to-orange-500 rounded-full"></div>
</div>



      <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">

        {/* Study */}
        <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02] transition duration-300 border-t-4 border-[#0B3C5D]">
          <h3 className="text-2xl font-bold text-[#0B3C5D] mb-6">
            Study Abroad
          </h3>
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

      </div>
    </section>
  );
}
