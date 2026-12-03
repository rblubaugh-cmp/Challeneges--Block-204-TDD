import { describe, it, expect } from "vitest";
import {
  multiplyOrAdd,
  isWithinFive,
  isExclusiveMultiple47,
  twoShareLastDigit,
  triggerGreenhouseAlarm,
  makeHtmlTag,
  getLongerWord,
  flightStatus,
  shouldBrewCoffee,
  calculateLateFee,
} from "./index.js";

describe("1. multiplyOrAdd", () => {
  it("multiplies two positive numbers", () => {
    expect(multiplyOrAdd(3, 4)).toBe(12);
  });

  it("adds when the first number is negative", () => {
    expect(multiplyOrAdd(-2, 5)).toBe(3);
    expect(multiplyOrAdd(-4, -6)).toBe(-10);
  });

  it("multiplies when the first number is zero or positive and second is negative", () => {
    expect(multiplyOrAdd(0, 6)).toBe(0);
    expect(multiplyOrAdd(4, -3)).toBe(-12);
  });
});

describe("2. isWithinFive", () => {
  it("returns true when numbers are within 5 (inclusive)", () => {
    expect(isWithinFive(10, 14)).toBe(true);
    expect(isWithinFive(20, 15)).toBe(true);
    expect(isWithinFive(7, 7)).toBe(true);
    expect(isWithinFive(-2, 3)).toBe(true);
  });

  it("returns false when numbers are more than 5 apart", () => {
    expect(isWithinFive(5, 12)).toBe(false);
    expect(isWithinFive(100, 94)).toBe(false);
  });
});

describe("3. isExclusiveMultiple47", () => {
  it("returns true for multiples of 4 only", () => {
    expect(isExclusiveMultiple47(4)).toBe(true);
    expect(isExclusiveMultiple47(8)).toBe(true);
    expect(isExclusiveMultiple47(16)).toBe(true);
  });

  it("returns true for multiples of 7 only", () => {
    expect(isExclusiveMultiple47(7)).toBe(true);
    expect(isExclusiveMultiple47(14)).toBe(true);
    expect(isExclusiveMultiple47(21)).toBe(true);
  });

  it("returns false for multiples of both 4 and 7, or neither", () => {
    expect(isExclusiveMultiple47(28)).toBe(false);
    expect(isExclusiveMultiple47(0)).toBe(false);
    expect(isExclusiveMultiple47(5)).toBe(false);
    expect(isExclusiveMultiple47(15)).toBe(false);
  });
});

describe("4. twoShareLastDigit", () => {
  it("returns true when at least two numbers share a last digit", () => {
    expect(twoShareLastDigit(12, 25, 32)).toBe(true);
    expect(twoShareLastDigit(19, 29, 30)).toBe(true);
    expect(twoShareLastDigit(5, 14, 24)).toBe(true);
    expect(twoShareLastDigit(7, 17, 27)).toBe(true);
  });

  it("returns false when all three last digits are different", () => {
    expect(twoShareLastDigit(10, 21, 32)).toBe(false);
    expect(twoShareLastDigit(1, 2, 3)).toBe(false);
  });
});

describe("5. triggerGreenhouseAlarm", () => {
  it("triggers when temperature is out of range and heater is off", () => {
    expect(triggerGreenhouseAlarm(45, false)).toBe(true);
    expect(triggerGreenhouseAlarm(95, false)).toBe(true);
  });

  it("does not trigger when temperature is safe (50 to 90 inclusive)", () => {
    expect(triggerGreenhouseAlarm(50, false)).toBe(false);
    expect(triggerGreenhouseAlarm(72, false)).toBe(false);
    expect(triggerGreenhouseAlarm(90, false)).toBe(false);
  });

  it("never triggers when the backup heater is on", () => {
    expect(triggerGreenhouseAlarm(45, true)).toBe(false);
    expect(triggerGreenhouseAlarm(95, true)).toBe(false);
    expect(triggerGreenhouseAlarm(70, true)).toBe(false);
  });
});

describe("6. makeHtmlTag", () => {
  it("wraps the word in opening and closing HTML tags", () => {
    expect(makeHtmlTag("i", "Hello")).toBe("<i>Hello</i>");
    expect(makeHtmlTag("h1", "Welcome")).toBe("<h1>Welcome</h1>");
    expect(makeHtmlTag("p", "Cohort 2026")).toBe("<p>Cohort 2026</p>");
  });

  it("handles empty strings cleanly", () => {
    expect(makeHtmlTag("span", "")).toBe("<span></span>");
  });
});

describe("7. getLongerWord", () => {
  it("returns whichever string has more characters", () => {
    expect(getLongerWord("cat", "elephant")).toBe("elephant");
    expect(getLongerWord("javascript", "js")).toBe("javascript");
  });

  it('returns "tie" when both strings have the exact same length', () => {
    expect(getLongerWord("code", "test")).toBe("tie");
    expect(getLongerWord("", "")).toBe("tie");
  });
});

describe("8. flightStatus", () => {
  it("returns 2 (board) when 60+ minutes early with valid ID", () => {
    expect(flightStatus(75, true)).toBe(2);
    expect(flightStatus(60, true)).toBe(2);
  });

  it("returns 0 (cannot board) whenever ID is missing, even if early", () => {
    expect(flightStatus(90, false)).toBe(0);
    expect(flightStatus(60, false)).toBe(0);
    expect(flightStatus(15, false)).toBe(0);
  });

  it("returns 1 (standby) when less than 60 minutes early with valid ID", () => {
    expect(flightStatus(59, true)).toBe(1);
    expect(flightStatus(30, true)).toBe(1);
  });
});

describe("9. shouldBrewCoffee", () => {
  it("brews normally on weekdays when water is available", () => {
    expect(shouldBrewCoffee(false, false, false)).toBe(true);
    expect(shouldBrewCoffee(false, true, false)).toBe(true);
  });

  it("only brews on weekends if guest mode is on", () => {
    expect(shouldBrewCoffee(true, false, false)).toBe(false);
    expect(shouldBrewCoffee(true, true, false)).toBe(true);
  });

  it("never brews when the water tank is empty", () => {
    expect(shouldBrewCoffee(false, false, true)).toBe(false);
    expect(shouldBrewCoffee(true, true, true)).toBe(false);
  });
});

describe("10. calculateLateFee", () => {
  it("returns 0 when returned on time or early", () => {
    expect(calculateLateFee(0, false)).toBe(0);
    expect(calculateLateFee(-2, true)).toBe(0);
  });

  it("waives fees for students unless over 30 days overdue", () => {
    expect(calculateLateFee(5, true)).toBe(0);
    expect(calculateLateFee(30, true)).toBe(0);
    expect(calculateLateFee(31, true)).toBe(10);
    expect(calculateLateFee(45, true)).toBe(10);
  });

  it("charges non-students 2 for 1-7 days overdue and 5 for over 7 days", () => {
    expect(calculateLateFee(1, false)).toBe(2);
    expect(calculateLateFee(7, false)).toBe(2);
    expect(calculateLateFee(8, false)).toBe(5);
    expect(calculateLateFee(35, false)).toBe(5);
  });
});
