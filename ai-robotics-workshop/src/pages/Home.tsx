import Hero from "../components/Hero/Hero";
import WorkshopDetails from "../components/workshop/WorkshopDetails";
import LearningOutcomes from "../components/learning/LearningOutcomes";
import FAQSection from "../components/faq/FAQSection";

const Home = () => {
  return (
    <main>
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
        <FAQSection />
    </main>
  );
};

export default Home;