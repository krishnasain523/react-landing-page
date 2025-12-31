const services = [
  {
    title: "Web Development",
    desc: "Modern, responsive, and high-performance websites.",
  },
  {
    title: "App Development",
    desc: "Scalable and secure mobile & web applications.",
  },
  {
    title: "UI / UX Design",
    desc: "User-focused designs for better engagement.",
  },
  {
    title: "Logo Design",
    desc: "Unique brand identities that stand out.",
  },
  {
    title: "Digital Marketing",
    desc: "SEO, social media & growth marketing strategies.",
  },
  {
    title: "LinkedIn Management",
    desc: "Build authority and professional visibility.",
  },
  {
    title: "Video Editing",
    desc: "High-quality videos that boost engagement.",
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#f5761a]">
            Our Services
          </h2>
          <p className="text-gray-600 mt-3">
            Solutions designed to grow your digital presence
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group p-6 border rounded-xl transition-all duration-300 hover:bg-[#f5761a] hover:scale-105 ${
                index === services.length - 1 ? "lg:col-span-3 text-center" : ""
              }`}
            >
              <h3 className="text-xl font-semibold text-[#f5761a] group-hover:text-white">
                {service.title}
              </h3>
              <p className="text-gray-600 mt-3 group-hover:text-white">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
