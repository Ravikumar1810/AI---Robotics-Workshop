import { motion } from "framer-motion";
import { ArrowRight, Calendar, Laptop, Users } from "lucide-react";
import { workshop } from "../../data/workshop";
import workshopImage from "../../assets/workshop.png";

const Hero = () => {
  return (
    <section className="bg-[#FFFDF7]">
      <div className="mx-auto flex min-h-[75vh] max-w-7xl flex-col items-center justify-between gap-12 px-6 py-16 lg:flex-row lg:px-12">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
             Summer 2026 Enrollment Open
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-teal-700 md:text-5xl lg:text-6xl">
            {workshop.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Empower young innovators to explore Artificial Intelligence,
            Robotics, and creative problem-solving through engaging live
            sessions and hands-on projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
                onClick={() =>
                  document
                    .getElementById("register")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:scale-105 hover:bg-orange-600"
              >
                Enroll Now
              </button>

            <button
                  onClick={() =>
                    document
                      .getElementById("learning-outcomes")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="flex items-center gap-2 rounded-xl border border-teal-700 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-50 hover:scale-105"
                >
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm font-medium text-slate-700">
            <div className="flex items-center gap-2">
                <span>🏆</span>
                <span>Certificate Included</span>
              </div>
            <div className="flex items-center gap-2">
              <Users size={18} />
              <span>{workshop.ageGroup}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>{workshop.duration}</span>
            </div>

            <div className="flex items-center gap-2">
              <Laptop size={18} />
              <span>{workshop.mode}</span>
            </div>
          </div>
        </motion.div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="flex flex-1 justify-center"
            >
              <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-orange-100">
                <img
                  src={workshopImage}
                  alt="AI & Robotics Summer Workshop"
                  className="h-[320px] w-full max-w-[520px] rounded-2xl object-cover md:h-[420px]"
                  draggable={false}
                />
              </div>
            </motion.div>
      </div>
    </section>
  );
};

export default Hero;