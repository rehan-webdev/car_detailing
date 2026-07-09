"use client";

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    alt: "Car detailing studio with premium lighting",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.pexels.com/photos/14231684/pexels-photo-14231684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    alt: "Paint correction with machine polisher",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/6873190/pexels-photo-6873190.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    alt: "Luxury car headlight close-up after detailing",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/14615257/pexels-photo-14615257.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    alt: "Professional polishing car roof",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/14231701/pexels-photo-14231701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    alt: "Lamborghini being detailed",
    span: "",
  },
  {
    src: "https://images.pexels.com/photos/6872164/pexels-photo-6872164.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    alt: "Interior detailing under inspection light",
    span: "col-span-2",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 lg:py-32 section-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-medium">
            Inside the Studio
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Inside the Studio
          </h2>
          <p className="mt-4 text-dark-400 max-w-2xl mx-auto text-lg">
            A clean, well-lit detailing space built for precision, reflections,
            and premium results.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative rounded-xl overflow-hidden ${img.span} cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover min-h-[200px] md:min-h-[250px] transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm text-dark-200">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
