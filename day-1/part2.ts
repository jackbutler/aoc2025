import { readFileSync } from 'node:fs';

const INPUT = 'input.txt'; // https://adventofcode.com/2025/day/1/input

const turns = readFileSync(INPUT, 'utf8')
  .split('\n')
  .filter(line => line !== "")
  .map(line => {
    const direction = line.substring(0, 1);
    const number = parseInt(line.substring(1));
    return direction === 'R' ? number : number * -1;
  });

let zeroCount = 0;

turns.reduce((currentPosition, stepsToTake) => {
  const newPosition = currentPosition + stepsToTake;

  // Deal with double counting if landing on a multiple of 100 after a negative turn,
  // or starting on a multiple of 100 and on a positive turn
  const correction =
    (stepsToTake > 0 && currentPosition % 100 === 0)
    || (stepsToTake < 0 && newPosition % 100 === 0)
      ? -1
      : 0;

  const startingHundreds = Math.ceil(currentPosition / 100);
  const endingHundreds = Math.ceil(newPosition / 100);

  if (newPosition % 100 === 0) {
    zeroCount += 1;
  }

  const passedZeroPositionCount = Math.abs(endingHundreds - startingHundreds) + correction;

  zeroCount += passedZeroPositionCount;
  return newPosition;
}, 50);

console.log('Part 2 answer: ', zeroCount);



