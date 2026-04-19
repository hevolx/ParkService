# ParkService

A TypeScript program that combines volunteer data from Wolf Point Park and Raccoon Meadows to identify the season's top volunteers and award special badges to those with the most verified hours.

## Motivation

The Park Service inherited two parks and needed a tool to merge their volunteer records — despite the two parks tracking hours and verification differently — and rank volunteers by their contribution.

## Tech/framework used

**Built with**
- [TypeScript](https://www.typescriptlang.org/)
- Node.js

## Features

- Combines volunteer data from two parks with different data formats
- Normalizes volunteer IDs (string → number)
- Handles different verification formats (`'Yes'`/`'No'` and `true`/`false`)
- Handles different hour properties (`hours` and `time`)
- Sorts volunteers by total verified hours

## Code Example

```typescript
const combinedVolunteers = combineVolunteers([
  ...raccoonMeadowsVolunteers,
  ...wolfPointVolunteers
]);

const result = calculateHours(combinedVolunteers);
console.log(result.sort(byHours));
```

## Installation

```bash
npm install
```

## How to use?

Compile and run the program:

```bash
npx tsc
node dist/index.js
```

Output is a sorted list of volunteers with their total verified hours.

## Credits

Original project skeleton from [CodeCademy](https://www.codecademy.com/courses/learn-typescript/projects/park-service-volunteer-apprciation-program).
