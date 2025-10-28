import { IPData } from "@/types";
import axios from "axios";

const IP_API_BASE_URL = "https://ipwho.is";

export const fetchIPData = async (ip?: string): Promise<IPData> => {
  try {
    const url = ip ? `${IP_API_BASE_URL}/${ip}` : IP_API_BASE_URL;
    const response = await axios.get<IPData>(url);
    return response.data;
  } catch (error) {
    console.error("Error fetching IP data:", error);
    throw error;
  }
};
