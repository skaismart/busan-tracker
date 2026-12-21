(function(){
  "use strict";
  var API_DEFAULT="https://script.google.com/macros/s/AKfycbyfg3CsPSnOmUMjO9KFJDXRsuwRZdQJ_xDNNeauqQMQbW1_McmoZ4R6ACJCNxvSe_lGNw/exec";
  var cfg=JSON.parse(localStorage.getItem("busanSharedSync")||"null")||{url:API_DEFAULT,code:"BUSAN2027"};
  var local=JSON.parse(localStorage.getItem("busanLocalData")||"null");
  var state=local||clone(window.SEED);
  var activeDay=0;
  var $=function(s){return document.querySelector(s)};
  var $$=function(s){return Array.from(document.querySelectorAll(s))};
  function clone(v){return JSON.parse(JSON.stringify(v))}
  function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function uid(p){return p+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
  function persist(){localStorage.setItem("busanLocalData",JSON.stringify(state))}
  function money(n){return "NT$ "+Math.round(n||0).toLocaleString("zh-TW")}

  function setView(name){
    $$(".view").forEach(function(v){v.classList.toggle("active",v.id==="view-"+name)});
    $$(".nav-item").forEach(function(v){v.classList.toggle("active",v.dataset.view===name)});
  }

  function toast(t){
    var el=$("#toast");el.textContent=t;el.classList.add("show");
    window.setTimeout(function(){el.classList.remove("show")},2400);
  }

  function render(){
    renderOverview();renderItinerary();renderExpenses();renderPacking();
  }

  function renderOverview(){
    var expenses=state.expenses||[];
    var rate=parseFloat(state.rate)||0.0235;
    var total=expenses.reduce(function(sum,x){
      var amount=parseFloat(x.amount)||0;
      return sum+(x.currency==="TWD"?amount:amount*rate);
    },0);
    $("#totalExpense").textContent=money(total);
    $("#expenseCount").textContent=expenses.length+" 筆支出";
    var packing=state.checklist||[];
    var done=packing.filter(function(x){return x.done}).length;
    var pct=packing.length?Math.round(done/packing.length*100):0;
    $("#packingProgress").textContent=pct+"%";
    $("#packingCount").textContent=done+" / "+packing.length+" 已完成";
    var upcoming=(state.itinerary||[]).slice(0,4).map(function(day){
      var item=(day.items||[])[0];
      if(!item)return "";
      var map="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(item.title);
      return '<div class="upcoming-item"><span class="upcoming-date">'+esc(day.date)+'</span><div><h4>'+esc(item.title)+'</h4><p>'+esc(item.time+" · "+item.category)+'</p></div><a href="'+map+'" target="_blank" rel="noopener">地圖 ↗</a></div>';
    }).join("");
    $("#upcomingList").innerHTML=upcoming;
  }

  function renderItinerary(){
    var days=state.itinerary||[];
    $("#dayTabs").innerHTML=days.map(function(day,i){
      return '<button class="day-tab '+(i===activeDay?"active":"")+'" data-day="'+i+'">'+esc(day.label)+" · "+esc(day.date.slice(0,6))+"</button>";
    }).join("") || '<span class="muted">尚未載入行程</span>';
    var day=days[activeDay]||days[0];
    if(!day){$("#timeline").innerHTML='<div class="empty">尚未有行程資料</div>';return}
    $("#timeline").innerHTML=(day.items||[]).map(function(item){
      var map="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(item.title);
      return '<article class="timeline-item"><input class="edit-time" type="time" value="'+esc(item.time)+'" data-edit-time="'+esc(item.id)+'"><span class="timeline-dot"></span><div class="timeline-main"><input class="edit-title" value="'+esc(item.title)+'" data-edit-title="'+esc(item.id)+'" aria-label="行程名稱"><textarea class="edit-note" rows="2" data-edit-note="'+esc(item.id)+'" aria-label="行程備註">'+esc(item.note||"")+'</textarea><a href="'+map+'" target="_blank" rel="noopener">在地圖查看活動／地點 ↗</a></div><button class="timeline-actions" data-delete-item="'+esc(item.id)+'" title="刪除">×</button></article>';
    }).join("");
  }

  function renderExpenses(){
    var list=state.expenses||[],rate=parseFloat(state.rate)||0.0235;
    $("#rateDisplay").textContent="1 KRW = "+rate+" TWD";
    var sums={shared:0,gemma:0,joy:0};
    list.forEach(function(x){
      var amount=parseFloat(x.amount)||0,twd=x.currency==="TWD"?amount:amount*rate;
      var ledger=String(x.ledger||"shared").toLowerCase();
      if(!sums[ledger])sums[ledger]=0;sums[ledger]+=twd;
    });
    $("#sharedExpense").textContent=money(sums.shared);
    $("#gemmaExpense").textContent=money(sums.gemma);
    $("#joyExpense").textContent=money(sums.joy);
    var total=list.reduce(function(sum,x){var a=parseFloat(x.amount)||0;return sum+(x.currency==="TWD"?a:a*rate)},0);
    $("#totalExpense").textContent=money(total);
    $("#expenseList").innerHTML=list.map(function(x){
      var amount=parseFloat(x.amount)||0,twd=x.currency==="TWD"?amount:amount*rate;
      return '<div class="expense-row"><b>'+esc(x.day||"")+'</b><div><h4>'+esc(x.title)+'</h4><p>'+esc(x.category)+" · "+esc(x.note||"")+'</p></div><strong>'+money(twd)+'<small> · '+esc((x.currency||"TWD")+" "+amount.toLocaleString("zh-TW"))+'</small></strong><button data-delete-expense="'+esc(x.id)+'">×</button></div>';
    }).join("")||'<div class="empty">尚無支出紀錄</div>';
  }

  function renderPacking(){
    var list=state.checklist||[],done=list.filter(function(x){return x.done}).length,pct=list.length?Math.round(done/list.length*100):0;
    $("#packingBar").style.width=pct+"%";
    $("#packingProgress").textContent=pct+"%";
    $("#packingCount").textContent=done+" / "+list.length+" 已完成";
    $("#packingList").innerHTML=list.map(function(x){
      return '<label class="packing-row '+(x.done?"done":"")+'"><input type="checkbox" data-check="'+esc(x.id)+'" '+(x.done?"checked":"")+'><span>'+esc(x.text)+'</span><button type="button" data-delete-check="'+esc(x.id)+'">×</button></label>';
    }).join("")||'<div class="empty">尚無行李項目</div>';
  }

  function sync(){
    if(!cfg.url){$("#sideSync").textContent="本機模式";return}
    $("#sideSync").textContent="同步中";
    fetch(cfg.url+"?code="+encodeURIComponent(cfg.code||"BUSAN2027"),{cache:"no-store"})
      .then(function(r){if(!r.ok)throw Error("sync");return r.json()})
      .then(function(j){
        if(j.status==="ok"&&j.data){
          var shared=j.data;
          state={rate:shared.rate,itinerary:shared.itinerary||[],expenses:shared.expenses||[],checklist:shared.checklist||[]};
          persist();render();
          $("#sideSync").textContent="已同步";
          toast("已取得最新共享行程");
        }
      }).catch(function(){
        $("#sideSync").textContent="離線";
        render();
      });
  }

  var pushTimer=null;
  function pushToCloud(showSuccess){
    if(!cfg.url)return;
    $("#sideSync").textContent="同步中";
    clearTimeout(pushTimer);
    pushTimer=setTimeout(function(){
      fetch(cfg.url,{
        method:"POST",
        headers:{"Content-Type":"text/plain;charset=utf-8"},
        body:JSON.stringify({code:cfg.code||"BUSAN2027",data:state})
      }).then(function(r){if(!r.ok)throw Error("sync");return r.json()})
      .then(function(j){
        if(j.status!=="ok")throw Error(j.message||"雲端寫入失敗");
        $("#sideSync").textContent="已同步";
        if(showSuccess)toast("已同步給所有旅伴");
      }).catch(function(){
        $("#sideSync").textContent="離線，已保留本機";
        toast("雲端暫時無法更新，已保留在此手機");
      });
    },700);
  }

  document.addEventListener("click",function(e){
    var nav=e.target.closest("[data-view]");
    if(nav&&nav.dataset.view)setView(nav.dataset.view);
    var day=e.target.closest("[data-day]");
    if(day){activeDay=parseInt(day.dataset.day,10);renderItinerary()}
    var delExpense=e.target.closest("[data-delete-expense]");
    if(delExpense){state.expenses=state.expenses.filter(function(x){return x.id!==delExpense.dataset.deleteExpense});persist();render();pushToCloud(true)}
    var delCheck=e.target.closest("[data-delete-check]");
    if(delCheck){state.checklist=state.checklist.filter(function(x){return x.id!==delCheck.dataset.deleteCheck});persist();render();pushToCloud(true)}
    var delItem=e.target.closest("[data-delete-item]");
    if(delItem){
      (state.itinerary||[]).forEach(function(day){day.items=(day.items||[]).filter(function(x){return x.id!==delItem.dataset.deleteItem})});
      persist();renderItinerary();pushToCloud(true);
    }
  });

  document.addEventListener("change",function(e){
    var check=e.target.dataset.check;
    if(check){var item=state.checklist.find(function(x){return x.id===check});if(item){item.done=e.target.checked;persist();renderPacking();pushToCloud(true)}}
    var timeId=e.target.dataset.editTime;
    var titleId=e.target.dataset.editTitle;
    var noteId=e.target.dataset.editNote;
    var changedId=timeId||titleId||noteId;
    if(changedId){
      for(var d=0;d<(state.itinerary||[]).length;d++){
        var row=(state.itinerary[d].items||[]).find(function(x){return x.id===changedId});
        if(row){
          if(timeId)row.time=e.target.value;
          if(titleId)row.title=e.target.value;
          if(noteId)row.note=e.target.value;
          persist();pushToCloud(true);break;
        }
      }
    }
  });

  $("#addItemBtn").addEventListener("click",function(){
    var day=state.itinerary[activeDay]||state.itinerary[0];if(!day)return;
    var title=prompt("景點／活動名稱");if(!title)return;
    var time=prompt("時間（例如 10:30）","10:30")||"";
    day.items.push({id:uid("d"),time:time,category:"行程",title:title,note:""});
    persist();renderItinerary();pushToCloud(true);toast("已新增行程");
  });
  $("#addExpenseBtn").addEventListener("click",function(){
    var title=prompt("支出項目");if(!title)return;
    var amount=parseFloat(prompt("金額（KRW）","0")||"0");if(!amount)return;
    var currency=confirm("按「確定」表示 KRW，按「取消」表示 TWD")?"KRW":"TWD";
    state.expenses.push({id:uid("ex"),ledger:"shared",day:"Day",category:"其他",title:title,currency:currency,amount:amount,note:"從網頁新增"});
    persist();renderExpenses();pushToCloud(true);toast("已新增支出");
  });
  $("#addPackingBtn").addEventListener("click",function(){
    var text=prompt("新增行李物品");if(!text)return;
    state.checklist.push({id:uid("ck"),text:text,done:false});persist();renderPacking();pushToCloud(true);toast("已新增物品");
  });
  $("#refreshBtn").addEventListener("click",sync);
  $("#settingsBtn").addEventListener("click",function(){
    $("#apiUrl").value=cfg.url||API_DEFAULT;$("#tripCode").value=cfg.code||"BUSAN2027";$("#settingsDialog").showModal();
  });
  $("#saveSettings").addEventListener("click",function(){
    cfg={url:$("#apiUrl").value.trim(),code:$("#tripCode").value.trim()};
    localStorage.setItem("busanSharedSync",JSON.stringify(cfg));sync();
  });
  $("#shareBtn").addEventListener("click",function(){
    if(navigator.share)navigator.share({title:document.title,url:location.href}).catch(function(){});
    else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){toast("分享網址已複製")});
  });
  $("#weatherBtn").addEventListener("click",function(){
    var url="https://api.open-meteo.com/v1/forecast?latitude=35.1796&longitude=129.0756&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FSeoul&forecast_days=7";
    $("#weatherCard").textContent="載入天氣中...";
    fetch(url).then(function(r){return r.json()}).then(function(j){
      $("#weatherCard").innerHTML=j.daily.time.map(function(d,i){return '<b>'+d.slice(5).replace("-","/")+'</b> '+Math.round(j.daily.temperature_2m_min[i])+"°/"+Math.round(j.daily.temperature_2m_max[i])+"°C · 降雨 "+(j.daily.precipitation_probability_max[i]||0)+"%"}).join("<br>");
    }).catch(function(){$("#weatherCard").textContent="無法取得即時天氣"});
  });

  render();sync();
  window.setInterval(sync,30000);
})();
