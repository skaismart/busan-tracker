var COLUMNS = {
  trips:["id","name","start","end","currency","rate"],
  itinerary:["id","trip","date","time","place","note"],
  expenses:["id","trip","date","item","category","amount","currency","payer"],
  packing:["id","trip","item","owner","done"],
  bookings:["id","trip","type","title","when","code","note"]
};
function doGet(){return json({ok:true,msg:"釜山旅遊追蹤 API 運作中"});}
function doPost(e){
  try{
    var req=JSON.parse(e.postData.contents);
    var key=PropertiesService.getScriptProperties().getProperty("API_KEY");
    if(!key||req.key!==key)return json({ok:false,error:"密鑰錯誤"});
    var lock=LockService.getScriptLock();lock.waitLock(20000);
    try{
      if(req.action==="all")return json({ok:true,data:readAll()});
      if(req.action==="batch"){req.ops.forEach(applyOp);return json({ok:true});}
      if(req.action==="seed"){seed(req.data);return json({ok:true});}
      return json({ok:false,error:"未知動作"});
    }finally{lock.releaseLock();}
  }catch(err){return json({ok:false,error:String(err)});}
}
function json(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function sheet(name){
  var ss=SpreadsheetApp.getActiveSpreadsheet(),sh=ss.getSheetByName(name);
  if(!sh){sh=ss.insertSheet(name);sh.getRange(1,1,1,COLUMNS[name].length).setValues([COLUMNS[name]]).setFontWeight("bold").setNumberFormat("@");sh.setFrozenRows(1);}
  return sh;
}
function readAll(){
  var out={};Object.keys(COLUMNS).forEach(function(name){var cols=COLUMNS[name],sh=sheet(name),n=sh.getLastRow()-1;
    out[name]=n<1?[]:sh.getRange(2,1,n,cols.length).getDisplayValues().filter(function(r){return r[0];}).map(function(r){var o={};cols.forEach(function(c,i){o[c]=r[i];});return o;});
  });return out;
}
function toRow(name,obj){return COLUMNS[name].map(function(c){return obj[c]==null?"":String(obj[c]);});}
function findRow(sh,id){var n=sh.getLastRow()-1;if(n<1)return -1;var ids=sh.getRange(2,1,n,1).getDisplayValues();for(var i=0;i<ids.length;i++)if(ids[i][0]===id)return i+2;return -1;}
function applyOp(op){var sh=sheet(op.sheet);if(op.action==="upsert"){var row=toRow(op.sheet,op.row),r=findRow(sh,op.row.id);r>0?sh.getRange(r,1,1,row.length).setValues([row]):sh.appendRow(row);}else if(op.action==="delete"){var d=findRow(sh,op.id);if(d>0)sh.deleteRow(d);}}
function seed(data){Object.keys(COLUMNS).forEach(function(name){var rows=(data[name]||[]).map(function(o){return toRow(name,o);});if(rows.length)sheet(name).getRange(2,1,rows.length,COLUMNS[name].length).setValues(rows);});}
