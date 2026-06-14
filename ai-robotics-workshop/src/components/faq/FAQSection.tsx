import { useState } from "react";
import FAQItem from "./FAQItem";
import { faqs } from "../../data/faq";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-orange-500">
            FAQ
          </p>

          <h2 className="mt-3 text-4xl font-bold text-teal-700">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-slate-600">
            Everything parents and students need to know before enrolling.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;