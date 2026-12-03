/**
 * 1. Math & Conditionals
 * Given two integers, return their product (multiplication),
 * unless the first number is negative, then return their sum instead.
 *
 * @param {number} a - First number.
 * @param {number} b - Second number.
 * @returns {number} The product, or sum if a is negative.
 *
 * @example
 * multiplyOrAdd(3, 4); // 12
 * @example
 * multiplyOrAdd(-2, 5); // 3
 * @example
 * multiplyOrAdd(0, 6); // 0
 */
export function multiplyOrAdd(a, b) {
  /* TODO */
}

/**
 * 2. Absolute Value (Math.abs)
 * Given two numbers, return true if they are within 5 of each other
 * (inclusive). Otherwise return false.
 *
 * @param {number} num1 - First number.
 * @param {number} num2 - Second number.
 * @returns {boolean} Whether the two numbers are within 5 of each other.
 *
 * @example
 * isWithinFive(10, 14); // true
 * @example
 * isWithinFive(20, 15); // true
 * @example
 * isWithinFive(5, 12); // false
 */
export function isWithinFive(num1, num2) {
  /* TODO */
}

/**
 * 3. Remainder Operator (%)
 * Return true if the given non-negative number is a multiple of 4
 * OR a multiple of 7, but NOT both.
 *
 * @param {number} n - Non-negative number to check.
 * @returns {boolean} True if multiple of 4 or 7 exclusively.
 *
 * @example
 * isExclusiveMultiple47(8); // true
 * @example
 * isExclusiveMultiple47(14); // true
 * @example
 * isExclusiveMultiple47(28); // false
 */
export function isExclusiveMultiple47(n) {
  /* TODO */
}

/**
 * 4. Remainder Operator (% 10)
 * Given three positive numbers, return true if at least two of them
 * share the same last digit.
 *
 * @param {number} a - First positive number.
 * @param {number} b - Second positive number.
 * @param {number} c - Third positive number.
 * @returns {boolean} Whether any two numbers share a last digit.
 *
 * @example
 * twoShareLastDigit(12, 25, 32); // true
 * @example
 * twoShareLastDigit(10, 21, 32); // false
 * @example
 * twoShareLastDigit(7, 17, 27); // true
 */
export function twoShareLastDigit(a, b, c) {
  /* TODO */
}

/**
 * 5. Compound Logical Operators (&& / ||)
 * A greenhouse alarm goes off if the temperature drops below 50
 * OR rises above 90, ONLY when the backup heater is off.
 * If the backup heater is on, the alarm never goes off.
 *
 * @param {number} temp - Current greenhouse temperature.
 * @param {boolean} heaterOn - True if the backup heater is running.
 * @returns {boolean} True if the alarm should trigger.
 *
 * @example
 * triggerGreenhouseAlarm(45, false); // true
 * @example
 * triggerGreenhouseAlarm(45, true); // false
 * @example
 * triggerGreenhouseAlarm(72, false); // false
 */
export function triggerGreenhouseAlarm(temp, heaterOn) {
  /* TODO */
}

/**
 * 6. String Concatenation
 * Given an HTML tag name and a word, wrap the word inside opening and
 * closing tags (e.g., "<tag>word</tag>").
 *
 * @param {string} tag - The HTML tag name without brackets.
 * @param {string} word - The text to wrap inside the tags.
 * @returns {string} The formatted HTML string.
 *
 * @example
 * makeHtmlTag("i", "Hello"); // "<i>Hello</i>"
 * @example
 * makeHtmlTag("h1", "Welcome"); // "<h1>Welcome</h1>"
 * @example
 * makeHtmlTag("span", ""); // "<span></span>"
 */
export function makeHtmlTag(tag, word) {
  /* TODO */
}

/**
 * 7. String .length Comparison
 * Given two strings, return whichever string is longer.
 * If both strings have the exact same length, return "tie".
 *
 * @param {string} str1 - First string.
 * @param {string} str2 - Second string.
 * @returns {string} The longer string, or "tie" if equal length.
 *
 * @example
 * getLongerWord("cat", "elephant"); // "elephant"
 * @example
 * getLongerWord("code", "test"); // "tie"
 * @example
 * getLongerWord("javascript", "js"); // "javascript"
 */
export function getLongerWord(str1, str2) {
  /* TODO */
}

/**
 * 8. Condition Ordering (Veto Rule First)
 * You are trying to catch a flight.
 * - Normally, if you arrive 60 or more minutes early, you board (2).
 * - With the exception that if you forgot your ID, you cannot board (0).
 * - Otherwise (less than 60 minutes early with your ID), you are on standby (1).
 *
 * @param {number} minutesEarly - Minutes before departure.
 * @param {boolean} hasID - True if you have your valid ID.
 * @returns {number} 0 for cannot board, 1 for standby, 2 for board.
 *
 * @example
 * flightStatus(75, true); // 2
 * @example
 * flightStatus(90, false); // 0
 * @example
 * flightStatus(30, true); // 1
 */
export function flightStatus(minutesEarly, hasID) {
  /* TODO */
}

/**
 * 9. Default True with Exceptions
 * A smart coffee maker brews automatically at 7 AM, except:
 * - On weekends, it only brews if guest mode is turned on.
 * - If the water tank is empty, it never brews at all.
 *
 * @param {boolean} isWeekend - True if it is Saturday or Sunday.
 * @param {boolean} isGuestMode - True if guest mode is enabled.
 * @param {boolean} isWaterEmpty - True if the water reservoir is empty.
 * @returns {boolean} True if the coffee maker should brew.
 *
 * @example
 * shouldBrewCoffee(false, false, false); // true
 * @example
 * shouldBrewCoffee(true, false, false); // false
 * @example
 * shouldBrewCoffee(true, true, false); // true
 */
export function shouldBrewCoffee(isWeekend, isGuestMode, isWaterEmpty) {
  /* TODO */
}

/**
 * 10. Multi-Rule Priority Ordering
 * Calculate a library late fee based on days overdue:
 * - If the book is returned on time (0 or fewer days overdue), fee is 0.
 * - If the user is a student, late fees are completely waived (0) unless
 *   the book is more than 30 days overdue, in which case the fee is 10.
 * - For non-students, 1 to 7 days overdue is 2, and over 7 days is 5.
 *
 * @param {number} daysOverdue - Number of days past the due date.
 * @param {boolean} isStudent - True if the borrower is a student.
 * @returns {number} The total late fee owed.
 *
 * @example
 * calculateLateFee(0, false); // 0
 * @example
 * calculateLateFee(15, true); // 0
 * @example
 * calculateLateFee(35, true); // 10
 */
export function calculateLateFee(daysOverdue, isStudent) {
  /* TODO */
}
