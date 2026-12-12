(function(){
  const KEY="theme-color", DEF="#1f84cc";
  const PRESETS=[["天蓝","#1f84cc"],["湖水青","#128a8a"],["森林绿","#1f7a52"],["薰衣草","#6b5bc4"],["樱花粉","#c4487a"],["暖橙","#c2651a"]];
  function get(){try{return localStorage.getItem(KEY)||DEF}catch(e){return DEF}}
  function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  function hsl(hex){
    const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
    if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);
      h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}
    return [Math.round(h),Math.round(s*100),Math.round(l*100)];
  }
  const c=(h,s,l)=>`hsl(${h} ${s}% ${l}%)`;
  function apply(hex){
    let [h,s,l]=hsl(hex);
    const la=Math.min(Math.max(l,26),44), sa=Math.max(s,30);
    const light=`--accent:${c(h,sa,la)};--accent-soft:${c(h,Math.min(sa,70),92)};--bg:${c(h,Math.min(s,30),94)};--paper:${c(h,35,99)};--ink:${c(h,35,13)};--muted:${c(h,12,40)};--line:${c(h,22,86)};--accent-deep:${c(h,Math.max(sa,45),Math.max(la-15,16))};--sh:hsl(${h} 45% 22% / .14);--hi:rgba(255,255,255,.9);--trough:${c(h,Math.min(s,28),91.5)};--th:${h};--gold:hsl(36 62% 35%);--gold-soft:hsl(38 58% 91%);--bad:hsl(6 48% 46%);--bad-soft:hsl(8 58% 93.5%);--calm:${c(h+38,34,42)};--calm-soft:${c(h+38,42,93)};--cy-p:hsl(346 46% 50%);--cy-ps:hsl(346 55% 94%);--cy-f:${c(h+32,36,50)};--cy-fs:${c(h+32,42,92)};--cy-o:${c(h+58,36,46)};--cy-g:${c(h-36,34,40)};--cy-gs:${c(h-36,36,91)};--cy-l:hsl(36 52% 40%);--cy-ls:hsl(38 55% 90%);--bgbase:${c(h,Math.min(s,40),94)};--glass:hsl(${h} 45% 99% / .56);--glass-strong:hsl(${h} 45% 99% / .8);--glass-2:hsl(${h} 50% 100% / .55);--glass-in:hsl(${h} 50% 100% / .62);--glass-bar:hsl(${h} 40% 96% / .62);--glass-bd:rgba(255,255,255,.72);--glass-edge:hsl(${h} 35% 40% / .12);--glass-hi:rgba(255,255,255,.95);--glass-sheen:rgba(255,255,255,.55);--orb1:hsl(${h} 85% 68% / .5);--orb2:hsl(${h+45} 80% 72% / .42);--orb3:hsl(${h-55} 75% 74% / .36);`;
    const dark=`--accent:${c(h,Math.min(sa,75),66)};--accent-soft:${c(h,35,18)};--bg:${c(h,22,7.5)};--paper:${c(h,18,12.5)};--ink:${c(h,20,92)};--muted:${c(h,10,66)};--line:${c(h,15,21)};--accent-deep:${c(h,Math.min(sa,55),17)};--sh:rgba(0,0,0,.55);--hi:hsl(${h} 40% 90% / .06);--trough:${c(h,22,5.5)};--th:${h};--gold:hsl(38 62% 64%);--gold-soft:hsl(38 40% 16%);--bad:hsl(8 68% 70%);--bad-soft:hsl(8 34% 17%);--calm:${c(h+38,50,76)};--calm-soft:${c(h+38,28,19)};--cy-p:hsl(346 62% 72%);--cy-ps:hsl(346 32% 19%);--cy-f:${c(h+32,50,76)};--cy-fs:${c(h+32,28,20)};--cy-o:${c(h+58,50,74)};--cy-g:${c(h-36,42,66)};--cy-gs:${c(h-36,26,17)};--cy-l:hsl(38 58% 64%);--cy-ls:hsl(38 38% 16%);--bgbase:${c(h,24,7)};--glass:hsl(${h} 22% 16% / .52);--glass-strong:hsl(${h} 22% 13% / .82);--glass-2:hsl(${h} 25% 26% / .38);--glass-in:hsl(${h} 25% 8% / .45);--glass-bar:hsl(${h} 22% 9% / .6);--glass-bd:rgba(255,255,255,.12);--glass-edge:rgba(0,0,0,.35);--glass-hi:rgba(255,255,255,.16);--glass-sheen:rgba(255,255,255,.07);--orb1:hsl(${h} 70% 42% / .45);--orb2:hsl(${h+45} 60% 38% / .36);--orb3:hsl(${h-55} 55% 36% / .3);`;
    let st=document.getElementById("themeStyle");
    if(!st){st=document.createElement("style");st.id="themeStyle";document.body.appendChild(st)}
    // 新拟物（12/12 重做）：浅灰平面带一点主题色，左上白光、右下淡影；表面一层很淡的斜向渐变（--nu-top 到 --nu-bot）。
    // 主题色压在中等亮度，主按钮用它填满配白字；--accent-2 是渐变另一头，色相偏一点更亮
    const na=c(h,Math.min(Math.max(s,45),62),45);
    const nu=`--bg:${c(h,18,91)};--paper:${c(h,18,91)};--bgbase:${c(h,18,91)};--nu-top:${c(h,22,96)};--nu-bot:${c(h,16,86)};--ink:${c(h,30,14)};--muted:${c(h,12,36)};--line:${c(h,18,78)};--accent:${na};--accent-2:${c(h+18,58,52)};--on-accent:#fff;--accent-soft:${c(h,40,86)};--accent-deep:${c(h,50,32)};--trough:${c(h,16,87)};--sh:hsl(${h} 22% 60% / .35);--hi:#fff;--gold:hsl(36 50% 36%);--gold-soft:hsl(38 45% 86%);--bad:hsl(6 52% 46%);--bad-soft:hsl(8 50% 89%);--calm:hsl(150 28% 34%);--calm-soft:hsl(150 24% 86%);--cy-p:hsl(346 42% 50%);--cy-ps:hsl(346 40% 88%);--cy-f:hsl(160 22% 38%);--cy-fs:hsl(160 20% 85%);--cy-o:hsl(40 36% 40%);--cy-g:hsl(200 26% 40%);--cy-gs:hsl(200 22% 86%);--cy-l:hsl(30 34% 42%);--cy-ls:hsl(30 30% 86%);--nu-d:hsl(${h} 26% 56% / .6);--nu-l:hsl(${h} 40% 99% / .95);--nu-el:rgba(255,255,255,.75);--nu-ed:hsl(${h} 30% 30% / .14);--glass:var(--bg);--glass-strong:var(--bg);--glass-2:var(--bg);--glass-in:var(--bg);--glass-bar:var(--bg);--glass-bd:transparent;--glass-edge:transparent;--glass-hi:transparent;--glass-sheen:transparent;`;
    // 新拟物深色：深石墨平面带一点主题色，影子是黑，亮边是稍浅的同色；字是浅灰，主题色提亮
    const nuD=`--bg:${c(h,12,18)};--paper:${c(h,12,18)};--bgbase:${c(h,12,18)};--nu-top:${c(h,12,22)};--nu-bot:${c(h,12,15)};--ink:${c(h,14,92)};--muted:${c(h,8,70)};--line:${c(h,10,28)};--accent:${c(h,60,64)};--accent-2:${c(h+18,62,70)};--on-accent:${c(h,40,10)};--accent-soft:${c(h,20,26)};--accent-deep:${c(h,40,40)};--trough:${c(h,12,15)};--sh:rgba(0,0,0,.4);--hi:${c(h,12,28)};--gold:hsl(38 40% 66%);--gold-soft:hsl(38 16% 24%);--bad:hsl(8 56% 68%);--bad-soft:hsl(8 20% 24%);--calm:hsl(150 26% 64%);--calm-soft:hsl(150 12% 24%);--cy-p:hsl(350 40% 70%);--cy-ps:hsl(350 16% 26%);--cy-f:hsl(160 22% 64%);--cy-fs:hsl(160 12% 25%);--cy-o:hsl(40 34% 66%);--cy-g:hsl(200 26% 66%);--cy-gs:hsl(200 12% 25%);--cy-l:hsl(30 32% 66%);--cy-ls:hsl(30 14% 25%);--nu-d:rgba(0,0,0,.6);--nu-l:hsl(${h} 14% 30% / .5);--nu-el:hsl(${h} 16% 36% / .55);--nu-ed:rgba(0,0,0,.4);--glass:var(--bg);--glass-strong:var(--bg);--glass-2:var(--bg);--glass-in:var(--bg);--glass-bar:var(--bg);--glass-bd:transparent;--glass-edge:transparent;--glass-hi:transparent;--glass-sheen:transparent;`;
    // 毛玻璃（第二版，降低对比）：浅色是淡淡的主题色雾面底 + 柔和光斑，玻璃 15% 透明白 + 12px 模糊 + 1px 半透明白边，字是深石板色；
    // 深色是低饱和的暗灰蓝底，字是浅灰，不用纯白纯黑
    const fz=`--glass:rgba(255,255,255,.15);--glass-strong:rgba(255,255,255,.15);--glass-2:rgba(255,255,255,.18);--glass-in:rgba(255,255,255,.22);--glass-bar:rgba(255,255,255,.15);--glass-bd:rgba(255,255,255,.5);--glass-edge:transparent;--glass-hi:rgba(255,255,255,.45);--glass-sheen:rgba(255,255,255,0);--paper:rgba(255,255,255,.3);--trough:rgba(255,255,255,.3);--line:hsl(${h} 18% 78% / .7);--ink:${c(h,22,24)};--muted:${c(h,10,44)};--accent:${c(h,32,40)};--accent-soft:rgba(255,255,255,.35);--accent-deep:${c(h,30,32)};--sh:hsl(${h} 30% 40% / .12);--bg:${c(h,26,90)};--bgbase:${c(h,26,90)};--fz1:${c(h,32,92)};--fz2:${c(h+35,26,90)};--fz3:${c(h-40,28,91)};--orb1:hsl(${h} 55% 78% / .55);--orb2:hsl(${h+50} 45% 82% / .5);--orb3:hsl(${h-50} 45% 82% / .45);`;
    const fzD=`--glass:rgba(255,255,255,.07);--glass-strong:rgba(255,255,255,.07);--glass-2:rgba(255,255,255,.08);--glass-in:rgba(255,255,255,.08);--glass-bar:rgba(255,255,255,.07);--glass-bd:rgba(255,255,255,.14);--glass-edge:transparent;--glass-hi:rgba(255,255,255,.1);--glass-sheen:rgba(255,255,255,0);--paper:rgba(255,255,255,.07);--trough:rgba(255,255,255,.08);--line:rgba(255,255,255,.1);--ink:hsl(${h} 12% 84%);--muted:hsl(${h} 8% 62%);--accent:${c(h,34,72)};--accent-soft:rgba(255,255,255,.08);--accent-deep:${c(h,25,32)};--sh:rgba(0,0,0,.25);--bg:${c(h,14,17)};--bgbase:${c(h,14,17)};--fz1:${c(h,16,17)};--fz2:${c(h+35,12,19)};--fz3:${c(h-40,14,18)};--orb1:hsl(${h} 30% 34% / .45);--orb2:hsl(${h+50} 24% 32% / .4);--orb3:hsl(${h-50} 24% 30% / .35);`;
    // 包豪斯（12/12 起默认）：固定的红黄蓝三原色 + 黑色粗边框，不跟主题色走。浅色是灰白底白卡片黑字；深色是近黑底深灰卡片白边
    const bh=`--bg:#F0F0F0;--bgbase:#F0F0F0;--paper:#FFFFFF;--ink:#121212;--muted:#4A4A4A;--line:#121212;--trough:#E6E6E6;--accent:#1040C0;--accent-soft:#F0C020;--accent-deep:#0A2A80;--sh:rgba(0,0,0,.18);--bh-sh:#121212;--on-accent:#fff;--bad:#D02020;--bad-soft:#FBE1E1;--gold:#9A6E00;--gold-soft:#FFF1BF;--calm:#1040C0;--calm-soft:#DDE6FF;--glass:var(--paper);--glass-strong:var(--paper);--glass-2:var(--paper);--glass-in:var(--paper);--glass-bar:var(--bg);--glass-bd:var(--line);--glass-edge:transparent;--glass-hi:transparent;--glass-sheen:transparent;`;
    const bhD=`--bg:#121212;--bgbase:#121212;--paper:#1E1E1E;--ink:#F0F0F0;--muted:#B8B8B8;--line:#F0F0F0;--trough:#2A2A2A;--accent:#F0C020;--accent-soft:#F0C020;--accent-deep:#B08000;--sh:rgba(0,0,0,.5);--bh-sh:#5A5A5A;--on-accent:#121212;--bad:#FF5A4F;--bad-soft:#3A1818;--gold:#F0C020;--gold-soft:#3A3010;--calm:#7FA0FF;--calm-soft:#1A2440;--glass:var(--paper);--glass-strong:var(--paper);--glass-2:var(--paper);--glass-in:var(--paper);--glass-bar:var(--bg);--glass-bd:var(--line);--glass-edge:transparent;--glass-hi:transparent;--glass-sheen:transparent;`;
    st.textContent=`:root{${light}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}:root[data-theme="dark"]{${dark}}`
      +`:root[data-look="neu"]{${light}${nu}}@media (prefers-color-scheme:dark){:root[data-look="neu"]{${dark}${nuD}}}`
      +`:root[data-look="frost"]{${light}${fz}}@media (prefers-color-scheme:dark){:root[data-look="frost"]{${dark}${fzD}}}`
      +`:root[data-look="bauhaus"]{${light}${bh}}@media (prefers-color-scheme:dark){:root[data-look="bauhaus"]{${dark}${bhD}}}`;
    const m=document.getElementById("metaTheme");if(m){const lk=document.documentElement.dataset.look,dk=matchMedia("(prefers-color-scheme:dark)").matches;m.content=lk==="bauhaus"?(dk?"#121212":"#F0F0F0"):lk==="neu"?(dk?c(h,12,18):c(h,18,91)):lk==="frost"?(dk?c(h,14,17):c(h,32,92)):c(h,Math.min(s,45),95)}
    document.querySelectorAll(".sw").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c.toLowerCase()===hex.toLowerCase())));
    const ci=document.getElementById("customColor");if(ci)ci.value=hex;
  }
  function choose(hex){put(hex);apply(hex)}
  const box=document.getElementById("swatches");
  if(box)PRESETS.forEach(([name,hex])=>{const b=document.createElement("button");b.type="button";b.className="sw";b.dataset.c=hex;b.style.background=hex;b.title=name;b.setAttribute("aria-label",name);b.onclick=()=>choose(hex);box.appendChild(b)});
  const ci=document.getElementById("customColor");
  if(ci)ci.addEventListener("input",e=>choose(e.target.value));
  // 界面风格：包豪斯（默认）/ 液态玻璃 / 毛玻璃 / 新拟物，存在这台设备上；都跟系统深浅色走。
  // 12/12 换默认：以前选过别的风格的设备也先切到「包豪斯」一次（ui-look-v 记一下），之后想换回去随时可以
  const LK="ui-look",LOOKS=["bauhaus","liquid","frost","neu"];
  try{if(localStorage.getItem("ui-look-v")!=="3"){localStorage.setItem(LK,"bauhaus");localStorage.setItem("ui-look-v","3")}}catch(e){}
  function look(){try{const v=localStorage.getItem(LK);return LOOKS.includes(v)?v:"bauhaus"}catch(e){return "bauhaus"}}
  function setLook(v){const r=document.documentElement;
    if(v==="neu"||v==="frost"||v==="bauhaus")r.dataset.look=v;else delete r.dataset.look;r.removeAttribute("data-theme");
    document.querySelectorAll("#lookRow button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.look===v)));apply(get())}
  document.querySelectorAll("#lookRow button").forEach(b=>b.onclick=()=>{try{localStorage.setItem(LK,b.dataset.look)}catch(e){}setLook(b.dataset.look)});
  window.__look={get:look,set:v=>{try{localStorage.setItem(LK,v)}catch(e){}setLook(v)}};
  setLook(look());
  try{matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>apply(get()))}catch(e){}
})();