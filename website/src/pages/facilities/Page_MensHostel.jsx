import {
  FandA,
  Section_Mens_Warden,
  Section_Space,
} from "./sections_hostel_men/Mens_Hostel_Sections";
import Section_MenHostelHero from "./sections_hostel_men/Section_MenHostelHero";
import DropDownSection from "./components/DropDownSection";
import { useState } from "react";
import Section_FeeStructure from "./sections_hostel_men/Section_FeeStructure";

export default function Page_MensHostel() {
  const [currentSectionName, setCurrentSectionName] = useState(null);

  return (
    <main className="flex flex-col overflow-x-hidden">
      <div className="px-4 sm:px-16 py-8">
        <h1 className="text-3xl font-bold text-teal-800 mb-6 text-center">
          Mens Hostel
        </h1>
      </div>
      <Section_MenHostelHero
        title={"Mens Hostel"}
        imgLink="/images/hostel/mens-hostel-hero.jpg"
        description="The residential heart of campus life, fostering camaraderie and character"
      />
      <div className="px-4 sm:px-16 py-8">
        <DropDownSection
          sectionTitle="The Space"
          isSectionOpen={currentSectionName === "space"}
          onCloseClick={() => setCurrentSectionName("space")}
          onOpenClick={() => setCurrentSectionName(null)}
        >
          <Section_Space />
        </DropDownSection>

        <DropDownSection
          sectionTitle="Facilities & Amenities"
          isSectionOpen={currentSectionName === "fANDa"}
          onCloseClick={() => setCurrentSectionName("fANDa")}
          onOpenClick={() => setCurrentSectionName(null)}
        >
          <FandA />
        </DropDownSection>

        <DropDownSection
          sectionTitle="Chief Warden - Mens Hostel"
          isSectionOpen={currentSectionName === "warden"}
          onCloseClick={() => setCurrentSectionName("warden")}
          onOpenClick={() => setCurrentSectionName(null)}
        >
          <Section_Mens_Warden />
        </DropDownSection>
        <DropDownSection
          sectionTitle="Fee Structure"
          isSectionOpen={currentSectionName === "fee"}
          onCloseClick={() => setCurrentSectionName("fee")}
          onOpenClick={() => setCurrentSectionName(null)}
        >
          <Section_FeeStructure />
        </DropDownSection>
        {/* <h1 className="text-[35px] mt-16 lg:text-[40px] text-center  text-teal-700">
          Gallary
        </h1> */}

        <Section_LibraryGallary />
      </div>
    </main>
  );
}

export function Section_LibraryGallary() {
  const mensHostelGallaryImageLinks = [
    {
      title: "Common Room",
      text: "A comfortable space to unwind, interact, and build camaraderie.",
      link: "/images/hostel/mens-common-room.jpg",
    },
    {
      title: "Dining Hall",
      text: "Spacious and hygienic dining area offering nutritious meals daily.",
      link: "/images/hostel/mens-dining-hall.jpg",
    },
    {
      title: "Study Area",
      text: "A quiet and well-equipped zone dedicated to focused academic work.",
      link: "/images/hostel/mens-study-area.jpg",
    },
    {
      title: "Recreational Space",
      text: "Facilities for indoor games and leisure activities to recharge and relax.",
      link: "/images/hostel/mens-recreation.jpg",
    },
  ];

  return (
    <section className="relative">
      {/* Interactive Background */}
      <div className="absolute  -z-10" />

      {/* Gallery Grid */}
      <div className="text-center w-full py-8">
        {/* Section Header */}
        <div className=" mb-16">
          <h2 className="text-3xl font-bold text-teal-800 mb-4">Gallery</h2>
          <p className="text-lg text-gray-600 ">
            Experience the perfect blend of comfort, camaraderie, and
            convenience in our Men's Hostel, designed to support your academic
            and personal growth.
          </p>
        </div>

        {/* Gallery Grid (3 items per row on laptop/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mensHostelGallaryImageLinks.map((item, index) => (
            <div
              key={index}
              className="relative group cursor-pointer transform hover:scale-[1.02] transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src={item.link}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full transition-all duration-500 group-hover:pb-8">
                  <h3 className="text-3xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <div className="h-px w-16 bg-teal-300 mb-3 transition-all duration-500 group-hover:w-24" />
                  <p className="text-white/80 text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {item.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
