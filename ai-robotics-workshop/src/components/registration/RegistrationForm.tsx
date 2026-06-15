import { useState } from "react";
import {
  Award,
  Calendar,
  CheckCircle2,
  Laptop,
} from "lucide-react";

import FormField from "./FormField";
import { submitEnquiry } from "../../services/enquiry";
import type { EnquiryFormData } from "../../types/enquiry";

const RegistrationForm = () => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState<
    Partial<EnquiryFormData>
  >({});

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const validate = () => {
    const newErrors: Partial<EnquiryFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!validate()) return;
    setSuccessMessage("");
    setErrorMessage("");

        try {
    setLoading(true);

    const response = await submitEnquiry(formData);

    setSuccessMessage(response.message);

    setFormData({
      name: "",
      email: "",
      phone: "",
    });

    setErrors({});
  } catch (error) {
    if (error instanceof Error) {
      setErrorMessage(error.message);
    } else {
      setErrorMessage("Something went wrong. Please try again.");
    }
  } finally {
    setLoading(false);
  }
  };

  return (
    <section id="register" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-12">
        {/* Left Content */}
        <div>
          <p className="font-semibold uppercase tracking-[0.3em] text-orange-500">
            Enroll Today
          </p>

          <h2 className="mt-3 text-4xl font-bold text-teal-700">
            Kickstart Your Child's AI Journey
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Secure your child's seat in our interactive AI &
            Robotics Summer Workshop and unlock hands-on learning
            with expert guidance.
          </p>
          <div className="mt-6 rounded-2xl bg-orange-50 p-5">
            <div className="flex items-center justify-between border-b border-orange-200 pb-3">
              <span className="font-medium text-slate-700">Workshop Fee</span>
              <span className="font-bold text-orange-600">₹2,999</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="font-medium text-slate-700">Starts On</span>
              <span className="font-bold text-teal-700">15 July 2026</span>
            </div>
          </div>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-orange-500" />
              <span>Hands-on AI & Robotics Projects</span>
            </div>

            <div className="flex items-center gap-3">
              <Laptop className="text-orange-500" />
              <span>100% Live Online Sessions</span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="text-orange-500" />
              <span>4 Weeks of Guided Learning</span>
            </div>

            <div className="flex items-center gap-3">
              <Award className="text-orange-500" />
              <span>Digital Certificate on Completion</span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="rounded-3xl border border-orange-100 bg-[#FFFDF7] p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-teal-700">
            Register Now
          </h3>

          <p className="mt-2 text-slate-600">
            Fill in your details and we'll get in touch.
          </p>
          {successMessage && (
              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                 {successMessage}
              </div>
            )}

            {errorMessage && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                 {errorMessage}
              </div>
            )}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <FormField
              id="name"
              label="Full Name"
              placeholder="Enter your full name"
              value={formData.name}
              error={errors.name}
              onChange={(value) =>
                setFormData({
                  ...formData,
                  name: value,
                })
              }
            />

            <FormField
              id="email"
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              error={errors.email}
              onChange={(value) =>
                setFormData({
                  ...formData,
                  email: value,
                })
              }
            />

            <FormField
              id="phone"
              label="Phone Number"
              type="tel"
              placeholder="Enter your 10-digit phone number"
              value={formData.phone}
              error={errors.phone}
              onChange={(value) =>
                setFormData({
                  ...formData,
                  phone: value,
                })
              }
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Enroll Now"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;