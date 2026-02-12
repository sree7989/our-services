"use client";

import { useState } from "react";
import JourneyHero from "../components/JourneyHero";
import ServiceSelector from "../components/ServiceSelector";
import LeadFormModal from "../components/LeadFormModal";

export default function StartYourJourney() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <>
      <JourneyHero />

      <ServiceSelector onSelect={(value) => setSelectedService(value)} />

      {selectedService && (
        <LeadFormModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </>
  );
}
