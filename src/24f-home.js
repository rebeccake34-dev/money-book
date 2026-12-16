/* 首页重做：顶部一张卡回答「下一件事」「本周还能花多少」；底部一个「＋ 记一笔」按钮，3 下记完一笔账 */
(function(){
  var $=function(id){return document.getElementById(id)};
  var root=$("todayView");if(!root)return;
  var D=window.__I18N_EN;if(D){var add={"下一件事":"Up next","常记（点一下就记好）":"Usual (tap to log)","保存，再记一笔":"Save and log another","昨天":"Yesterday","前天":"2 days ago","撤销":"Undo","已撤销":"Undone","今天还有":"Left today","件":"","查看计划":"See plan","加一件":"Add one","完成":"Done","今天的计划都完成了":"All done for today","今天还没有计划":"No plans for today yet","本周还能花":"Left to spend this week","本周已超支":"Over budget this week","本周花了":"Spent this week","预算":"Budget","今天花了":"Spent today","今天省下":"Saved today","设个每周预算":"Set a weekly budget","记一笔":"Log","花了多少":"How much","买了什么（可不填）":"What was it (optional)","保存":"Save","或者记别的":"Or log something else","打卡习惯":"Habit","吃了什么":"Food","备忘":"Memo","心情":"Mood","关闭":"Close","记下了":"Logged","本周还能花 ":"left this week: ","现在":"Now"};for(var k in add)if(!(k in D))D[k]=add[k]}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function pad(n){return String(n).padStart(2,"0")}
  function tkey(){var d=new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
  function toast(m){try{window.__toastAny&&window.__toastAny(m)}catch(e){}}
  function hidden(id){var e=$(id);return !e||getComputedStyle(e).display==="none"}
  function go(tab,id,after){if(typeof showTab==="function")showTab(tab);setTimeout(function(){var e=id&&$(id);if(e&&getComputedStyle(e).display==="none"){var mb=$("tdMoreBtn");if(mb&&mb.getAttribute("aria-expanded")!=="true")mb.click()}if(e){if(e.classList.contains("folded")){var h=e.firstElementChild;if(h)h.click()}e.scrollIntoView({behavior:"smooth",block:"start"})}if(after)after()},80)}
  function nowMin(){var d=new Date();return d.getHours()*60+d.getMinutes()}
  function toMin(s){var m=/^(\d{1,2}):(\d{2})/.exec(s||"");return m?(+m[1])*60+(+m[2]):null}

  /* ---------- 顶部卡片 ---------- */
  var card=el("section","td-hero td-home");card.id="td-home";card.setAttribute("aria-label","今天概览");
  root.insertBefore(card,root.firstChild);
  function render(){
    if(root.hidden)return;if(card.parentNode!==root)root.insertBefore(card,root.firstChild);
    card.textContent="";
    // 1. 下一件事
    var s1=el("div","hm-sec");s1.appendChild(el("span","hm-k","下一件事"));
    var items=[];try{items=(window.__planToday&&window.__planToday())||[]}catch(e){}
    var todo=items.filter(function(i){return !i.done}),nm=nowMin();
    var next=todo.filter(function(i){var a=toMin(i.end)||toMin(i.start);return a==null||a>=nm})[0]||todo[0];
    var row=el("div","hm-next");
    if(next){var st=toMin(next.start);
      row.appendChild(el("span","hm-time",next.start?(st!=null&&st<=nm?"现在":next.start):"今天"));
      row.appendChild(el("span","hm-title",next.label));
      var db=el("button","hm-done td-keep","完成");db.type="button";db.id="hmDone";db.setAttribute("aria-label","完成 "+next.label);
      db.onclick=function(){try{window.__planToggle&&window.__planToggle(next.id,true)}catch(e){}setTimeout(render,60);try{window.__todayRender&&window.__todayRender()}catch(e){}};
      row.appendChild(db);s1.appendChild(row);
      var sub=el("div","hm-sub");sub.appendChild(el("span",null,"今天还有 "+todo.length+" 件"));
      var lk=el("button","hm-link","查看计划");lk.type="button";lk.id="hmPlan";lk.onclick=function(){go("plan")};sub.appendChild(el("span",null,"·"));sub.appendChild(lk);s1.appendChild(sub);
    }else{row.appendChild(el("span","hm-title",items.length?"今天的计划都完成了":"今天还没有计划"));s1.appendChild(row);
      var sub2=el("div","hm-sub"),lk2=el("button","hm-link",items.length?"查看计划":"加一件");lk2.type="button";lk2.id="hmPlan";lk2.onclick=function(){go("plan")};sub2.appendChild(lk2);s1.appendChild(sub2)}
    card.appendChild(s1);card.appendChild(el("div","hm-line"));
    // 2. 钱
    var s2=el("div","hm-sec"),E=window.__expenses,L=window.__ledger,t=tkey();
    if(E){var w=E.week(),spent=E.day(t);
      if(w.totalBudget){var over=w.left<0;
        s2.appendChild(el("span","hm-k",over?"本周已超支":"本周还能花"));
        var mo=el("div","hm-money");mo.appendChild(el("b","hm-big",E.money(Math.abs(w.left))));mo.appendChild(el("span","hm-sub","预算 "+E.money(w.totalBudget)));s2.appendChild(mo);
        var bar=el("div","hm-bar"+(over?" over":"")),fill=el("i");bar.appendChild(fill);bar.setAttribute("role","progressbar");bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax","100");
        var pct=Math.max(0,Math.min(100,Math.round((w.used||w.total||0)/w.totalBudget*100)));bar.setAttribute("aria-valuenow",String(pct));s2.appendChild(bar);requestAnimationFrame(function(){fill.style.width=pct+"%"});
      }else{s2.appendChild(el("span","hm-k","本周花了"));var mo2=el("div","hm-money");mo2.appendChild(el("b","hm-big",E.money(w.total||0)));
        var sb=el("button","hm-link","设个每周预算");sb.type="button";sb.id="hmBudget";sb.onclick=function(){go("ledger","expSec")};mo2.appendChild(sb);s2.appendChild(mo2)}
      var ln=el("div","hm-sub");ln.appendChild(el("span",null,"今天花了 "+E.money(spent)));
      if(L&&L.ready&&L.ready()){var hd=L.day(t);ln.appendChild(el("span",null,"·"));ln.appendChild(el("span",null,"今天省下 "+(hd.net>=0?"+":"")+L.money(hd.net)))}
      s2.appendChild(ln)}
    card.appendChild(s2);
  }
  ["__todayRender","__todayShown","__overview","__expensesRender"].forEach(function(n){var f=window[n];window[n]=function(){var r;try{r=f&&f.apply(this,arguments)}finally{try{setTimeout(render,0)}catch(e){}}return r}});
  setInterval(function(){if(!document.hidden)render()},60000);
  setTimeout(render,300);setTimeout(render,1500);

  /* ---------- 「＋ 记一笔」按钮和面板 ---------- */
  var fab=el("button","qk-fab td-keep");fab.type="button";fab.id="qkFab";fab.setAttribute("aria-haspopup","dialog");
  fab.appendChild(el("b",null,"＋"));fab.appendChild(el("span",null,"记一笔"));document.body.appendChild(fab);document.body.classList.add("qk-on");
  var tf=$("todayFab");if(tf)tf.style.bottom="calc(84px + env(safe-area-inset-bottom,0px))";
  var sh=el("div","sheet qk");sh.id="qkSheet";sh.hidden=true;sh.setAttribute("role","dialog");sh.setAttribute("aria-modal","true");sh.setAttribute("aria-labelledby","qkTitle");
  var box=el("form","sheet-box");box.noValidate=true;sh.appendChild(box);document.body.appendChild(sh);
  var h=el("div","qk-h"),ht=el("b",null,"记一笔"),hx=el("button","qk-x","×");ht.id="qkTitle";hx.type="button";hx.id="qkClose";hx.setAttribute("aria-label","关闭");h.appendChild(ht);h.appendChild(hx);box.appendChild(h);
  var amtW=el("label","qk-amt"),amt=el("input");amtW.appendChild(el("span",null,"$"));amt.type="number";amt.id="qkAmt";amt.inputMode="decimal";amt.min="0";amt.step="0.01";amt.placeholder="0.00";amt.setAttribute("aria-label","花了多少");amtW.appendChild(amt);
  var fastL=el("p","qk-lbl","常记（点一下就记好）"),fast=el("div","qk-fast");fast.setAttribute("role","group");fast.setAttribute("aria-label","常记");box.appendChild(fastL);box.appendChild(fast);
  var amtR=el("div","qk-amtr"),save=el("button","qk-save","保存");save.type="submit";save.id="qkSave";amtR.appendChild(amtW);amtR.appendChild(save);box.appendChild(amtR);
  var cats=el("div","qk-cats");cats.setAttribute("role","group");cats.setAttribute("aria-label","分类");box.appendChild(cats);
  var note=el("input","qk-note");note.type="text";note.id="qkNote";note.maxLength=80;note.placeholder="买了什么，可写「奶茶 12.5」";note.setAttribute("aria-label","买了什么，可不填；也可以连金额一起写，比如 奶茶 12.5");note.setAttribute("enterkeyhint","done");box.appendChild(note);
  var dayR=el("div","qk-days");dayR.setAttribute("role","group");dayR.setAttribute("aria-label","哪一天");box.appendChild(dayR);
  var again=el("button","qk-again","保存，再记一笔");again.type="button";again.id="qkAgain";box.appendChild(again);
  box.appendChild(el("p","qk-or","或者记别的"));
  var more=el("div","qk-more");box.appendChild(more);
  var cat=null;try{cat=localStorage.getItem("qk-last-cat")}catch(e){}
  var touched=false,date=null,order=[];
  function dayOf(n){var d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
  function drawDays(){dayR.textContent="";var ds=[["今天",0],["昨天",1],["前天",2]],hit=false;
    ds.forEach(function(x){var k=dayOf(x[1]),on=(date||dayOf(0))===k,b=el("button",null,x[0]);if(on)hit=true;b.type="button";b.id="qkD"+x[1];b.setAttribute("aria-pressed",String(on));b.onclick=function(){date=x[1]?k:null;drawDays()};dayR.appendChild(b)});
    var i=el("input");i.type="date";i.id="qkDate";i.max=dayOf(0);i.value=date||dayOf(0);i.setAttribute("aria-label","选别的日期");if(!hit)i.className="on";i.onchange=function(){date=i.value&&i.value<dayOf(0)?i.value:null;drawDays()};dayR.appendChild(i)}
  // 备注里带金额：「奶茶 12.5」「12.5 奶茶」「奶茶$12」
  function parseNote(){var t=note.value.trim(),m=/^(.*?)(?:\s+|\s*[$¥])(\d+(?:\.\d{1,2})?)\s*(?:元|块|刀)?$/.exec(t);if(m&&m[1].trim())return {note:m[1].trim(),amt:+m[2]};
    m=/^[$¥]?(\d+(?:\.\d{1,2})?)\s*(?:元|块|刀)?\s+(\D.*)$/.exec(t);if(m)return {note:m[2].trim(),amt:+m[1]};return {note:t,amt:0}}
  function value(){var v=parseFloat(amt.value);if(v>0)return {amt:v,note:note.value.trim()};return parseNote()}
  function drawFast(){fast.textContent="";var E=window.__expenses,l=E&&E.freq?E.freq(6):[];fast.hidden=fastL.hidden=!l.length;var v=parseFloat(amt.value);
    fastL.textContent=v>0?"常记（按 "+E.money(v)+" 记）":"常记（点一下就记好）";
    l.forEach(function(x,i){var b=el("button");b.type="button";b.id="qkF"+i;b.appendChild(el("span",null,x.note));if(!(v>0))b.appendChild(el("b",null,E.money(x.amt)));
      b.onclick=function(){var w=parseFloat(amt.value);put(w>0?w:x.amt,x.cat,x.note,false)};fast.appendChild(b)})}
  function drawCats(){cats.textContent="";var E=window.__expenses,list=order.length?order:E?E.cats():[];if(!list.length)list=["其他"];if(list.indexOf(cat)<0)cat=list[0];
    list.forEach(function(c,i){var b=el("button",null,c);b.type="button";b.id="qkC"+i;b.setAttribute("aria-pressed",String(c===cat));b.onclick=function(){cat=c;touched=true;drawCats()};cats.appendChild(b)})}
  function check(){again.disabled=save.disabled=!(value().amt>0)}
  amt.oninput=function(){check();drawFast()};
  note.oninput=function(){check();if(touched)return;var E=window.__expenses,g=E&&E.guess&&E.guess(value().note);if(g&&g!==cat){cat=g;drawCats()}};
  var OPTS=[["🔥","打卡习惯","td-hab",function(){go("today","td-hab")}],["🍽","吃了什么","td-food",function(){go("today","td-food",function(){var q=$("tdFoodQ");if(q)q.focus()})}],
    ["📝","备忘","tabPlan",function(){if(window.__planOpenMemo){go("plan",null,function(){window.__planOpenMemo()})}else go("plan")}],["🙂","心情","td-mood",function(){go("today","td-mood")}]];
  OPTS.forEach(function(o,i){var b=el("button");b.type="button";b.id="qkO"+i;b.appendChild(el("i",null,o[0]));b.appendChild(el("span",null,o[1]));b.onclick=function(){close();o[3]()};b.dataset.dep=o[2];more.appendChild(b)});
  var lastFocus=null;
  function reset(){amt.value="";note.value="";touched=false;check();drawFast()}
  function open(){if(!sh.hidden)return;lastFocus=document.activeElement;var E0=window.__expenses;order=E0&&E0.catOrder?E0.catOrder():[];date=null;reset();drawCats();drawDays();hideUndo();
    var HB=[];try{HB=JSON.parse(localStorage.getItem("hidden-blocks-v1")||"[]")||[]}catch(e){}
    more.querySelectorAll("button").forEach(function(b){b.hidden=HB.indexOf(b.dataset.dep)>=0||(b.dataset.dep==="td-food"&&HB.indexOf("tabCut")>=0)});
    sh.hidden=false;fab.setAttribute("aria-expanded","true");setTimeout(function(){amt.focus()},30)}
  function close(){sh.hidden=true;fab.setAttribute("aria-expanded","false");if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
  fab.onclick=open;hx.onclick=close;
  sh.addEventListener("click",function(e){if(e.target===sh)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!sh.hidden)close()});
  /* 记好之后的提示条，带撤销 */
  var un=el("div","qk-undo"),unT=el("span"),unB=el("button",null,"撤销"),unId=null,unTm=null;un.id="qkUndo";un.hidden=true;un.setAttribute("role","status");unB.type="button";unB.id="qkUndoB";un.appendChild(unT);un.appendChild(unB);document.body.appendChild(un);
  function hideUndo(){clearTimeout(unTm);un.hidden=true;unId=null}
  function refresh(){try{window.__expensesRender&&window.__expensesRender()}catch(e){}try{window.__todayRender&&window.__todayRender()}catch(e){}setTimeout(render,50)}
  unB.onclick=function(){var E=window.__expenses,id=unId;hideUndo();if(E&&id){E.remove(id);refresh();if(!sh.hidden)drawFast();toast("已撤销")}};
  function put(v,c,n,more){var E=window.__expenses;if(!E||!(v>0)){amt.focus();return}
    var d=date||tkey(),id=E.add(v,c,n,d,"");try{localStorage.setItem("qk-last-cat",c)}catch(e){}
    var w=E.week(),dt=d===tkey()?"":(+d.slice(5,7))+"/"+(+d.slice(8))+" ";
    if(more){reset();amt.focus()}else close();
    var t0=$("toast");if(t0)t0.hidden=true;
    unT.textContent="记下了："+dt+(n||c)+" "+E.money(v)+(w.totalBudget?(w.left>=0?"，本周还能花 "+E.money(w.left):"，本周已超支 "+E.money(-w.left)):"");
    un.classList.toggle("qk-up",!!more);un.hidden=false;unId=id;clearTimeout(unTm);unTm=setTimeout(hideUndo,6000);refresh()}
  function submit(more){var x=value();if(!(x.amt>0)){amt.focus();return}put(x.amt,cat,x.note,more)}
  box.onsubmit=function(ev){ev.preventDefault();submit(false)};
  again.onclick=function(){submit(true)};
  // 链接末尾带 #add（主屏幕小组件的「记一笔」）：打开账本就直接弹出面板
  function byHash(){if(location.hash==="#add"){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}open()}
    // #plan：小组件的「看计划」，直接到日常计划
    else if(location.hash==="#plan"){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}if(!sh.hidden)close();go("plan");setTimeout(function(){window.scrollTo(0,0)},120)}}
  window.addEventListener("hashchange",byHash);byHash();
  // 云端记录晚一步到：面板开着就把「常记」补上
  var seen="";setInterval(function(){if(sh.hidden)return;var E=window.__expenses,k=E&&E.freq?JSON.stringify(E.freq(6)):"";if(k!==seen){seen=k;drawFast()}},700);
})();