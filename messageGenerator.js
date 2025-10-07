// 🤡 Random Joke Generator - "Laugh Factory"
// Each run gives you a different, silly tech-style joke!

// === Part 1: Arrays of random data ===
const setups = [
  "Why did the programmer quit his job?",
  "How do you comfort a JavaScript bug?",
  "Why do developers love dark mode?",
  "Why was the computer cold?",
  "Why did the function break up with the variable?"
];

const subjects = [
  "Because it didn’t get arrays!",
  "You console it.",
  "Because light attracts bugs.",
  "It left its Windows open.",
  "It needed more space."
];

const punchlines = [
  "Ba-dum tss! 🥁",
  "That one’s a classic!",
  "10/10, would debug again.",
  "Now that’s byte-sized humor.",
  "Try not to crash from laughter!"
];

// === Part 2: Random selection helper ===
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// === Part 3: Generate a random joke ===
function generateJoke() {
  const setup = getRandomItem(setups);
  const subject = getRandomItem(subjects);
  const punchline = getRandomItem(punchlines);

  return `${setup}\n${subject} ${punchline}`;
}

// === Part 4: Output ===
console.log("\n🎉 Here's your random joke for today 🎉");
console.log("=====================================\n");
console.log(generateJoke());
console.log("\n=====================================\n");