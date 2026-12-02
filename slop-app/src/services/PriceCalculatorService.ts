import {
  ICartItem,
  ICustomer,
  IPriceCalculationResult,
  IPriceCalculator,
} from "../types";
import { deepClone, isNullOrUndefined, roundNumber, safeParseNumber } from "../utils/helpers";

/**
 * Service for calculating prices.
 * This service is responsible for calculating the subtotal, discount and total of a cart.
 */
export class PriceCalculatorService implements IPriceCalculator {
  // Singleton instance
  private static instance: PriceCalculatorService;

  // The last calculated result
  public lastResult: IPriceCalculationResult | null = null;

  // Private constructor for singleton pattern
  private constructor() {}

  /**
   * Gets the singleton instance.
   * @returns The singleton instance
   */
  public static getInstance(): PriceCalculatorService {
    // Create the instance if it doesn't exist
    if (!PriceCalculatorService.instance) {
      PriceCalculatorService.instance = new PriceCalculatorService();
    }
    // Return the instance
    return PriceCalculatorService.instance;
  }

  /**
   * Calculates the price of the cart.
   * @param items - The items in the cart
   * @param customer - The customer
   * @returns The calculation result
   */
  public calculate(items: ICartItem[], customer: ICustomer): IPriceCalculationResult {
    try {
      // Validate the items
      if (isNullOrUndefined(items)) {
        return { success: false, error: "Items are required" };
      }
      // Validate the customer
      if (isNullOrUndefined(customer)) {
        return { success: false, error: "Customer is required" };
      }

      // Clone the items to avoid mutation
      const clonedItems = deepClone(items);

      // Calculate the subtotal
      const subtotal = this.calculateSubtotal(clonedItems);

      // Calculate the discount
      const discount = this.calculateDiscount(subtotal, customer);

      // Calculate the total
      const total = this.calculateTotal(subtotal, discount);

      // Create the result
      const result: IPriceCalculationResult = {
        success: true,
        subtotal: subtotal,
        discount: discount,
        total: total,
      };

      // Save the last result
      this.lastResult = result;

      // Return the result
      return result;
    } catch (error) {
      // Log the error
      console.error("Error calculating price:", error);
      // Return a failure result
      return { success: false, error: "An unexpected error occurred" };
    }
  }

  /**
   * Calculates the subtotal.
   * @param items - The items
   * @returns The subtotal
   */
  private calculateSubtotal(items: ICartItem[]): number {
    try {
      // Initialize the subtotal
      let subtotal = 0;
      // Loop through the items
      for (let i = 0; i < items.length; i++) {
        // Get the item
        const item = items[i];
        // Parse the price
        const price = safeParseNumber(item.price);
        // Parse the quantity
        const quantity = safeParseNumber(item.quantity);
        // Add to the subtotal
        subtotal = subtotal + price * quantity;
      }
      // Return the subtotal
      return subtotal;
    } catch (error) {
      // Log the error
      console.error("Error calculating subtotal:", error);
      // Return 0 as a fallback
      return 0;
    }
  }

  /**
   * Calculates the discount.
   * @param subtotal - The subtotal
   * @param customer - The customer
   * @returns The discount
   */
  private calculateDiscount(subtotal: number, customer: ICustomer): number {
    try {
      // Check if the customer is a VIP
      if (customer.isVip === true) {
        // VIP gets 20% discount
        const discount = subtotal * 0.2;
        // Round the discount
        return roundNumber(discount);
      }
      // Check if the customer is a premium member
      if (customer.isPremium === true) {
        // Premium gets 10% discount
        const discount = subtotal * 0.1;
        // Round the discount
        return roundNumber(discount);
      }
      // Check if the customer is a member
      if (customer.isMember === true) {
        // Member gets 5% discount
        const discount = subtotal * 0.05;
        // Round the discount
        return roundNumber(discount);
      }
      // No discount for non-members
      return 0;
    } catch (error) {
      // Log the error
      console.error("Error calculating discount:", error);
      // Return 0 as a fallback
      return 0;
    }
  }

  /**
   * Calculates the total.
   * @param subtotal - The subtotal
   * @param discount - The discount
   * @returns The total
   */
  private calculateTotal(subtotal: number, discount: number): number {
    try {
      // Subtract the discount from the subtotal
      const total = subtotal - discount;
      // Make sure the total is not negative
      if (total < 0) {
        return 0;
      }
      // Return the total
      return total;
    } catch (error) {
      // Log the error
      console.error("Error calculating total:", error);
      // Return 0 as a fallback
      return 0;
    }
  }
}
