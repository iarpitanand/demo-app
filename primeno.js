function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function generatePrimes(limit) {
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (isPrime(i)) primes.push(i);
  }
  return primes;
}

function getNthPrime(n) {
  if (n < 1) throw new Error("n must be at least 1");

  let count = 0;
  let candidate = 2;

  while (count < n) {
    if (isPrime(candidate)) count++;
    if (count < n) candidate++;
  }

  return candidate;
}

// Demo
const limit = 50;
const primes = generatePrimes(limit);

console.log(`Prime numbers up to ${limit}:`);
console.log(primes.join(", "));

console.log("\nIs 17 prime?", isPrime(17));
console.log("Is 18 prime?", isPrime(18));
console.log("10th prime number:", getNthPrime(10));
