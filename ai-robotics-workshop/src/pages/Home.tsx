import Hero from "../components/Hero/Hero";
import WorkshopDetails from "../components/workshop/WorkshopDetails";
import LearningOutcomes from "../components/learning/LearningOutcomes";
import FAQSection from "../components/faq/FAQSection";
import RegistrationForm from "../components/registration/RegistrationForm";

const Home = () => {
  return (
    <main>
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
        <FAQSection />
        <RegistrationForm />
    </main>
  );
};

export default Home;