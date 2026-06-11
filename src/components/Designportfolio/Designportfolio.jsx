import { motion } from "framer-motion";

const designs = [
  {
    title: "Magazine Design",
    image: "/designs/magzine.png",
  },
  {
    title: "Logo Design",
    image: "/designs/logo.png",
  },
  {
    title: "Birthday Poster",
    image: "/designs/birthday.png",
  },
  {
    title: "Biryani Advertisement",
    image: "/designs/biryani.jpeg",
  },
  {
    title: "Instagram Carousel",
    image: "/designs/carousel.jpeg",
  },
  {
    title: "UI/UX Design",
    image: "/designs/uiux.png",
  },
];
const DesignPortfolio = () => {
  return (
    <section
      id="designs"
      className="py-28 px-6 bg-gradient-to-b from-slate-950 to-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20">
          <p className="text-blue-400 text-lg mb-3">
            Creative Work
          </p>

          <h2 className="text-5xl font-bold text-white">
            Design Portfolio
          </h2>
        </div>
        

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {designs.map((design, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="
              group
              overflow-hidden
              rounded-3xl
              border border-white/10
              bg-white/5
              backdrop-blur-xl
              "
            >
              <div className="overflow-hidden">

                <img
                  src={design.image}
                  alt={design.title}
                  className="
                  w-full
                  h-72
                  object-cover
                  transition-all
                  duration-500
                  group-hover:scale-110
                  "
                />

              </div>

              <div className="p-5">

                <h3 className="text-white text-xl font-semibold">
                  {design.title}
                </h3>

              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignPortfolio;