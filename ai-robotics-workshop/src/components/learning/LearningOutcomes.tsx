import LearningCard from "./LearningCard";
import { learningOutcomes } from "../../data/learning";

const LearningOutcomes = () => {
  return (
    <section id="learning-outcomes" className="bg-[#FFFDF7] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-orange-500">
            Learning Outcomes
          </p>

          <h2 className="mt-3 text-4xl font-bold text-teal-700">
            What Students Will Achieve
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-slate-600">
            By the end of the workshop, participants will gain practical
            knowledge, confidence, and creativity while exploring the exciting
            world of Artificial Intelligence and Robotics.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {learningOutcomes.map((item) => (
            <LearningCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;