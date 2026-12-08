import { mkdirSync, writeFileSync } from "node:fs";

const predictedLow = 57.4;
const weekAgoPrice = 73.53;
const currentPrice = 59.85;
const floorPrice = 59;

const line =
  `SOL's low in the next 24 hours is $${predictedLow.toFixed(2)}, through the $${floorPrice} floor tonight after seven days down from $${weekAgoPrice.toFixed(2)} to $${currentPrice.toFixed(2)}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
