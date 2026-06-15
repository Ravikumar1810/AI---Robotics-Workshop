import type {
  EnquiryFormData,
  EnquiryResponse,
} from "../types/enquiry";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function submitEnquiry(
  data: EnquiryFormData
): Promise<EnquiryResponse> {
  const response = await fetch(`${API_BASE_URL}/api/enquiry`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to submit enquiry.");
  }

  return result;
}