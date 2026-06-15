import Hero from "../components/Hero/Hero";
import WorkshopDetails from "../components/workshop/WorkshopDetails";
import LearningOutcomes from "../components/learning/LearningOutcomes";
import FAQSection from "../components/faq/FAQSection";
import RegistrationForm from "../components/registration/RegistrationForm";
import Footer from "../components/footer/Footer";

const Home = () => {
  return (
    <main>
      <Hero />
      <WorkshopDetails />
      <LearningOutcomes />
        <FAQSection />
        <RegistrationForm />
      <Footer />
    </main>
  );
};

export default Home;