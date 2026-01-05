import axios from "axios";
import { OCRResponse } from "@/types/api";

const API_URL = "/api";


export const api = {
  extractKTP: async (file: File): Promise<OCRResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post<OCRResponse>(
        `${API_URL}/extract`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Failed to extract KTP data");
      }
      throw error;
    }
  },

  extractNPWP: async (file: File): Promise<OCRResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post<OCRResponse>(
        `${API_URL}/extract-npwp`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Failed to extract NPWP data");
      }
      throw error;
    }
  },
};
