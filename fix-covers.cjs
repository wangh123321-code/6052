const fs = require('fs');

const files = [
  'd:\\601solo\\605\\6052\\src\\data\\courses-part1.json',
  'd:\\601solo\\605\\6052\\src\\data\\courses-part2.json',
  'd:\\601solo\\605\\6052\\src\\data\\courses-part3.json'
];

const patterns = {
  beginner: [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fecaca"/></linearGradient></defs><rect width="400" height="400" fill="url(#g1)"/><path d="M200 50 L230 120 L310 120 L245 165 L270 235 L200 190 L130 235 L155 165 L90 120 L170 120 Z" fill="#ef4444" opacity="0.8"/><circle cx="200" cy="300" r="50" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="8,4"/><text x="200" y="310" text-anchor="middle" fill="#dc2626" font-size="24" font-weight="bold">★</text></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#fde68a"/></linearGradient></defs><rect width="400" height="400" fill="url(#g2)"/><rect x="100" y="100" width="200" height="200" fill="#f59e0b" opacity="0.7"/><path d="M100 100 L300 300 M300 100 L100 300" stroke="#d97706" stroke-width="4"/><circle cx="200" cy="200" r="40" fill="#fff" opacity="0.6"/><text x="200" y="210" text-anchor="middle" fill="#d97706" font-size="28" font-weight="bold">入门</text></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#dcfce7"/><stop offset="100%" stop-color="#bbf7d0"/></linearGradient></defs><rect width="400" height="400" fill="url(#g3)"/><polygon points="200,80 260,140 260,220 200,280 140,220 140,140" fill="#22c55e" opacity="0.7"/><polygon points="200,120 240,160 240,200 200,240 160,200 160,160" fill="#fff" opacity="0.5"/><text x="200" y="330" text-anchor="middle" fill="#16a34a" font-size="24" font-weight="bold">✂️ 剪纸</text></svg>`
  ],
  intermediate: [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#fcd34d"/></linearGradient></defs><rect width="400" height="400" fill="url(#g4)"/><path d="M200 60 Q280 100 280 200 Q280 300 200 340 Q120 300 120 200 Q120 100 200 60" fill="#f59e0b" opacity="0.7"/><path d="M200 100 Q250 130 250 200 Q250 270 200 300 Q150 270 150 200 Q150 130 200 100" fill="#fff" opacity="0.4"/><text x="200" y="210" text-anchor="middle" fill="#92400e" font-size="28" font-weight="bold">窗花</text></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fee2e2"/><stop offset="100%" stop-color="#fecaca"/></linearGradient></defs><rect width="400" height="400" fill="url(#g5)"/><text x="200" y="180" text-anchor="middle" fill="#dc2626" font-size="80" font-weight="bold">喜</text><text x="200" y="280" text-anchor="middle" fill="#b91c1c" font-size="24" font-weight="bold">双喜临门</text><circle cx="100" cy="100" r="20" fill="none" stroke="#ef4444" stroke-width="3"/><circle cx="300" cy="100" r="20" fill="none" stroke="#ef4444" stroke-width="3"/><circle cx="100" cy="300" r="20" fill="none" stroke="#ef4444" stroke-width="3"/><circle cx="300" cy="300" r="20" fill="none" stroke="#ef4444" stroke-width="3"/></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g6" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fecaca"/></linearGradient></defs><rect width="400" height="400" fill="url(#g6)"/><path d="M200 80 L220 130 L270 130 L230 160 L245 210 L200 180 L155 210 L170 160 L130 130 L180 130 Z" fill="#ef4444" opacity="0.8"/><circle cx="200" cy="280" r="60" fill="none" stroke="#dc2626" stroke-width="3"/><text x="200" y="290" text-anchor="middle" fill="#dc2626" font-size="20" font-weight="bold">中级教程</text></svg>`
  ],
  advanced: [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g7" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fca5a5"/></linearGradient></defs><rect width="400" height="400" fill="url(#g7)"/><path d="M120 300 Q100 250 120 200 Q140 150 200 120 Q260 150 280 200 Q300 250 280 300 Z" fill="#dc2626" opacity="0.8"/><path d="M140 280 Q130 240 150 200 Q170 160 200 140 Q230 160 250 200 Q270 240 260 280 Z" fill="#fff" opacity="0.3"/><circle cx="200" cy="200" r="30" fill="#fef3c7"/><text x="200" y="210" text-anchor="middle" fill="#92400e" font-size="24" font-weight="bold">龙</text><text x="200" y="360" text-anchor="middle" fill="#991b1b" font-size="18" font-weight="bold">高级教程</text></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g8" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fdf2f8"/><stop offset="100%" stop-color="#fbcfe8"/></linearGradient></defs><rect width="400" height="400" fill="url(#g8)"/><path d="M200 80 Q240 60 280 90 Q300 130 280 170 Q260 200 220 190 Q200 220 180 190 Q140 200 120 170 Q100 130 120 90 Q160 60 200 80" fill="#ec4899" opacity="0.7"/><circle cx="170" cy="130" r="8" fill="#fff"/><circle cx="230" cy="130" r="8" fill="#fff"/><path d="M180 170 Q200 185 220 170" stroke="#9d174d" stroke-width="2" fill="none"/><text x="200" y="340" text-anchor="middle" fill="#9d174d" font-size="20" font-weight="bold">大师级</text></svg>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g9" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff7ed"/><stop offset="100%" stop-color="#fed7aa"/></linearGradient></defs><rect width="400" height="400" fill="url(#g9)"/><path d="M200 60 L230 120 L300 120 L245 160 L265 225 L200 185 L135 225 L155 160 L100 120 L170 120 Z" fill="#ea580c" opacity="0.8"/><circle cx="200" cy="290" r="55" fill="none" stroke="#c2410c" stroke-width="4"/><text x="200" y="300" text-anchor="middle" fill="#c2410c" font-size="24" font-weight="bold">非遗传承</text></svg>`
  ]
};

function svgToDataUrl(svg) {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml;charset=UTF-8,${encoded}`;
}

function getCoverImage(difficulty, index) {
  const patternList = patterns[difficulty];
  const pattern = patternList[index % patternList.length];
  return svgToDataUrl(pattern);
}

files.forEach(filePath => {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  let updated = 0;
  
  data.forEach((course, index) => {
    const newCover = getCoverImage(course.difficulty, index);
    if (course.coverImage !== newCover) {
      course.coverImage = newCover;
      updated++;
    }
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`✓ ${filePath.split('\\').pop()}: 更新了 ${updated} 个课程封面`);
});

console.log('\n✅ 所有课程封面已替换为稳定的SVG数据URL');
console.log('📊 处理完成，无需网络请求，加载速度极快');
