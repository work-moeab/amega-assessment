/**
 * Validates IP address format (IPv4)
 * @param ip - IP address string to validate
 * @returns boolean indicating if IP is valid
 */
export const isValidIPv4 = (ip: string): boolean => {
  const ipv4Regex =
    /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  return ipv4Regex.test(ip.trim());
};

/**
 * Validates IP address format (IPv6)
 * @param ip - IP address string to validate
 * @returns boolean indicating if IP is valid
 */
export const isValidIPv6 = (ip: string): boolean => {
  const trimmedIp = ip.trim();

  // Empty string is invalid
  if (!trimmedIp) {
    return false;
  }

  // Special cases
  if (trimmedIp === "::1" || trimmedIp === "::") {
    return true;
  }

  // Check if it contains colons and valid hex characters
  const hasColons = trimmedIp.includes(":");
  const hasValidChars = /^[0-9a-fA-F:]+$/.test(trimmedIp);

  // Basic length check (IPv6 can be 3-39 characters)
  const isValidLength = trimmedIp.length >= 3 && trimmedIp.length <= 39;

  // Count colons - should be between 2 and 7 for valid IPv6
  const colonCount = (trimmedIp.match(/:/g) || []).length;
  const hasValidColonCount = colonCount >= 2 && colonCount <= 7;

  // Additional validation: check for invalid patterns
  const groups = trimmedIp.split(":");

  // Reject if any group has more than 4 characters
  const hasInvalidGroupLength = groups.some((group) => group.length > 4);

  // Reject if it contains invalid characters (already checked above but double-check)
  const hasInvalidChars = !/^[0-9a-fA-F:]+$/.test(trimmedIp);

  // Check for compression (::) - should only appear once
  const compressionCount = (trimmedIp.match(/::/g) || []).length;
  const hasValidCompression = compressionCount <= 1;

  // For non-compressed IPv6: should have exactly 7 colons and 8 groups
  // For compressed IPv6: should have fewer than 7 colons and groups
  const hasCompression = trimmedIp.includes("::");
  let hasValidStructure = false;

  if (hasCompression) {
    // Compressed IPv6: groups should be <= 8 and colons should be <= 7
    hasValidStructure = groups.length <= 8 && colonCount <= 7;
  } else {
    // Non-compressed IPv6: should have exactly 7 colons and 8 groups
    hasValidStructure = colonCount === 7 && groups.length === 8;
  }

  return (
    hasColons &&
    hasValidChars &&
    isValidLength &&
    hasValidColonCount &&
    !hasInvalidGroupLength &&
    !hasInvalidChars &&
    hasValidCompression &&
    hasValidStructure
  );
};

/**
 * Validates any IP address format (IPv4 or IPv6)
 * @param ip - IP address string to validate
 * @returns boolean indicating if IP is valid
 */
export const isValidIP = (ip: string): boolean => {
  return isValidIPv4(ip) || isValidIPv6(ip);
};

/**
 * Gets validation error message for IP address
 * @param ip - IP address string to validate
 * @returns error message or null if valid
 */
export const getIPValidationError = (ip: string): string | null => {
  if (!ip.trim()) {
    return "IP address is required";
  }

  if (!isValidIP(ip)) {
    return "Please enter a valid IP address (IPv4 or IPv6)";
  }

  return null;
};
