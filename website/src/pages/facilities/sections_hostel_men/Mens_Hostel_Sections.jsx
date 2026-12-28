import { keziarani, sreeramesh15 } from "../../../assets";
export function Section_Mens_Warden() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-[260px]">
      <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-6">
        <img
          className="w-[210px] h-[210px] object-fill bg-white border-4 border-white mb-4 shadow-md m-0 p-0"
          src={sreeramesh15}
          alt="Prof. K S Ramesh"
        />
        <div className="text-white font-bold text-xl mt-4 mb-1 text-center w-[90%]">
          Prof. K S Ramesh
        </div>
        <div className="text-white text-lg text-center w-[90%] mt-2.5">
          Chief Warden, University Men's Hostel
        </div>
        <div className="text-white text-base mb-1 text-center w-[90%] mt-4">
          Phone: +70 93 00 84 80
        </div>
        <div className="text-white text-base text-center w-[90%]">
          Email: warden.mens.hostel@university.edu
        </div>
      </div>

      <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
        <div className="font-bold text-teal-700 text-lg mb-4">
          About The Warden
        </div>
        <div className="text-[#374151] text-base leading-relaxed text-justify">
          Prof. K S Ramesh serves as the Chief Warden of the University Men's
          Hostel at Adikavi Nannaya University. With a deep commitment to
          student welfare and campus life, Prof. Ramesh ensures the smooth
          administration of the hostel while upholding discipline and fostering
          a sense of community among residents. He plays a pivotal role in
          creating a secure, inclusive, and academically supportive environment
          where students can thrive. Under his leadership, the Men's Hostel
          continues to serve as a home that nurtures personal growth,
          responsibility, and camaraderie.
        </div>
      </div>
    </div>
  );
}

export function Section_Womens_Warden() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-[260px]">
      <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-6">
        <img
          className="w-[210px] h-[210px] object-fill bg-white border-4 border-white mb-4 shadow-md"
          src={keziarani}
          alt="Dr. B. Kezia Rani"
        />
        <div className="text-white font-bold text-xl mt-4 mb-1 text-center w-[90%]">
          Dr. B. Kezia Rani
        </div>
        <div className="text-white text-lg text-center w-[90%] mt-2.5">
          Chief Warden, Women's Hostel
        </div>
        <div className="text-white text-base mb-1 text-center w-[90%] mt-4">
          7093008481
        </div>
        <div className="text-white text-base text-center w-[90%]">
          hrw@aknu.edu.in
        </div>
      </div>

      <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
        <div className="font-bold text-teal-700 text-lg mb-4">
          About The Warden
        </div>
        <div className="text-[#374151] text-base leading-relaxed text-justify">
          Dr. B. Kezia Rani, Department of Computer Science &amp; Engineering, University College of Engineering, serves as the Chief Warden of the Women&rsquo;s Hostel at Adikavi Nannaya University, playing a key role in ensuring the well-being and welfare of resident students. She supervises the effective administration and day-to-day operations of the hostel, maintaining a safe, supportive, and inclusive living environment.

          Committed to student empowerment and holistic development, she promotes a culture of discipline, mutual respect, and academic motivation within the hostel community. Through her dedicated leadership, the hostel provides a nurturing atmosphere that supports students in achieving both personal growth and academic success.
        </div>
      </div>
    </div>
  );
}

export function Section_Space() {
  return (
    <div className="bg-white rounded-xl overflow-hidden ">
      <div className="">
        <p className="text-gray-700 leading-relaxed text-lg mb-6">
          Take a look at a few glimpses of the Men’s Hostel space – designed to
          provide comfortable living, vibrant common areas, and focused study
          environments for residents.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            "/images/hostel/mens-common-room.jpg",
            "/images/hostel/mens-dining-hall.jpg",
            "/images/hostel/mens-study-area.jpg",
          ].map((src, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl shadow-md"
            >
              <img
                src={src}
                alt={`Hostel space ${idx + 1}`}
                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FandA() {
  return (
    <div className="bg-white rounded-xl overflow-hidden ">
      <div className="">
        <ul className="space-y-4 list-disc pl-5 text-gray-700 text-[16px]">
          <li>Fully furnished rooms (single & shared occupancy)</li>
          <li>Nutritious meals served daily in the dining hall</li>
          <li>Wi-Fi-enabled study areas and reading rooms</li>
          <li>Common room with TV, newspapers, and indoor games</li>
          <li>Round-the-clock security and resident wardens</li>
          <li>Clean drinking water and regular housekeeping</li>
        </ul>
      </div>
    </div>
  );
}

// Girls/Women's hostel "Space" section with image grid
export function Section_Womens_Space() {
  return (
    <div className="bg-white rounded-xl overflow-hidden ">
      <div className="">
        <p className="text-gray-700 leading-relaxed text-lg mb-6">
          Explore a glimpse of the Women’s Hostel spaces – crafted for comfort,
          learning, and well‑being.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            "/images/hostel/womens-lounge.jpg",
            "/images/hostel/womens-kitchen.jpg",
            "/images/hostel/womens-reading-room.jpg",
          ].map((src, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl shadow-md"
            >
              <img
                src={src}
                alt={`Women hostel space ${idx + 1}`}
                className="w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
