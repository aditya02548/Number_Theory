
// Generates factors of all numbers in [m, n] (inclusive).

function generateFactors(m, n) {
  const factorsArray = [];

  for (let i = m; i <= n; i++) {
    const factors = [];

    for (let j = 1; j <= i; j++) {
      if (i % j === 0) {
        factors.push(j);
      }
    }

    factorsArray.push({
      number: i,
      factors: factors
    });
  }

  return factorsArray;
}

export default generateFactors;
