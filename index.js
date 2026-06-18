"use strict";
function isPrime(n) {
    if (n <= 1)
        return false;
    if (n <= 3)
        return true;
    if (n % 2 === 0 || n % 3 === 0)
        return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0)
            return false;
    }
    return true;
}
const input = 30;
const num = Number(input);
if (input === undefined || Number.isNaN(num)) {
    console.log('Usage: ts-node index.ts <number>');
}
else {
    console.log(`${num} is ${isPrime(num) ? 'a prime number' : 'not a prime number'}.`);
}
