import { describe, it, expect } from "vitest";

import {
  getDiscountedPrice,
  getDiscountAmount,
  formatPrice,
} from "./priceUtils";

describe("getDiscountedPrice", () => {
  it("should calculate price after discount", () => {
    // Arrange
    const price = 100;
    const discount = 20;

    // Act
    const result = getDiscountedPrice(price, discount);

    // Assert
    expect(result).toBe(80);
  });

  it("should return original price when discount is zero", () => {
    expect(getDiscountedPrice(100, 0)).toBe(100);
  });

  it("should return zero when discount is 100 percent", () => {
    expect(getDiscountedPrice(100, 100)).toBe(0);
  });

  it("should return zero when price is zero", () => {
    expect(getDiscountedPrice(0, 20)).toBe(0);
  });

  it("should calculate discount for decimal prices", () => {
    expect(getDiscountedPrice(19.99, 10)).toBe(17.99);
  });

  it("should calculate decimal discount percentage", () => {
    expect(getDiscountedPrice(200, 12.5)).toBe(175);
  });

  it("should round final price to two decimal places", () => {
    expect(getDiscountedPrice(99.99, 15)).toBe(84.99);
  });
});

describe("getDiscountAmount", () => {
  it("should calculate discount amount", () => {
    expect(getDiscountAmount(100, 20)).toBe(20);
  });

  it("should return zero when there is no discount", () => {
    expect(getDiscountAmount(100, 0)).toBe(0);
  });

  it("should return full price for 100 percent discount", () => {
    expect(getDiscountAmount(100, 100)).toBe(100);
  });

  it("should calculate discount amount for decimal prices", () => {
    expect(getDiscountAmount(19.99, 10)).toBe(2);
  });

  it("should return zero when price is zero", () => {
    expect(getDiscountAmount(0, 50)).toBe(0);
  });

  it("should round discount amount correctly", () => {
    expect(getDiscountAmount(99.99, 15)).toBe(15);
  });
});

describe("formatPrice", () => {
  it("should format integer price", () => {
    expect(formatPrice(100)).toBe("$100.00");
  });

  it("should format decimal price", () => {
    expect(formatPrice(19.99)).toBe("$19.99");
  });

  it("should format zero price", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("should add missing decimal zero", () => {
    expect(formatPrice(10.5)).toBe("$10.50");
  });

  it("should round price to two decimal places", () => {
    expect(formatPrice(19.999)).toBe("$20.00");
  });
});
