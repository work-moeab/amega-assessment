import { AppProvider, useAppContext } from "@/context/AppContext";
import { fetchIPData } from "@/services/ipService";
import { getIPValidationError } from "@/utils/validation";
import { act, renderHook } from "@testing-library/react-native";
import axios from "axios";

// Mock axios for integration tests
jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Integration Tests", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("IP Service Integration", () => {
    it("should handle complete IP lookup flow", async () => {
      const mockIPData = {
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

      mockedAxios.get.mockResolvedValueOnce({ data: mockIPData });

      const result = await fetchIPData("8.8.8.8");

      expect(result).toEqual(mockIPData);
      expect(mockedAxios.get).toHaveBeenCalledWith("https://ipwho.is/8.8.8.8");
    });

    it("should handle IP validation and service integration", async () => {
      // Test valid IP
      const validationError = getIPValidationError("8.8.8.8");
      expect(validationError).toBeNull();

      // Mock successful API response
      const mockIPData = {
        ip: "8.8.8.8",
        success: true,
        country: "United States",
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockIPData });

      const result = await fetchIPData("8.8.8.8");
      expect(result).toEqual(mockIPData);
    });

    it("should handle invalid IP validation preventing API call", () => {
      const validationError = getIPValidationError("invalid-ip");
      expect(validationError).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );

      // API should not be called for invalid IPs
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });
  });

  describe("Context Integration", () => {
    it("should integrate IP data with context", async () => {
      const { result } = renderHook(
        () => {
          const { ipData, setIpData } = useAppContext();
          return { ipData, setIpData };
        },
        {
          wrapper: AppProvider,
        }
      );

      const mockIPData = {
        ip: "1.1.1.1",
        success: true,
        country: "Australia",
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockIPData });

      // Simulate fetching IP data
      const fetchedData = await fetchIPData("1.1.1.1");

      // Update context with fetched data
      act(() => {
        result.current.setIpData(fetchedData);
      });

      expect(result.current.ipData).toEqual(mockIPData);
    });

    it("should handle complete user flow integration", async () => {
      const { result } = renderHook(() => useAppContext(), {
        wrapper: AppProvider,
      });

      // Step 1: Validate IP input
      const ipInput = "8.8.8.8";
      const validationError = getIPValidationError(ipInput);
      expect(validationError).toBeNull();

      // Step 2: Fetch IP data
      const mockIPData = {
        ip: "8.8.8.8",
        success: true,
        country: "United States",
        city: "Mountain View",
        connection: { isp: "Google LLC" },
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockIPData });

      const fetchedData = await fetchIPData(ipInput);

      // Step 3: Update context with IP data
      act(() => {
        result.current.setIpData(fetchedData);
      });

      // Step 4: Select an image
      const mockImage = {
        id: "1",
        uri: "https://example.com/image.jpg",
        title: "Test Image",
      };

      act(() => {
        result.current.setSelectedImage(mockImage);
      });

      // Verify complete state
      expect(result.current.ipData).toEqual(mockIPData);
      expect(result.current.selectedImage).toEqual(mockImage);
    });
  });

  describe("Error Handling Integration", () => {
    it("should handle validation errors before API calls", () => {
      const invalidIPs = ["256.1.1.1", "not-an-ip", "192.168.1"];

      invalidIPs.forEach((ip) => {
        const error = getIPValidationError(ip);
        expect(error).toBeTruthy();
        expect(error).toContain("valid IP address");
      });

      // Test empty string separately
      const emptyError = getIPValidationError("");
      expect(emptyError).toBe("IP address is required");
    });
  });

  describe("Performance Integration", () => {
    it("should handle concurrent API calls", async () => {
      const mockData1 = { ip: "1.1.1.1", success: true };
      const mockData2 = { ip: "2.2.2.2", success: true };

      mockedAxios.get
        .mockResolvedValueOnce({ data: mockData1 })
        .mockResolvedValueOnce({ data: mockData2 });

      // Make concurrent calls
      const [result1, result2] = await Promise.all([
        fetchIPData("1.1.1.1"),
        fetchIPData("2.2.2.2"),
      ]);

      expect(result1).toEqual(mockData1);
      expect(result2).toEqual(mockData2);
      expect(mockedAxios.get).toHaveBeenCalledTimes(2);
    });
  });
});
