// this module generates the factors of all numbers in the range [m, n] (inclusive). It returns an array of objects, each containing a number and its corresponding factors.


function generateFactors(m, n) {
  if (!Number.isSafeInteger(m) || !Number.isSafeInteger(n) || m < 1 || n < m) {
    throw new RangeError("m and n must be positive safe integers with m <= n");
  }

  const results = [];

  for (let number = m; number <= n; number += 1) {
    const smallerFactors = [];
    const largerFactors = [];

    for (let divisor = 1; divisor <= number / divisor; divisor += 1) {
      if (number % divisor === 0) {
        smallerFactors.push(divisor);
        const pairedDivisor = number / divisor;
        if (pairedDivisor !== divisor) {
          largerFactors.push(pairedDivisor);
        }
      }
    }

    results.push({
      number,
      factors: smallerFactors.concat(largerFactors.reverse()),
    });
  }

  return results;
}

module.exports = { generateFactors };