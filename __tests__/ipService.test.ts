import { fetchIPData } from "@/services/ipService";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("ipService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("fetchIPData", () => {
    it("should fetch IP data without specific IP", async () => {
      const mockData = {
        ip: "192.168.1.1",
        success: true,
        country: "United States",
        country_code: "US",
        city: "New York",
        postal: "10001",
        timezone: {
          utc: "-05:00",
        },
        connection: {
          isp: "Test ISP",
        },
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockData });

      const result = await fetchIPData();

      expect(mockedAxios.get).toHaveBeenCalledWith("https://ipwho.is");
      expect(result).toEqual(mockData);
    });

    it("should fetch IP data for specific IP", async () => {
      const mockData = {
        ip: "8.8.8.8",
        success: true,
        country: "United States",
        country_code: "US",
        city: "Mountain View",
        postal: "94043",
        timezone: {
          utc: "-08:00",
        },
        connection: {
          isp: "Google LLC",
        },
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockData });

      const result = await fetchIPData("8.8.8.8");

      expect(mockedAxios.get).toHaveBeenCalledWith("https://ipwho.is/8.8.8.8");
      expect(result).toEqual(mockData);
    });

    it("should handle network errors", async () => {
      const error = new Error("Network error");
      mockedAxios.get.mockRejectedValueOnce(error);

      await expect(fetchIPData()).rejects.toThrow("Network error");
    });

    it("should handle API errors", async () => {
      const error = new Error("Request failed with status code 404");
      mockedAxios.get.mockRejectedValueOnce(error);

      await expect(fetchIPData("invalid-ip")).rejects.toThrow(
        "Request failed with status code 404"
      );
    });

    it("should handle timeout errors", async () => {
      const error = new Error("timeout of 5000ms exceeded");
      mockedAxios.get.mockRejectedValueOnce(error);

      await expect(fetchIPData()).rejects.toThrow("timeout of 5000ms exceeded");
    });

    it("should handle malformed response", async () => {
      mockedAxios.get.mockResolvedValueOnce({ data: null });

      const result = await fetchIPData();
      expect(result).toBeNull();
    });
  });
});
