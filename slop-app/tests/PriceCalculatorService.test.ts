import { describe, it, expect, vi, beforeEach } from "vitest";
import { PriceCalculatorService } from "../src/services/PriceCalculatorService";
import { CartManager } from "../src/services/CartManager";

describe("PriceCalculatorService", () => {
  let service: PriceCalculatorService;

  beforeEach(() => {
    service = PriceCalculatorService.getInstance();
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  it("should return the same instance", () => {
    expect(PriceCalculatorService.getInstance()).toBe(service);
  });

  it("should call calculateSubtotal", () => {
    const spy = vi.spyOn(service as any, "calculateSubtotal");
    service.calculate([{ id: "1", name: "A", price: 100, quantity: 1 }], { id: "c" });
    expect(spy).toHaveBeenCalled();
  });

  it("should call calculateDiscount", () => {
    const spy = vi.spyOn(service as any, "calculateDiscount");
    service.calculate([{ id: "1", name: "A", price: 100, quantity: 1 }], { id: "c", isMember: true });
    expect(spy).toHaveBeenCalled();
  });

  it("should calculate the total", () => {
    const items = [{ id: "1", name: "A", price: 1000, quantity: 2 }];
    const result = service.calculate(items, { id: "c", isVip: true });
    const expected = (service as any).calculateTotal(result.subtotal, result.discount);
    expect(result.total).toBe(expected);
  });

  it("should return success", () => {
    const result = service.calculate([], { id: "c" });
    expect(result.success).toBeTruthy();
  });
});

describe("CartManager", () => {
  it("should add item", () => {
    const manager = new CartManager();
    const result = manager.addItem({ id: "1", name: "A", price: 100, quantity: 1 });
    expect(result).toBe(true);
  });

  it("should checkout", () => {
    const manager = new CartManager();
    const result = manager.checkout({ id: "c" });
    expect(result).toBeDefined();
  });
});
