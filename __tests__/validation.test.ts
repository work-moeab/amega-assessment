import {
  getIPValidationError,
  isValidIP,
  isValidIPv4,
  isValidIPv6,
} from "@/utils/validation";

describe("validation utilities", () => {
  describe("isValidIPv4", () => {
    it("should validate correct IPv4 addresses", () => {
      expect(isValidIPv4("192.168.1.1")).toBe(true);
      expect(isValidIPv4("8.8.8.8")).toBe(true);
      expect(isValidIPv4("127.0.0.1")).toBe(true);
      expect(isValidIPv4("255.255.255.255")).toBe(true);
      expect(isValidIPv4("0.0.0.0")).toBe(true);
    });

    it("should reject invalid IPv4 addresses", () => {
      expect(isValidIPv4("256.1.1.1")).toBe(false);
      expect(isValidIPv4("192.168.1")).toBe(false);
      expect(isValidIPv4("192.168.1.1.1")).toBe(false);
      expect(isValidIPv4("192.168.1.1.")).toBe(false);
      expect(isValidIPv4(".192.168.1.1")).toBe(false);
      expect(isValidIPv4("192.168.1.abc")).toBe(false);
      expect(isValidIPv4("")).toBe(false);
      expect(isValidIPv4("192.168.1.-1")).toBe(false);
    });

    it("should handle whitespace correctly", () => {
      expect(isValidIPv4(" 192.168.1.1 ")).toBe(true);
      expect(isValidIPv4("\t8.8.8.8\n")).toBe(true);
    });
  });

  describe("isValidIPv6", () => {
    it("should validate correct IPv6 addresses", () => {
      expect(isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334")).toBe(true);
      expect(isValidIPv6("2001:db8:85a3:0:0:8a2e:370:7334")).toBe(true);
      expect(isValidIPv6("2001:db8:85a3::8a2e:370:7334")).toBe(true);
      expect(isValidIPv6("::1")).toBe(true);
      expect(isValidIPv6("::")).toBe(true);
      expect(isValidIPv6("2001:db8::")).toBe(true);
    });

    it("should reject invalid IPv6 addresses", () => {
      expect(isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334:1234")).toBe(
        false
      );
      expect(isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370")).toBe(false);
      expect(isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:733g")).toBe(
        false
      );
      expect(isValidIPv6("192.168.1.1")).toBe(false);
      expect(isValidIPv6("")).toBe(false);
    });

    it("should handle whitespace correctly", () => {
      expect(isValidIPv6(" 2001:db8::1 ")).toBe(true);
      expect(isValidIPv6("\t::1\n")).toBe(true);
    });
  });

  describe("isValidIP", () => {
    it("should validate both IPv4 and IPv6 addresses", () => {
      expect(isValidIP("192.168.1.1")).toBe(true);
      expect(isValidIP("8.8.8.8")).toBe(true);
      expect(isValidIP("2001:db8::1")).toBe(true);
      expect(isValidIP("::1")).toBe(true);
    });

    it("should reject invalid IP addresses", () => {
      expect(isValidIP("256.1.1.1")).toBe(false);
      expect(isValidIP("2001:db8::12345")).toBe(false);
      expect(isValidIP("not-an-ip")).toBe(false);
      expect(isValidIP("")).toBe(false);
      expect(isValidIP("192.168.1")).toBe(false);
    });
  });

  describe("getIPValidationError", () => {
    it("should return null for valid IP addresses", () => {
      expect(getIPValidationError("192.168.1.1")).toBeNull();
      expect(getIPValidationError("8.8.8.8")).toBeNull();
      expect(getIPValidationError("2001:db8::1")).toBeNull();
      expect(getIPValidationError("::1")).toBeNull();
    });

    it("should return error message for empty input", () => {
      expect(getIPValidationError("")).toBe("IP address is required");
      expect(getIPValidationError("   ")).toBe("IP address is required");
      expect(getIPValidationError("\t\n")).toBe("IP address is required");
    });

    it("should return error message for invalid IP addresses", () => {
      expect(getIPValidationError("256.1.1.1")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
      expect(getIPValidationError("192.168.1")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
      expect(getIPValidationError("not-an-ip")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
      expect(getIPValidationError("2001:db8::12345")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
    });

    it("should handle edge cases", () => {
      expect(getIPValidationError("192.168.1.1.1")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
      expect(getIPValidationError("192.168.1.abc")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
      expect(getIPValidationError("192.168.1.-1")).toBe(
        "Please enter a valid IP address (IPv4 or IPv6)"
      );
    });

    it("should handle whitespace correctly", () => {
      expect(getIPValidationError(" 192.168.1.1 ")).toBeNull();
      expect(getIPValidationError("\t8.8.8.8\n")).toBeNull();
      expect(getIPValidationError(" 2001:db8::1 ")).toBeNull();
    });
  });

  describe("edge cases and boundary testing", () => {
    it("should handle IPv4 boundary values", () => {
      // Min and max valid IPv4
      expect(isValidIPv4("0.0.0.0")).toBe(true);
      expect(isValidIPv4("255.255.255.255")).toBe(true);
      expect(getIPValidationError("0.0.0.0")).toBeNull();
      expect(getIPValidationError("255.255.255.255")).toBeNull();

      // Boundary invalid IPv4
      expect(isValidIPv4("256.0.0.0")).toBe(false);
      expect(isValidIPv4("0.256.0.0")).toBe(false);
      expect(isValidIPv4("0.0.256.0")).toBe(false);
      expect(isValidIPv4("0.0.0.256")).toBe(false);
    });

    it("should handle IPv4 format variations", () => {
      // Single digit octets and leading zeros
      expect(isValidIPv4("1.2.3.4")).toBe(true);
      expect(isValidIPv4("10.20.30.40")).toBe(true);
      expect(isValidIPv4("192.168.001.001")).toBe(true);
      expect(isValidIPv4("010.010.010.010")).toBe(true);
    });
  });
});
