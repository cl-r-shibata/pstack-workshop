import { ICartItem, ICustomer, IPriceCalculationResult, IPriceCalculator } from "../types";
import { PriceCalculatorService } from "../services/PriceCalculatorService";

/**
 * Adapter for the price calculator.
 * This adapter allows us to swap out the price calculator implementation in the future.
 */
export class PriceCalculatorAdapter implements IPriceCalculator {
  // The underlying calculator
  private calculator: IPriceCalculator;

  constructor(calculator?: IPriceCalculator) {
    // Use the provided calculator or the default one
    this.calculator = calculator || PriceCalculatorService.getInstance();
  }

  /**
   * Calculates the price by delegating to the underlying calculator.
   * @param items - The items
   * @param customer - The customer
   * @returns The calculation result
   */
  public calculate(items: ICartItem[], customer: ICustomer): IPriceCalculationResult {
    // Delegate to the underlying calculator
    return this.calculator.calculate(items, customer);
  }
}
