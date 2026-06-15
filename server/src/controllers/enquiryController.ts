import { Request, Response } from "express";
import { EnquiryBody } from "../types/enquiry";

export const submitEnquiry = (
  req: Request<{}, {}, EnquiryBody>,
  res: Response
) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({
      success: false,
      message: "All fields are required.",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  if (!/^\d{10}$/.test(phone)) {
    return res.status(400).json({
      success: false,
      message: "Phone number must contain exactly 10 digits.",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Registration submitted successfully!",
    data: {
      name,
      email,
      phone,
    },
  });
};