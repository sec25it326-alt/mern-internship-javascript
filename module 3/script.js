// Task 1: Calculate area and perimeter of a rectangle
const rectLength = 18;
const rectBreadth = 11;
const rectArea = rectLength * rectBreadth;
const rectPerimeter = 2 * (rectLength + rectBreadth);
console.log(`Rectangle (${rectLength}x${rectBreadth}) -> Area: ${rectArea}, Perimeter: ${rectPerimeter}`);

// Task 2: Check whether a number is even using %
const testValue = 64;
const checkEven = testValue % 2 === 0;
console.log(`Is ${testValue} even?:`, checkEven);

// Task 3: Convert temperature from Celsius to Fahrenheit
const tempCelsius = 27;
const tempFahrenheit = (tempCelsius * 9) / 5 + 32;
console.log(`${tempCelsius}°C = ${tempFahrenheit}°F`);