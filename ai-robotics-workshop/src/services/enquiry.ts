import type {
  EnquiryFormData,
  EnquiryResponse,
} from "../types/enquiry";

export async function submitEnquiry(
  data: EnquiryFormData
): Promise<EnquiryResponse> {
  const response = await fetch("http://localhost:5000/api/enquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}