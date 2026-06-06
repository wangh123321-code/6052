const fs = require('fs');
const p1 = JSON.parse(fs.readFileSync('d:/601solo/605/6052/src/data/courses-part1.json', 'utf-8'));
const p2 = JSON.parse(fs.readFileSync('d:/601solo/605/6052/src/data/courses-part2.json', 'utf-8'));
const p3 = JSON.parse(fs.readFileSync('d:/601solo/605/6052/src/data/courses-part3.json', 'utf-8'));
console.log('Beginner:', p1.length, 'courses');
console.log('Intermediate:', p2.length, 'courses');
console.log('Advanced:', p3.length, 'courses');
console.log('Total:', p1.length + p2.length + p3.length, 'courses');
console.log('---');
[...p1, ...p2, ...p3].forEach(c => {
  const stepsWithPractice = c.steps.filter(s => s.practicePath).length;
  console.log(' ', c.id + ':', c.steps.length, 'steps (' + stepsWithPractice + ' with practice)');
});
