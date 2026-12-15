// trying to find the possible patterns in the factors of two numbers

import generateFactors from './factors.js';

console.log(generateFactors(1, 100));


// function findCommonFactors(num1, num2) {
//   const factorsNum1 = generateFactors(num1, num1)[0].factors;
//   const factorsNum2 = generateFactors(num2, num2)[0].factors;
//   const commonFactors = factorsNum1.filter(factor => factorsNum2.includes(factor));
//   return commonFactors;
// }

// console.log(findCommonFactors(12, 18)); 