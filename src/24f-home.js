/* 首页重做：顶部一张卡回答「下一件事」「本周还能花多少」；底部一个「＋ 记一笔」按钮，3 下记完一笔账 */
(function(){
  var $=function(id){return document.getElementById(id)};
  var root=$("todayView");if(!root)return;
  var D=window.__I18N_EN;if(D){var add={"下一件事":"Up next","今天还有":"Left today","件":"","查看计划":"See plan","加一件":"Add one","完成":"Done","今天的计划都完成了":"All done for today","今天还没有计划":"No plans for today yet","本周还能花":"Left to spend this week","本周已超支":"Over budget this week","本周花了":"Spent this week","预算":"Budget","今天花了":"Spent today","今天省下":"Saved today","设个每周预算":"Set a weekly budget","记一笔":"Log","花了多少":"How much","买了什么（可不填）":"What was it (optional)","保存":"Save","或者记别的":"Or log something else","打卡习惯":"Habit","吃了什么":"Food","备忘":"Memo","心情":"Mood","关闭":"Close","记下了":"Logged","本周还能花 ":"left this week: ","现在":"Now"};for(var k in add)if(!(k in D))D[k]=add[k]}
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
  var amtW=el("label","qk-amt"),amt=el("input");amtW.appendChild(el("span",null,"$"));amt.type="number";amt.id="qkAmt";amt.inputMode="decimal";amt.min="0";amt.step="0.01";amt.placeholder="0.00";amt.setAttribute("aria-label","花了多少");amtW.appendChild(amt);box.appendChild(amtW);
  var cats=el("div","qk-cats");cats.setAttribute("role","group");cats.setAttribute("aria-label","分类");box.appendChild(cats);
  var note=el("input","qk-note");note.type="text";note.id="qkNote";note.maxLength=80;note.placeholder="买了什么（可不填）";note.setAttribute("aria-label","买了什么（可不填）");box.appendChild(note);
  var save=el("button","qk-save","保存");save.type="submit";save.id="qkSave";box.appendChild(save);
  box.appendChild(el("p","qk-or","或者记别的"));
  var more=el("div","qk-more");box.appendChild(more);
  var cat=null;try{cat=localStorage.getItem("qk-last-cat")}catch(e){}
  function drawCats(){cats.textContent="";var E=window.__expenses,list=E?E.cats():[];if(!list.length)list=["其他"];if(list.indexOf(cat)<0)cat=list[0];
    list.forEach(function(c,i){var b=el("button",null,c);b.type="button";b.id="qkC"+i;b.setAttribute("aria-pressed",String(c===cat));b.onclick=function(){cat=c;drawCats()};cats.appendChild(b)})}
  function check(){var v=parseFloat(amt.value);save.disabled=!(v>0)}
  amt.oninput=check;
  var OPTS=[["🔥","打卡习惯","td-hab",function(){go("today","td-hab")}],["🍽","吃了什么","td-food",function(){go("today","td-food",function(){var q=$("tdFoodQ");if(q)q.focus()})}],
    ["📝","备忘","tabPlan",function(){if(window.__planOpenMemo){go("plan",null,function(){window.__planOpenMemo()})}else go("plan")}],["🙂","心情","td-mood",function(){go("today","td-mood")}]];
  OPTS.forEach(function(o,i){var b=el("button");b.type="button";b.id="qkO"+i;b.appendChild(el("i",null,o[0]));b.appendChild(el("span",null,o[1]));b.onclick=function(){close();o[3]()};b.dataset.dep=o[2];more.appendChild(b)});
  var lastFocus=null;
  function open(){lastFocus=document.activeElement;drawCats();amt.value="";note.value="";check();
    var HB=[];try{HB=JSON.parse(localStorage.getItem("hidden-blocks-v1")||"[]")||[]}catch(e){}
    more.querySelectorAll("button").forEach(function(b){b.hidden=HB.indexOf(b.dataset.dep)>=0||(b.dataset.dep==="td-food"&&HB.indexOf("tabCut")>=0)});
    sh.hidden=false;fab.setAttribute("aria-expanded","true");setTimeout(function(){amt.focus()},30)}
  function close(){sh.hidden=true;fab.setAttribute("aria-expanded","false");if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
  fab.onclick=open;hx.onclick=close;
  sh.addEventListener("click",function(e){if(e.target===sh)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!sh.hidden)close()});
  box.onsubmit=function(ev){ev.preventDefault();var E=window.__expenses,v=parseFloat(amt.value);if(!E||!(v>0)){amt.focus();return}
    E.add(v,cat,note.value.trim(),tkey(),"");try{localStorage.setItem("qk-last-cat",cat)}catch(e){}
    var w=E.week();close();
    toast("记下了："+cat+" "+E.money(v)+(w.totalBudget?(w.left>=0?"，本周还能花 "+E.money(w.left):"，本周已超支 "+E.money(-w.left)):""));
    try{window.__expensesRender&&window.__expensesRender()}catch(e){}try{window.__todayRender&&window.__todayRender()}catch(e){}setTimeout(render,50)};
})();