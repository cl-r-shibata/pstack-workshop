import { ICartItem, ICustomer, IPriceCalculationResult } from "../types";
import { PriceCalculatorAdapter } from "../adapters/PriceCalculatorAdapter";
import { isNullOrUndefined } from "../utils/helpers";

// Global cart state
let globalCartItems: ICartItem[] = [];

/**
 * Manager for the cart.
 * This class manages the cart items and calculates the price.
 */
export class CartManager {
  // The price calculator adapter
  private adapter: PriceCalculatorAdapter;

  constructor() {
    // Initialize the adapter
    this.adapter = new PriceCalculatorAdapter();
  }

  /**
   * Adds an item to the cart.
   * @param item - The item to add
   * @returns true if the item was added, false otherwise
   */
  public addItem(item: ICartItem): boolean {
    try {
      // Validate the item
      if (isNullOrUndefined(item)) {
        console.warn("Item is null or undefined");
        return false;
      }
      // Check if the item already exists
      const existingItem = globalCartItems.find((i) => i.id === item.id);
      if (existingItem) {
        // Update the quantity
        existingItem.quantity = existingItem.quantity + item.quantity;
      } else {
        // Add the item
        globalCartItems.push(item);
      }
      // Return success
      return true;
    } catch (error) {
      // Log the error
      console.error("Error adding item:", error);
      // Return failure
      return false;
    }
  }

  /**
   * Gets the items in the cart.
   * @returns The items
   */
  public getItems(): ICartItem[] {
    // Return the items
    return globalCartItems;
  }

  /**
   * Clears the cart.
   */
  public clear(): void {
    // Clear the items
    globalCartItems = [];
  }

  /**
   * Calculates the price of the cart.
   * @param customer - The customer
   * @returns The calculation result
   */
  public checkout(customer: ICustomer): IPriceCalculationResult {
    // Calculate the price using the adapter
    return this.adapter.calculate(globalCartItems, customer);
  }
}
