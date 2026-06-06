const fs = require('fs');
const R='#e74c3c',DR='#c0392b',DDR='#922b21',W='#fff';
const IMGB="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=";
const enc=encodeURIComponent;
const S=c=>`<svg viewBox='0 0 200 200'>${c}</svg>`;
const CI=p=>`${IMGB}${enc(p)}&image_size=square`;
const PP=pts=>({points:pts,tolerance:0.25});
const FR=(svg,dur)=>({svgData:svg,duration:dur});

const paper=(c=R,s=DR)=>`<rect x='20' y='20' width='160' height='160' fill='${c}' stroke='${s}' stroke-width='2'/>`;
const half=(c=DR,s=DDR)=>`<rect x='20' y='20' width='80' height='160' fill='${c}' stroke='${s}' stroke-width='2'/>`;
const fold=`<line x1='100' y1='20' x2='100' y2='180' stroke='${W}' stroke-dasharray='5,5'/>`;
const foldB=`<line x1='100' y1='20' x2='100' y2='180' stroke='${W}' stroke-dasharray='5,5' stroke-width='2'/>`;
const tri=`<polygon points='20,20 180,20 20,180' fill='${DR}' stroke='${DDR}' stroke-width='2'/>`;
const stri=`<polygon points='20,100 100,20 100,180' fill='${DDR}' stroke='#7b241c' stroke-width='2'/>`;

function step(id,o,t,i,frames,path){const s={id,order:o,title:t,instruction:i,animationFrames:frames};if(path)s.practicePath=path;return s;}
function course(id,name,diff,desc,img,steps){return{id,name,difficulty:diff,description:desc,coverImage:CI(img),steps};}

const C=[];

// === 1. 喜字剪纸 (beginner) ===
C.push(course("beginner-xizi","喜字剪纸","beginner","学习剪裁最经典的喜字图案，适合零基础入门，体验对折剪法的基本技巧。","中国剪纸喜字红色传统",[
  step("xizi-1",1,"准备红纸","取一张正方形红纸，正面朝下平铺在桌面上。",[FR(S(paper()),2000),FR(S(paper()+fold),2000)]),
  step("xizi-2",2,"对折红纸","将红纸左右对折，使边缘对齐，压实折痕。",[FR(S(paper()+foldB),2000),FR(S(half()),2000),FR(S(half()+`<line x1='100' y1='20' x2='100' y2='180' stroke='${W}' stroke-width='2'/>`),1800)],PP([{x:0.1,y:0.5},{x:0.3,y:0.5},{x:0.5,y:0.5},{x:0.7,y:0.5},{x:0.9,y:0.5}])),
  step("xizi-3",3,"剪出喜字轮廓","沿折痕一侧剪出喜字的一半轮廓，注意横竖笔画的连接。",[FR(S(half()+`<path d='M30,30 L90,30 L90,50 L70,50 L70,70 L90,70 L90,90 L30,90 Z' fill='none' stroke='${W}' stroke-dasharray='4,3' stroke-width='2'/>`),2200),FR(S(half()+`<path d='M30,30 L90,30 L90,50 L70,50 L70,70 L90,70 L90,90 L30,90 Z' fill='${R}' stroke='${W}' stroke-width='2'/>`),2200),FR(S(half()+`<path d='M30,30 L90,30 L90,50 L70,50 L70,70 L90,70 L90,90 L30,90 Z' fill='${R}' stroke='${W}' stroke-width='2'/><path d='M30,100 L90,100 L90,120 L70,120 L70,140 L90,140 L90,160 L30,160 Z' fill='${R}' stroke='${W}' stroke-width='2'/>`),2200)],PP([{x:0.15,y:0.15},{x:0.35,y:0.15},{x:0.35,y:0.35},{x:0.25,y:0.35},{x:0.25,y:0.55},{x:0.35,y:0.55},{x:0.35,y:0.75},{x:0.15,y:0.75}])),
  step("xizi-4",4,"展开作品","小心展开对折的红纸，完整的喜字图案呈现眼前。",[FR(S(half()+`<path d='M30,30 L90,30 L90,50 L70,50 L70,70 L90,70 L90,90 L30,90 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/><path d='M30,100 L90,100 L90,120 L70,120 L70,140 L90,140 L90,160 L30,160 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/>`),2000),FR(S(paper()+`<path d='M30,30 L90,30 L90,50 L70,50 L70,70 L90,70 L90,90 L30,90 Z M110,30 L170,30 L170,50 L130,50 L130,70 L170,70 L170,90 L110,90 Z' fill='${W}' stroke='${DR}' stroke-width='1.5'/><path d='M30,100 L90,100 L90,120 L70,120 L70,140 L90,140 L90,160 L30,160 Z M110,100 L170,100 L170,120 L130,120 L130,140 L170,140 L170,160 L110,160 Z' fill='${W}' stroke='${DR}' stroke-width='1.5'/>`),2500)])
]));

// === 2. 对折剪法 (beginner) ===
C.push(course("beginner-duizhe","对折剪法","beginner","掌握剪纸最基础的对折技巧，了解对称剪纸的原理与方法。","剪纸对折剪法红纸对称",[
  step("dz-1",1,"准备纸张","选择一张正方形的彩纸，颜色随意，平铺桌面。",[FR(S(paper('#f39c12','#e67e22')),1800),FR(S(paper('#f39c12','#e67e22')+fold),2000)]),
  step("dz-2",2,"对折压痕","将纸从左到右对折，用手指压实折痕，确保对称。",[FR(S(half('#e67e22','#d35400')+`<rect x='100' y='20' width='80' height='160' fill='#f39c12' stroke='#e67e22' stroke-width='2' opacity='0.5'/>`),2000),FR(S(half('#e67e22','#d35400')+`<line x1='100' y1='20' x2='100' y2='180' stroke='${W}' stroke-width='2'/>`),2200)],PP([{x:0.1,y:0.3},{x:0.3,y:0.3},{x:0.5,y:0.3},{x:0.7,y:0.3},{x:0.9,y:0.3}])),
  step("dz-3",3,"剪裁图案","在折痕一侧剪出简单图案，如三角形或半圆，体验对称剪法。",[FR(S(half('#e67e22','#d35400')+`<path d='M20,40 L60,40 L60,80 Z' fill='none' stroke='${W}' stroke-dasharray='4,3' stroke-width='2'/>`),2000),FR(S(half('#e67e22','#d35400')+`<path d='M20,40 L60,40 L60,80 Z' fill='#f39c12' stroke='${W}' stroke-width='2'/>`),2200),FR(S(half('#e67e22','#d35400')+`<path d='M20,40 L60,40 L60,80 Z' fill='#f39c12' stroke='${W}' stroke-width='2'/><path d='M20,100 L50,100 L50,130 L20,130 Z' fill='#f39c12' stroke='${W}' stroke-width='2'/>`),2200)],PP([{x:0.1,y:0.2},{x:0.3,y:0.2},{x:0.3,y:0.4},{x:0.1,y:0.4},{x:0.2,y:0.3}])),
  step("dz-4",4,"展开查看","展开纸张，观察对称图案的形成效果。",[FR(S(half('#e67e22','#d35400')+`<path d='M20,40 L60,40 L60,80 Z' fill='#f39c12' stroke='${W}' stroke-width='1.5'/><path d='M20,100 L50,100 L50,130 L20,130 Z' fill='#f39c12' stroke='${W}' stroke-width='1.5'/>`),1800),FR(S(paper('#f39c12','#e67e22')+`<path d='M20,40 L60,40 L60,80 Z M180,40 L140,40 L140,80 Z' fill='${W}' stroke='#e67e22' stroke-width='1.5'/><path d='M20,100 L50,100 L50,130 L20,130 Z M180,100 L150,100 L150,130 L180,130 Z' fill='${W}' stroke='#e67e22' stroke-width='1.5'/>`),2500)])
]));

// === 3-8: beginner (compact) ===
const bg = [
  {id:"beginner-zhixian",n:"直线剪裁",d:"练习使用剪刀沿直线剪裁，掌握基本的剪纸手部控制技巧。",img:"剪纸直线剪裁练习红色",
    st:[{id:"zx-1",o:1,t:"准备长条纸",i:"取一张长方形红纸，横向放置在桌面上。",f:[[S(`<rect x='10' y='60' width='180' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/>`),2000],[S(`<rect x='10' y='60' width='180' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/><line x1='60' y1='60' x2='60' y2='140' stroke='${W}' stroke-dasharray='4,3'/><line x1='120' y1='60' x2='120' y2='140' stroke='${W}' stroke-dasharray='4,3'/>`),2200]]},
      {id:"zx-2",o:2,t:"沿直线剪裁",i:"沿标记的直线从上到下剪裁，保持剪刀方向稳定。",cut:true,f:[[S(`<rect x='10' y='60' width='180' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/><line x1='60' y1='60' x2='60' y2='140' stroke='${W}' stroke-width='2'/>`),2000],[S(`<rect x='10' y='60' width='50' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/><rect x='60' y='60' width='60' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/><rect x='120' y='60' width='70' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/>`),2200]],p:[{x:0.3,y:0.3},{x:0.3,y:0.4},{x:0.3,y:0.5},{x:0.3,y:0.6},{x:0.3,y:0.7}]},
      {id:"zx-3",o:3,t:"练习多条直线",i:"继续沿其他标记线剪裁，提高直线剪裁的精准度。",cut:true,f:[[S(`<rect x='10' y='60' width='180' height='80' fill='${R}' stroke='${DR}' stroke-width='2'/><line x1='40' y1='60' x2='40' y2='140' stroke='${W}' stroke-dasharray='4,3'/><line x1='80' y1='60' x2='80' y2='140' stroke='${W}' stroke-dasharray='4,3'/><line x1='120' y1='60' x2='120' y2='140' stroke='${W}' stroke-dasharray='4,3'/><line x1='160' y1='60' x2='160' y2='140' stroke='${W}' stroke-dasharray='4,3'/>`),2000],[S(`<rect x='10' y='60' width='30' height='80' fill='${R}' stroke='${DR}' stroke-width='1'/><rect x='40' y='60' width='40' height='80' fill='${R}' stroke='${DR}' stroke-width='1'/><rect x='80' y='60' width='40' height='80' fill='${R}' stroke='${DR}' stroke-width='1'/><rect x='120' y='60' width='40' height='80' fill='${R}' stroke='${DR}' stroke-width='1'/><rect x='160' y='60' width='30' height='80' fill='${R}' stroke='${DR}' stroke-width='1'/>`),2200]],p:[{x:0.2,y:0.3},{x:0.2,y:0.4},{x:0.2,y:0.5},{x:0.2,y:0.6},{x:0.2,y:0.7}]}]},
  {id:"beginner-sanjiao",n:"简单三角",d:"学习剪出简单的三角形图案，理解折叠与剪切的关系。",img:"剪纸三角形图案红色简单",
    st:[{id:"sj-1",o:1,t:"准备正方形纸",i:"取一张正方形红纸，平铺桌面。",f:[[S(paper()),1800],[S(paper()+`<line x1='20' y1='20' x2='180' y2='180' stroke='${W}' stroke-dasharray='5,5' stroke-width='1.5'/>`),2000]]},
      {id:"sj-2",o:2,t:"对角折叠",i:"将纸沿对角线折叠，形成三角形。",cut:true,f:[[S(paper()+`<line x1='20' y1='20' x2='180' y2='180' stroke='${W}' stroke-dasharray='5,5' stroke-width='2'/>`),2000],[S(tri),2200]],p:[{x:0.1,y:0.1},{x:0.3,y:0.3},{x:0.5,y:0.5},{x:0.7,y:0.7},{x:0.9,y:0.9}]},
      {id:"sj-3",o:3,t:"剪出三角镂空",i:"在折叠后的三角形上剪出小三角缺口。",cut:true,f:[[S(tri+`<path d='M60,60 L90,60 L60,90 Z' fill='none' stroke='${W}' stroke-dasharray='3,3' stroke-width='1.5'/>`),2000],[S(tri+`<path d='M60,60 L90,60 L60,90 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/>`),2200]],p:[{x:0.3,y:0.3},{x:0.4,y:0.3},{x:0.3,y:0.4},{x:0.35,y:0.35},{x:0.25,y:0.35}]},
      {id:"sj-4",o:4,t:"展开作品",i:"展开纸张，查看对称的三角形镂空图案。",f:[[S(paper()+`<path d='M60,60 L90,60 L60,90 Z' fill='${W}' stroke='${DR}' stroke-width='1'/><path d='M140,60 L110,60 L140,90 Z' fill='${W}' stroke='${DR}' stroke-width='1'/>`),2500]]}]},
  {id:"beginner-fangxing",n:"方形剪纸",d:"学习方形剪纸的基本方法，通过折叠和剪裁制作方格纹样。",img:"剪纸方形图案红色窗花",
    st:[{id:"fx-1",o:1,t:"准备纸张",i:"取一张正方形红纸，平铺桌面准备折叠。",f:[[S(paper()),1800],[S(paper()+fold+`<line x1='20' y1='100' x2='180' y2='100' stroke='${W}' stroke-dasharray='5,5'/>`),2000]]},
      {id:"fx-2",o:2,t:"两次对折",i:"先左右对折，再上下对折，形成四层小方形。",cut:true,f:[[S(half()),2000],[S(`<rect x='20' y='20' width='80' height='80' fill='${DDR}' stroke='#7b241c' stroke-width='2'/>`),2200]],p:[{x:0.5,y:0.1},{x:0.5,y:0.3},{x:0.5,y:0.5},{x:0.5,y:0.7},{x:0.5,y:0.9}]},
      {id:"fx-3",o:3,t:"剪出方格镂空",i:"在折叠后的方形上剪出小方块镂空。",cut:true,f:[[S(`<rect x='20' y='20' width='80' height='80' fill='${DDR}' stroke='#7b241c' stroke-width='2'/><rect x='35' y='35' width='20' height='20' fill='none' stroke='${W}' stroke-dasharray='3,3' stroke-width='1.5'/>`),2000],[S(`<rect x='20' y='20' width='80' height='80' fill='${DDR}' stroke='#7b241c' stroke-width='2'/><rect x='35' y='35' width='20' height='20' fill='${R}' stroke='${W}' stroke-width='1.5'/>`),2200]],p:[{x:0.2,y:0.2},{x:0.35,y:0.2},{x:0.35,y:0.35},{x:0.2,y:0.35},{x:0.2,y:0.2}]},
      {id:"fx-4",o:4,t:"展开作品",i:"展开纸张，四个方向对称的方格纹样呈现出来。",f:[[S(paper()+`<rect x='35' y='35' width='20' height='20' fill='${W}' stroke='${DR}' stroke-width='1'/><rect x='145' y='35' width='20' height='20' fill='${W}' stroke='${DR}' stroke-width='1'/><rect x='35' y='145' width='20' height='20' fill='${W}' stroke='${DR}' stroke-width='1'/><rect x='145' y='145' width='20' height='20' fill='${W}' stroke='${DR}' stroke-width='1'/>`),2500]]}]},
  {id:"beginner-huaduo",n:"简单花朵",d:"学习用简单的折叠和剪裁方法制作一朵小花图案。",img:"剪纸简单花朵红色窗花",
    st:[{id:"hd-1",o:1,t:"准备纸张",i:"取一张正方形红纸，平铺桌面。",f:[[S(paper()),1800]]},
      {id:"hd-2",o:2,t:"对角折叠",i:"将纸沿对角线折叠成三角形。",cut:true,f:[[S(tri),2000],[S(tri+`<line x1='20' y1='20' x2='100' y2='100' stroke='${W}' stroke-dasharray='4,3'/>`),2000]],p:[{x:0.1,y:0.1},{x:0.3,y:0.3},{x:0.5,y:0.5},{x:0.7,y:0.7},{x:0.9,y:0.9}]},
      {id:"hd-3",o:3,t:"再折一次",i:"将三角形再次对折，形成更小的三角形。",cut:true,f:[[S(stri),2000]],p:[{x:0.1,y:0.5},{x:0.3,y:0.3},{x:0.5,y:0.1},{x:0.3,y:0.5},{x:0.1,y:0.7}]},
      {id:"hd-4",o:4,t:"剪出花瓣",i:"在折叠后的三角形边缘剪出弧形，形成花瓣轮廓。",cut:true,f:[[S(stri+`<path d='M50,60 Q70,40 90,60' fill='none' stroke='${W}' stroke-dasharray='3,3' stroke-width='2'/>`),2000],[S(stri+`<path d='M50,60 Q70,40 90,60' fill='${R}' stroke='${W}' stroke-width='2'/>`),2200]],p:[{x:0.25,y:0.3},{x:0.35,y:0.2},{x:0.45,y:0.25},{x:0.4,y:0.35},{x:0.3,y:0.4}]},
      {id:"hd-5",o:5,t:"展开花朵",i:"小心展开纸张，一朵对称的小花图案呈现眼前。",f:[[S(paper()+`<circle cx='100' cy='100' r='15' fill='${W}'/><ellipse cx='100' cy='55' rx='20' ry='30' fill='${W}'/><ellipse cx='100' cy='145' rx='20' ry='30' fill='${W}'/><ellipse cx='55' cy='100' rx='30' ry='20' fill='${W}'/><ellipse cx='145' cy='100' rx='30' ry='20' fill='${W}'/>`),2500]]}]},
  {id:"beginner-yuanxing",n:"圆形剪纸",d:"学习剪出圆形及圆形镂空图案，掌握弧线剪裁技巧。",img:"剪纸圆形图案红色窗花",
    st:[{id:"yx-1",o:1,t:"准备圆形纸",i:"将正方形红纸剪成圆形，或直接使用圆形红纸。",cut:true,f:[[S(paper()),1800],[S(`<circle cx='100' cy='100' r='80' fill='${R}' stroke='${DR}' stroke-width='2'/>`),2200]],p:[{x:0.5,y:0.1},{x:0.85,y:0.3},{x:0.85,y:0.7},{x:0.5,y:0.9},{x:0.15,y:0.7}]},
      {id:"yx-2",o:2,t:"对折圆形",i:"将圆形纸对折成半圆。",cut:true,f:[[S(`<path d='M20,100 A80,80 0 0,1 180,100 Z' fill='${DR}' stroke='${DDR}' stroke-width='2'/>`),2000]],p:[{x:0.1,y:0.5},{x:0.3,y:0.5},{x:0.5,y:0.5},{x:0.7,y:0.5},{x:0.9,y:0.5}]},
      {id:"yx-3",o:3,t:"剪出圆形镂空",i:"在半圆上剪出小半圆镂空图案。",cut:true,f:[[S(`<path d='M20,100 A80,80 0 0,1 180,100 Z' fill='${DR}' stroke='${DDR}' stroke-width='2'/><path d='M60,80 A15,15 0 0,1 90,80' fill='none' stroke='${W}' stroke-dasharray='3,3' stroke-width='1.5'/>`),2000],[S(`<path d='M20,100 A80,80 0 0,1 180,100 Z' fill='${DR}' stroke='${DDR}' stroke-width='2'/><path d='M60,80 A15,15 0 0,1 90,80' fill='${R}' stroke='${W}' stroke-width='1.5'/>`),2200]],p:[{x:0.3,y:0.35},{x:0.4,y:0.3},{x:0.5,y:0.35},{x:0.45,y:0.4},{x:0.35,y:0.4}]},
      {id:"yx-4",o:4,t:"展开作品",i:"展开半圆，查看对称的圆形镂空图案。",f:[[S(`<circle cx='100' cy='100' r='80' fill='${R}' stroke='${DR}' stroke-width='2'/><circle cx='75' cy='80' r='15' fill='${W}'/><circle cx='125' cy='80' r='15' fill='${W}'/>`),2500]]}]},
  {id:"beginner-hudie",n:"对称蝴蝶",d:"利用对折剪法制作一只对称的蝴蝶图案，感受剪纸的对称之美。",img:"剪纸蝴蝶对称红色传统",
    st:[{id:"bd-1",o:1,t:"准备纸张",i:"取一张正方形红纸，正面朝下放置。",f:[[S(paper()),1800]]},
      {id:"bd-2",o:2,t:"左右对折",i:"将红纸左右对折，压实折痕。",cut:true,f:[[S(paper()+`<line x1='100' y1='20' x2='100' y2='180' stroke='${W}' stroke-dasharray='5,5' stroke-width='1.5'/>`),2000],[S(half()),2200]],p:[{x:0.1,y:0.5},{x:0.3,y:0.5},{x:0.5,y:0.5},{x:0.7,y:0.5},{x:0.9,y:0.5}]},
      {id:"bd-3",o:3,t:"剪出蝴蝶翅膀",i:"在折痕一侧剪出蝴蝶的上翅和下翅轮廓。",cut:true,f:[[S(half()+`<path d='M100,50 Q60,30 40,60 Q30,80 60,90 L100,80 Z' fill='none' stroke='${W}' stroke-dasharray='3,3' stroke-width='1.5'/>`),2000],[S(half()+`<path d='M100,50 Q60,30 40,60 Q30,80 60,90 L100,80 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/><path d='M100,95 Q70,85 50,110 Q40,130 65,140 L100,120 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/>`),2200]],p:[{x:0.5,y:0.25},{x:0.3,y:0.2},{x:0.2,y:0.35},{x:0.25,y:0.45},{x:0.5,y:0.4}]},
      {id:"bd-4",o:4,t:"剪出触角",i:"在顶部剪出两条细长的触角。",cut:true,f:[[S(half()+`<path d='M100,50 Q60,30 40,60 Q30,80 60,90 L100,80 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/><path d='M100,95 Q70,85 50,110 Q40,130 65,140 L100,120 Z' fill='${R}' stroke='${W}' stroke-width='1.5'/><path d='M100,50 Q90,30 80,25' fill='none' stroke='${W}' stroke-width='2'/>`),2200]],p:[{x:0.5,y:0.25},{x:0.45,y:0.15},{x:0.4,y:0.12},{x:0.38,y:0.1},{x:0.35,y:0.08}]},
      {id:"bd-5",o:5,t:"展开蝴蝶",i:"小心展开纸张，一只美丽的对称蝴蝶呈现在眼前。",f:[[S(paper()+`<path d='M100,50 Q60,30 40,60 Q30,80 60,90 L100,80 Z M100,50 Q140,30 160,60 Q170,80 140,90 L100,80 Z' fill='${W}' stroke='${DR}' stroke-width='1'/><path d='M100,95 Q70,85 50,110 Q40,130 65,140 L100,120 Z M100,95 Q130,85 150,110 Q160,130 135,140 L100,120 Z' fill='${W}' stroke='${DR}' stroke-width='1'/><path d='M100,50 Q90,30 80,25 M100,50 Q110,30 120,25' fill='none' stroke='${W}' stroke-width='1.5'/>`),2500]]}]}
];

for(const c of bg){
  C.push(course(c.id,c.n,"beginner",c.d,c.img,c.st.map(s=>{
    const frames=s.f.map(([svg,dur])=>FR(svg,dur));
    return step(s.id,s.o,s.t,s.i,frames,s.cut&&s.p?PP(s.p):undefined);
  })));
}

fs.writeFileSync('d:\\601solo\\605\\6052\\src\\data\\courses-part1.json',JSON.stringify(C,null,2),'utf8');
console.log('Part 1 done: '+C.length+' courses');
