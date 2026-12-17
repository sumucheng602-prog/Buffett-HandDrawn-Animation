import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
const ink='#26231f', orange='#d97732', paper='#f3ecdf';
const progress=(f:number,a:number,b:number)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const Stroke:React.FC<{d:string;a:number;b:number;color?:string;width?:number}>=({d,a,b,color=ink,width=10})=>{
 const f=useCurrentFrame(),p=progress(f,a,b);
 return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1-p}/>;
};
const MarkerHand:React.FC<{x:number;y:number;opacity:number}>=({x,y,opacity})=><g transform={`translate(${x} ${y}) rotate(-24)`} opacity={opacity}>
 <path d="M-12 14Q-28 2-31-13Q-33-23-24-27Q-15-30-9-15L0-2L2-39Q3-49 12-48Q21-47 19-36L17-9L26-36Q30-45 38-40Q45-35 39-24L31 1L42-17Q49-23 55-16Q59-9 50 3L35 25Q24 40 4 33L-8 27Z" fill="#e8bd9b" stroke={ink} strokeWidth="5" strokeLinejoin="round"/>
 <path d="M5 4L72-91" stroke={ink} strokeWidth="11" strokeLinecap="round"/><path d="M72-91L82-107L78-87Z" fill={orange} stroke={ink} strokeWidth="3"/>
 </g>;
export const BuffettScene:React.FC=()=>{
 const f=useCurrentFrame();
 const hx=interpolate(f,[0,90,180,270,360,450],[520,760,900,1080,1280,1500],{extrapolateRight:'clamp'});
 const hy=interpolate(f,[0,90,180,270,360,450],[700,410,560,390,650,500],{extrapolateRight:'clamp'});
 const phase=f<160?0:f<320?1:2;
 const lines=['从奥马哈走出的长期投资者','寻找自己真正理解的优秀企业','用耐心，让时间与复利发挥作用'];
 return <AbsoluteFill style={{backgroundColor:paper,fontFamily:'Arial, Microsoft YaHei, sans-serif'}}>
 <svg viewBox="0 0 1920 1080" width="100%" height="100%">
 <defs><pattern id="grain" width="90" height="90" patternUnits="userSpaceOnUse"><circle cx="12" cy="17" r="1.4" fill="#b9aa91" opacity=".22"/><circle cx="68" cy="51" r="1" fill="#b9aa91" opacity=".18"/></pattern></defs>
 <rect width="1920" height="1080" fill="url(#grain)"/>
 <g opacity={progress(f,0,25)}><text x="130" y="150" fontSize="68" fontWeight="800" fill={ink}>沃伦·巴菲特</text><text x="135" y="210" fontSize="30" fill="#766b5d">认识价值投资的代表人物</text><path d="M135 238Q390 248 690 236" stroke={orange} strokeWidth="12" fill="none" strokeLinecap="round"/></g>
 <Stroke d="M770 360C800 275 930 250 1010 320C1080 385 1060 510 1000 565C930 630 810 585 770 500C745 445 750 400 770 360Z" a={18} b={125} width={12}/>
 <Stroke d="M785 385Q825 340 875 365Q900 390 875 420Q835 442 790 415Z" a={90} b={150} width={8}/>
 <Stroke d="M920 365Q970 340 1010 375Q1025 410 990 425Q950 430 925 405Z" a={140} b={200} width={8}/>
 <Stroke d="M875 470Q920 500 970 465M835 520Q920 570 990 515" a={190} b={275} width={9}/>
 <Stroke d="M690 850Q730 660 850 610L900 700L960 610Q1080 660 1120 850" a={260} b={370} width={13}/>
 <g opacity={progress(f,180,220)}><Stroke d="M1210 345Q1330 280 1480 340" a={180} b={225} color={orange}/><text x="1210" y="420" fontSize="48" fontWeight="700" fill={ink}>价值投资</text><text x="1210" y="485" fontSize="30" fill={ink}>能力圈 · 安全边际 · 长期主义</text></g>
 <g opacity={progress(f,300,340)}><path d="M1240 650L1240 820L1620 820" fill="none" stroke={ink} strokeWidth="7"/><path d="M1270 775L1350 720L1430 745L1530 660L1610 620" fill="none" stroke={orange} strokeWidth="12" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1-progress(f,330,430)}/><text x="1240" y="600" fontSize="35" fill={ink}>长期复利</text><text x="1240" y="885" fontSize="26" fill="#766b5d">伯克希尔·哈撒韦</text></g>
 <text x="135" y="910" fontSize="46" fontWeight="700" fill={ink} opacity={progress(f,20,35)}>{lines[phase]}</text><text x="135" y="978" fontSize="27" fill="#766b5d">投资有风险，过去表现不代表未来</text>
 <MarkerHand x={hx} y={hy} opacity={f<470?1:1-progress(f,470,500)}/>
 </svg><div style={{position:'absolute',right:80,bottom:38,fontSize:24,color:'#766b5d'}}>手绘人物 · 逐笔呈现</div></AbsoluteFill>;
};
