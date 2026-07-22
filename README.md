# Demo App

Small JavaScript demos for learning loops and number logic.

## Requirements

- [Node.js](https://nodejs.org/) (v14 or later)

## Files

| File | Description |
|------|-------------|
| `primeno.js` | Check if a number is prime, list primes up to a limit, and find the nth prime |
| `wrongloop.js` | Example of a broken loop (missing increment) — **do not run** unless you can stop it with `Ctrl+C` |

## Usage

### Prime numbers

```bash
node primeno.js
```

Example output:

```
Prime numbers up to 50:
2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47

Is 17 prime? true
Is 18 prime? false
10th prime number: 29
```

### Wrong loop (intentional bug)

`wrongloop.js` demonstrates a common mistake: the loop counter is never incremented, so `i` stays at `0` and the loop never ends.

Fix by adding `i++` inside the loop body.
