// Busan family travel tracker
window.SEED = {
  rate:0.0235,
  itinerary:[
    {id:"day-1",label:"Day 1",date:"1/14 週四",title:"釜山西面醫美日",city:"busan",items:[
      {id:"d1-1",time:"07:30",category:"交通",title:"抵達 SOTA SUITE 釜山提早入住＆補眠",note:"金海機場先買 T-money 卡、確認 WOWPASS 交通餘額；上午補眠後再進行醫美。"},
      {id:"d1-2",time:"12:15",category:"美食",title:"西面豬肉湯飯午餐",note:"醫美前一定要吃飽。"},
      {id:"d1-3",time:"14:00",category:"醫美",title:"韓國麗芬聚 PPEUM 釜山店",note:"預留約 3 小時；必帶護照正本、確認原廠探頭拆封。"},
      {id:"d1-4",time:"17:30",category:"美食",title:"西面晚餐＆樂天百貨／田浦咖啡街散步",note:"術後不喝酒、不泡熱水澡或汗蒸幕。"}
    ]},
    {id:"day-2",label:"Day 2",date:"1/15 週五",title:"慶州韓服慢遊",city:"gyeongju",items:[
      {id:"d2-1",time:"07:00",category:"起床",title:"起床梳洗準備出發",note:"穿保暖發熱衣方便內搭韓服。"},
      {id:"d2-2",time:"07:30",category:"早餐",title:"SOTA SUITE 29F 飯店早餐",note:"吃飽再出門搭車。"},
      {id:"d2-3",time:"08:15",category:"交通",title:"西面站 → 老圃站",note:"地鐵約 30 分鐘。"},
      {id:"d2-4",time:"08:50",category:"交通",title:"老圃搭高速巴士往慶州",note:"車程約 50 分鐘。"},
      {id:"d2-5",time:"09:50",category:"交通",title:"抵達慶州高速巴士站",note:"步行約 5 分鐘至花路韓服。"},
      {id:"d2-6",time:"10:00",category:"景點",title:"花路韓服（꽃길한복）",note:"地址：경북 경주시 금성로 235。"},
      {id:"d2-7",time:"10:45",category:"景點",title:"大陵苑 → 瞻星臺 → 慶州校村 → 月精橋",note:"韓服拍照與散步。"},
      {id:"d2-8",time:"14:15",category:"美食",title:"皇理團路美食與韓屋咖啡廳",note:"菜包飯、十元麵包、皇南餅。"},
      {id:"d2-9",time:"17:30",category:"景點",title:"東宮與月池夜景",note:"湖邊風大，記得戴手套。"},
      {id:"d2-10",time:"19:00",category:"交通",title:"慶州高速巴士站 → 西面",note:"約 20:30 回到西面。"}
    ]},
    {id:"day-3",label:"Day 3",date:"1/16 週六",title:"海雲台＆廣安里",city:"busan",items:[
      {id:"d3-1",time:"08:00",category:"起床",title:"悠閒起床梳洗",note:""},
      {id:"d3-2",time:"08:30",category:"早餐",title:"飯店早餐",note:""},
      {id:"d3-3",time:"10:30",category:"景點",title:"海雲台藍線公園、海雲台沙灘",note:"天空膠囊／海岸列車、尾浦／青沙浦咖啡廳。"},
      {id:"d3-4",time:"17:30",category:"景點",title:"廣安里海水浴場與廣安大橋夜景",note:"晚餐海鮮或烤肉。"}
    ]},
    {id:"day-4",label:"Day 4",date:"1/17 週日",title:"南浦洞採買＆返程",city:"busan",items:[
      {id:"d4-1",time:"08:30",category:"起床",title":"起床整理行李",note:""},
      {id:"d4-2",time:"09:00",category:"早餐",title:"飯店早餐",note:""},
      {id:"d4-3",time:"10:30",category:"交通",title:"飯店退房＆寄放行李",note:""},
      {id:"d4-4",time:"11:00",category:"景點",title:"南浦洞／西面樂天超市採買與午餐",note:"伴手禮、藥妝、泡麵、海苔。"},
      {id:"d4-5",time:"19:00",category:"交通",title:"領行李搭計程車至金海機場",note:"預留退稅、報到與安檢時間。"}
    ]}
  ],
  expenses:[
    {id:"ex-1",ledger:"shared",day:"Day 1",category:"醫美",title:"機加酒（西面 SOTA套房）",currency:"TWD",amount:23897,note:"Trip.com"},
    {id:"ex-2",ledger:"gemma",day:"Day 1",category:"醫美",title:"麗芬聚 美國音波＋手臂（預估）",currency:"KRW",amount:1200000,note:"依現場結帳修改"},
    {id:"ex-3",ledger:"shared",day:"Day 2",category:"交通",title:"老圃↔慶州高速巴士（預估）",currency:"KRW",amount:26000,note:"共同交通費"},
    {id:"ex-4",ledger:"joy",day:"Day 1",category:"醫美",title":"麗芬聚鳳凰電波（預估）",currency:"KRW",amount:2000000,note:"依現場結帳修改"}
  ],
  checklist:[
    {id:"ck-1",text:"攜帶護照正本（醫美現場退稅必備）",done:false},
    {id:"ck-2",text:"預約 1/14 14:00 麗芬聚 PPEUM 釜山店",done:false},
    {id:"ck-3",text:"確認花路韓服營業與預約",done:false},
    {id:"ck-4",text:"確認 WOWPASS 內 T-money餘額",done:false},
    {id:"ck-5",text:"抵達機場購買並儲值 T-money卡",done:false},
    {id:"ck-6",text:"醫美當日準備寬鬆短袖內搭",done:false},
    {id:"ck-7",text:"慶州冬季保暖衣物與暖暖包",done:false}
  ]
};
