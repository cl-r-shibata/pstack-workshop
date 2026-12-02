// Type definitions for the cart system

// Interface representing an item in the cart
export interface ICartItem {
  // The id of the item
  id: string;
  // The name of the item
  name: string;
  // The price of the item
  price: any;
  // The quantity of the item
  quantity: any;
}

// Interface representing a customer
export interface ICustomer {
  // The id of the customer
  id: string;
  // Whether the customer is a member
  isMember?: boolean;
  // Whether the customer is a premium member
  isPremium?: boolean;
  // Whether the customer is a VIP member
  isVip?: boolean;
}

// Interface representing the result of a price calculation
export interface IPriceCalculationResult {
  // Whether the calculation was successful
  success: boolean;
  // The subtotal
  subtotal?: number;
  // The discount
  discount?: number;
  // The total
  total?: number;
  // The error message if any
  error?: string;
}

// Interface for the price calculator
export interface IPriceCalculator {
  calculate(items: ICartItem[], customer: ICustomer): IPriceCalculationResult;
}
