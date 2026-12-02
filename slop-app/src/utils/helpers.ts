// Utility helper functions

/**
 * Checks if a value is null or undefined.
 * @param value - The value to check
 * @returns true if the value is null or undefined, false otherwise
 */
export function isNullOrUndefined(value: any): boolean {
  // Check if the value is null or undefined
  if (value === null || value === undefined) {
    return true;
  } else {
    return false;
  }
}

/**
 * Safely parses a number. Returns 0 if parsing fails.
 * @param value - The value to parse
 * @returns The parsed number or 0
 */
export function safeParseNumber(value: any): number {
  try {
    // Check if value is null or undefined
    if (isNullOrUndefined(value)) {
      return 0;
    }
    // Parse the value
    const parsed = Number(value);
    // Check if the parsed value is NaN
    if (isNaN(parsed)) {
      return 0;
    }
    // Return the parsed value
    return parsed;
  } catch (error) {
    // Log the error
    console.error("Error parsing number:", error);
    // Return 0 as a fallback
    return 0;
  }
}

/**
 * Rounds a number to the nearest integer.
 * @param value - The value to round
 * @returns The rounded value
 */
export function roundNumber(value: number): number {
  // Round the number
  return Math.round(value);
}

/**
 * Deep clones an object.
 * @param obj - The object to clone
 * @returns The cloned object
 */
export function deepClone<T>(obj: T): T {
  // Use JSON to deep clone
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Formats a price as a string with a yen sign.
 * Currently unused but may be useful in the future.
 * @param value - The price
 * @returns The formatted price
 */
export function formatPrice(value: number): string {
  return "¥" + value.toLocaleString();
}
