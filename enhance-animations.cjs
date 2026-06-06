const fs = require('fs');

const files = [
  'd:\\601solo\\605\\6052\\src\\data\\courses-part1.json',
  'd:\\601solo\\605\\6052\\src\\data\\courses-part2.json',
  'd:\\601solo\\605\\6052\\src\\data\\courses-part3.json'
];

const S = c => `<svg viewBox='0 0 200 200'>${c}</svg>`;
const R = '#e74c3c', DR = '#c0392b', W = '#fff', B = '#333';
const paper = (c = R, s = DR) => `<rect x='20' y='20' width='160' height='160' fill='${c}' stroke='${s}' stroke-width='2'/>`;

function createScissorAnimation(angle, cutProgress = 0, force = 'normal') {
  const scissorColor = '#6b7280';
  const pivotColor = '#1f2937';
  const handleColor = '#ef4444';
  
  const openAngle = angle;
  const closeAngle = angle * 0.3;
  const currentAngle = openAngle - (openAngle - closeAngle) * cutProgress;
  
  const bladeWidth = force === 'light' ? 2 : force === 'heavy' ? 5 : 3;
  const bladeOpacity = force === 'light' ? 0.6 : force === 'heavy' ? 1 : 0.85;
  
  const pivotX = 100;
  const pivotY = 50;
  const bladeLength = 40;
  const handleLength = 25;
  
  const leftBladeAngle = -currentAngle / 2;
  const rightBladeAngle = currentAngle / 2;
  
  const leftBladeEnd = {
    x: pivotX + Math.sin(leftBladeAngle * Math.PI / 180) * bladeLength,
    y: pivotY + Math.cos(leftBladeAngle * Math.PI / 180) * bladeLength
  };
  
  const rightBladeEnd = {
    x: pivotX + Math.sin(rightBladeAngle * Math.PI / 180) * bladeLength,
    y: pivotY + Math.cos(rightBladeAngle * Math.PI / 180) * bladeLength
  };
  
  const leftHandleEnd = {
    x: pivotX - Math.sin(leftBladeAngle * Math.PI / 180) * handleLength,
    y: pivotY - Math.cos(leftBladeAngle * Math.PI / 180) * handleLength
  };
  
  const rightHandleEnd = {
    x: pivotX - Math.sin(rightBladeAngle * Math.PI / 180) * handleLength,
    y: pivotY - Math.cos(rightBladeAngle * Math.PI / 180) * handleLength
  };
  
  let forceIndicator = '';
  if (force === 'heavy') {
    forceIndicator = `<g opacity='0.8'>
      <line x1='${pivotX - 30}' y1='${pivotY + 60}' x2='${pivotX - 20}' y2='${pivotY + 55}' stroke='${R}' stroke-width='2'/>
      <line x1='${pivotX - 25}' y1='${pivotY + 65}' x2='${pivotX - 15}' y2='${pivotY + 60}' stroke='${R}' stroke-width='2'/>
      <line x1='${pivotX - 20}' y1='${pivotY + 70}' x2='${pivotX - 10}' y2='${pivotY + 65}' stroke='${R}' stroke-width='2'/>
      <text x='${pivotX}' y='${pivotY + 85}' text-anchor='middle' fill='${R}' font-size='12' font-weight='bold'>用力!</text>
    </g>`;
  } else if (force === 'light') {
    forceIndicator = `<text x='${pivotX}' y='${pivotY + 85}' text-anchor='middle' fill='#22c55e' font-size='12' font-weight='bold'>轻剪</text>`;
  }
  
  let cutLine = '';
  if (cutProgress > 0) {
    const cutY = 100 + cutProgress * 60;
    cutLine = `<line x1='100' y1='100' x2='100' y2='${cutY}' stroke='${W}' stroke-width='${bladeWidth + 1}' opacity='${bladeOpacity}'/>
      <circle cx='100' cy='${cutY}' r='4' fill='${W}'/>`;
  }
  
  return S(`
    ${paper()}
    ${cutLine}
    <line x1='${pivotX}' y1='${pivotY}' x2='${leftBladeEnd.x}' y2='${leftBladeEnd.y}' stroke='${scissorColor}' stroke-width='${bladeWidth}' stroke-linecap='round' opacity='${bladeOpacity}'/>
    <line x1='${pivotX}' y1='${pivotY}' x2='${rightBladeEnd.x}' y2='${rightBladeEnd.y}' stroke='${scissorColor}' stroke-width='${bladeWidth}' stroke-linecap='round' opacity='${bladeOpacity}'/>
    <line x1='${pivotX}' y1='${pivotY}' x2='${leftHandleEnd.x}' y2='${leftHandleEnd.y}' stroke='${handleColor}' stroke-width='4' stroke-linecap='round'/>
    <line x1='${pivotX}' y1='${pivotY}' x2='${rightHandleEnd.x}' y2='${rightHandleEnd.y}' stroke='${handleColor}' stroke-width='4' stroke-linecap='round'/>
    <circle cx='${leftHandleEnd.x}' cy='${leftHandleEnd.y}' r='8' fill='${handleColor}' opacity='0.3'/>
    <circle cx='${rightHandleEnd.x}' cy='${rightHandleEnd.y}' r='8' fill='${handleColor}' opacity='0.3'/>
    <circle cx='${pivotX}' cy='${pivotY}' r='6' fill='${pivotColor}'/>
    <circle cx='${pivotX}' cy='${pivotY}' r='3' fill='${W}'/>
    ${forceIndicator}
    <text x='100' y='190' text-anchor='middle' fill='${B}' font-size='11'>角度: ${Math.round(currentAngle)}°</text>
  `);
}

function createKnifeAnimation(angle, depth, force = 'normal') {
  const knifeColor = '#6b7280';
  const edgeColor = '#e5e7eb';
  const handleColor = '#92400e';
  
  const knifeX = 100;
  const startY = 40;
  const maxDepth = depth;
  
  const knifeWidth = force === 'light' ? 3 : force === 'heavy' ? 7 : 5;
  const knifeOpacity = force === 'light' ? 0.7 : force === 'heavy' ? 1 : 0.9;
  
  const knifeAngle = angle;
  const bladeLength = 50;
  const handleLength = 30;
  
  const bladeEnd = {
    x: knifeX + Math.sin(knifeAngle * Math.PI / 180) * bladeLength,
    y: startY + maxDepth + Math.cos(knifeAngle * Math.PI / 180) * bladeLength
  };
  
  const handleEnd = {
    x: knifeX - Math.sin(knifeAngle * Math.PI / 180) * handleLength,
    y: startY - Math.cos(knifeAngle * Math.PI / 180) * handleLength
  };
  
  let forceIndicator = '';
  if (force === 'heavy') {
    forceIndicator = `<g opacity='0.9'>
      <path d='M${knifeX - 15},${startY + maxDepth - 10} L${knifeX - 8},${startY + maxDepth - 5} L${knifeX - 15},${startY + maxDepth}' stroke='${R}' stroke-width='2' fill='none'/>
      <path d='M${knifeX - 10},${startY + maxDepth + 5} L${knifeX - 3},${startY + maxDepth + 10} L${knifeX - 10},${startY + maxDepth + 15}' stroke='${R}' stroke-width='2' fill='none'/>
      <text x='${knifeX + 25}' y='${startY + maxDepth}' fill='${R}' font-size='11' font-weight='bold'>用力刻!</text>
    </g>`;
  } else if (force === 'light') {
    forceIndicator = `<text x='${knifeX + 25}' y='${startY + maxDepth}' fill='#22c55e' font-size='11' font-weight='bold'>轻刻</text>`;
  }
  
  let cutMark = '';
  if (maxDepth > 0) {
    const cutWidth = force === 'heavy' ? 3 : force === 'light' ? 1 : 2;
    cutMark = `<line x1='${knifeX}' y1='${startY}' x2='${knifeX}' y2='${startY + maxDepth}' stroke='${W}' stroke-width='${cutWidth}'/>
      <circle cx='${knifeX}' cy='${startY + maxDepth}' r='${cutWidth + 2}' fill='${W}' opacity='0.5'/>`;
  }
  
  return S(`
    ${paper()}
    ${cutMark}
    <line x1='${knifeX}' y1='${startY}' x2='${bladeEnd.x}' y2='${bladeEnd.y}' stroke='${knifeColor}' stroke-width='${knifeWidth}' stroke-linecap='round' opacity='${knifeOpacity}'/>
    <line x1='${knifeX}' y1='${startY}' x2='${bladeEnd.x}' y2='${bladeEnd.y}' stroke='${edgeColor}' stroke-width='${knifeWidth - 2}' stroke-linecap='round' opacity='${knifeOpacity}'/>
    <line x1='${knifeX}' y1='${startY}' x2='${handleEnd.x}' y2='${handleEnd.y}' stroke='${handleColor}' stroke-width='${knifeWidth + 2}' stroke-linecap='round'/>
    <rect x='${handleEnd.x - 5}' y='${handleEnd.y - 5}' width='10' height='10' rx='2' fill='${handleColor}' opacity='0.5'/>
    ${forceIndicator}
    <g transform='translate(15, 170)'>
      <rect width='30' height='15' fill='none' stroke='${B}' stroke-width='1' rx='2'/>
      <line x1='15' y1='0' x2='15' y2='${maxDepth * 0.15}' stroke='${R}' stroke-width='2'/>
      <text x='15' y='25' text-anchor='middle' fill='${B}' font-size='9'>深度</text>
    </g>
    <text x='180' y='190' text-anchor='end' fill='${B}' font-size='11'>角度: ${knifeAngle}°</text>
  `);
}

function enhanceScissorStep(step) {
  if (step.title.includes('剪') || step.instruction.includes('剪') || step.instruction.includes('剪刀')) {
    const newFrames = [];
    
    newFrames.push({
      svgData: createScissorAnimation(60, 0, 'light'),
      duration: 1500
    });
    
    newFrames.push({
      svgData: createScissorAnimation(60, 0.25, 'normal'),
      duration: 1200
    });
    
    newFrames.push({
      svgData: createScissorAnimation(45, 0.5, 'normal'),
      duration: 1200
    });
    
    newFrames.push({
      svgData: createScissorAnimation(30, 0.75, 'heavy'),
      duration: 1500
    });
    
    newFrames.push({
      svgData: createScissorAnimation(15, 1, 'heavy'),
      duration: 1800
    });
    
    if (newFrames.length > 0) {
      step.animationFrames = newFrames;
      return true;
    }
  }
  return false;
}

function enhanceKnifeStep(step) {
  if (step.title.includes('刻') || step.instruction.includes('刻') || step.instruction.includes('刻刀')) {
    const newFrames = [];
    
    newFrames.push({
      svgData: createKnifeAnimation(15, 0, 'light'),
      duration: 1500
    });
    
    newFrames.push({
      svgData: createKnifeAnimation(15, 20, 'light'),
      duration: 1200
    });
    
    newFrames.push({
      svgData: createKnifeAnimation(30, 40, 'normal'),
      duration: 1200
    });
    
    newFrames.push({
      svgData: createKnifeAnimation(45, 60, 'normal'),
      duration: 1200
    });
    
    newFrames.push({
      svgData: createKnifeAnimation(60, 80, 'heavy'),
      duration: 1500
    });
    
    newFrames.push({
      svgData: createKnifeAnimation(45, 80, 'heavy'),
      duration: 1800
    });
    
    if (newFrames.length > 0) {
      step.animationFrames = newFrames;
      return true;
    }
  }
  return false;
}

function enhanceAngleStep(step) {
  if (step.title.includes('角度') || step.instruction.includes('角度')) {
    const newFrames = [];
    const angles = [90, 75, 60, 45, 60, 75, 90];
    
    angles.forEach((angle, i) => {
      newFrames.push({
        svgData: createScissorAnimation(angle, i / angles.length, i < 3 ? 'normal' : 'heavy'),
        duration: 1000
      });
    });
    
    if (newFrames.length > 0) {
      step.animationFrames = newFrames;
      return true;
    }
  }
  return false;
}

let totalEnhanced = 0;

files.forEach(filePath => {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  let fileEnhanced = 0;
  
  data.forEach(course => {
    course.steps.forEach(step => {
      let enhanced = false;
      enhanced = enhanceScissorStep(step) || enhanced;
      enhanced = enhanceKnifeStep(step) || enhanced;
      enhanced = enhanceAngleStep(step) || enhanced;
      if (enhanced) {
        fileEnhanced++;
        totalEnhanced++;
      }
    });
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`✓ ${filePath.split('\\').pop()}: 增强了 ${fileEnhanced} 个步骤动画`);
});

console.log(`\n✅ 动画增强完成，共增强 ${totalEnhanced} 个步骤`);
console.log('📊 所有"剪"、"刻"、"角度"相关步骤现在都有多帧动态效果');
console.log('   展示剪刀开合角度变化、刻刀力度变化、切割深度变化');
