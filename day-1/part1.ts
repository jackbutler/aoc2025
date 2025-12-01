import { readFileSync } from 'node:fs';

const INPUT = 'input.txt'; // https://adventofcode.com/2025/day/1/input

const turns = readFileSync(INPUT, 'utf8')
  .split('\n')
  .map(line => {
    const direction = line.substring(0, 1);
    const number = parseInt(line.substring(1));
    return direction === 'R' ? number : number * -1;
  });

let currentValue = 50;
let zeroCount = 0;

turns.forEach(turn => {
  currentValue += turn;
  if (currentValue % 100 === 0) {
    zeroCount += 1;
  }
});

console.log("Part 1 answer: ", zeroCount);



