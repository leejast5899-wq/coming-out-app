/*! Vespa Pride 3D | bundles three.js r181 (c) 2010-2025 three.js authors, fflate (c) Arjun Barrett, qrcode-generator (c) Kazuhiko Arase, MIT License: see three.LICENSE.txt next to this file */
(()=>{var _g=Object.defineProperty;var bg=(i,t)=>{for(var e in t)_g(i,e,{get:t[e],enumerable:!0})};var il={};bg(il,{APP_TITLE:()=>Mg,CALIPERS:()=>Fi,CAMERAS:()=>So,CREATOR_CREDIT:()=>Vh,CURATED_PRESETS:()=>el,DEFAULT_STATE:()=>_e,DISCS:()=>_o,EXHAUSTS:()=>Bi,FINISHES:()=>Za,FOCUS:()=>Gh,GRAPHICS:()=>ys,GRIPS:()=>Vr,LIVERIES:()=>Ve,MIRRORS:()=>zr,MODELS:()=>Hn,PARTS:()=>ki,RACKS:()=>ja,RIMS:()=>kr,SADDLES:()=>Ja,SHOCKS:()=>Oi,SHOWROOMS:()=>Mo,SIDE_PANEL_MQ:()=>yo,STICKERS:()=>Qa,STOCK_STATE:()=>Wh,TIRES:()=>Ka,TRIMS:()=>Hr,UNDERGLOWS:()=>tl,WINDSHIELDS:()=>bo,buildRandomState:()=>Xh,calcBudget:()=>dr,decodeStateFromHash:()=>nl,encodeStateToHash:()=>Eo,findById:()=>ne,formatNTD:()=>yi,sanitizePlate:()=>wo,sanitizeState:()=>fr});var yo="(min-width: 901px), (min-width: 640px) and (max-height: 540px)",Vh="Designed by 大傳 3B B3233508 徐子薇",Mg="Vespa Pride 3D 酷兒改裝工坊",Hn=[{id:"sprint",label:"Sprint 150 六角運動",short:"Sprint 150",desc:"六角頭燈，俐落車尾"},{id:"primavera",label:"Primavera 150 春天經典",short:"Primavera 150",desc:"圓燈，梨形大屁股"},{id:"gts",label:"GTS 300 Super 旗艦",short:"GTS 300",desc:"寬版車體，鯊魚鰓，雙避震"},{id:"v946",label:"Vespa 946 懸浮概念",short:"Vespa 946",desc:"單臂懸浮座，鏤空車尾"},{id:"px",label:"PX 150 老偉士鐵殼",short:"PX 150",desc:"方正鐵殼、小輪徑，腿盾內掛備胎",wide:!0}],Ve=[{id:"rainbow",label:"經典六色彩虹",short:"經典彩虹",colors:["#e5232b","#ff8a1f","#ffd91a","#12964b","#2050c8","#7a2a94"],base:"#fffdf8",stripes:["#e5232b","#ff8a1f","#ffd91a","#12964b","#2050c8","#7a2a94"],stage:"#f5b8cf",ink:"#3a1a5e",css:"linear-gradient(135deg,#e5232b,#ff8a1f,#ffd91a,#12964b,#2050c8,#7a2a94)"},{id:"lesbian",label:"日落粉橘紫",short:"日落粉橘紫",colors:["#d52d00","#f07a2c","#ffa566","#fff1e8","#d968a8","#a30262"],base:"#9c1259",stripes:["#d52d00","#ff7f30","#ffb479","#fff4ec","#ee9ac6"],stage:"#ffc99c",ink:"#6e0c3f",css:"linear-gradient(135deg,#d52d00,#ff9a56,#fff,#d162a4,#a30262)"},{id:"bi",label:"粉紫藍霓虹",short:"粉紫藍",colors:["#e0107c","#e0107c","#9b4f96","#1c3fc0","#1c3fc0"],base:"#2a2f9e",stripes:["#f01f86","#f01f86","#b06cc4","#7f9bff","#7f9bff"],stage:"#cfc0f4",ink:"#24206e",css:"linear-gradient(135deg,#d60270,#9b4f96,#0038a8)"},{id:"trans",label:"糖果粉藍白",short:"糖果粉藍白",colors:["#5bcefa","#f5a9b8","#ffffff","#f5a9b8","#5bcefa"],base:"#7fd4f5",stripes:["#ffffff","#f79db4","#ffffff","#f79db4","#ffffff"],stage:"#ffdce5",ink:"#0f4f70",css:"linear-gradient(135deg,#5bcefa,#f5a9b8,#ffffff)"},{id:"holo",label:"極光變色龍",short:"極光變色龍",colors:["#22d3ee","#a855f7","#ec4899","#fde047","#34d399"],base:"#cfd3ea",stripes:["#19c3e0","#9a4af0","#ea3f95","#fdd835","#2cc48e"],stage:"#bfece6",ink:"#3f1f86",iridescent:!0,css:"linear-gradient(135deg,#22d3ee,#c084fc,#f472b6,#fde047)"},{id:"mint",label:"義式薄荷綠",short:"薄荷綠",colors:["#2f9e84","#5cc9ae","#bfeedd"],base:"#4bb99e",stripes:["#fff6e2","#1f6f5d","#fff6e2"],stage:"#ffe09a",ink:"#124c40",css:"#4bb99e"}],ys=[{id:"stripe",label:"賽車拉花",short:"拉花"},{id:"fade",label:"全車漸層",short:"漸層"},{id:"solid",label:"素色",short:"素色"}],Za=[{id:"gloss",label:"亮面烤漆",short:"亮面"},{id:"matte",label:"絲絨消光",short:"消光"},{id:"pearl",label:"金屬珠光",short:"珠光"}],Ja=[{id:"#8b4e2b",label:"焦糖棕座",short:"焦糖棕"},{id:"#ede0cf",label:"奶油白座",short:"奶油白"},{id:"#1a1d24",label:"暗夜黑座",short:"暗夜黑"},{id:"#6b2152",label:"莓果紫座",short:"莓果紫"}],Fi=[{id:"stock",label:"原廠銀色單二",short:"原廠單二",price:0,color:"#94a3b8"},{id:"brembo_red",label:"Brembo 競技紅對四",short:"Brembo 紅",price:6800,color:"#dc2626",hot:!0},{id:"brembo_gold",label:"Brembo 競技金對四",short:"Brembo 金",price:7200,color:"#eab308",hot:!0},{id:"cnc_rainbow",label:"CNC 彩鈦彩虹輻射",short:"CNC 彩鈦",price:11800,color:"#a855f7",hot:!0,ti:!0}],_o=[{id:"stock",label:"原廠圓碟",short:"原廠圓碟",price:0},{id:"goldwave",label:"金心浪花浮動碟",short:"浪花碟",price:4500},{id:"drilled",label:"打孔競技浮動碟",short:"打孔碟",price:5200}],Oi=[{id:"stock",label:"原廠黑彈簧",short:"原廠避震",price:0,spring:"#18181b",res:"#475569"},{id:"ohlins",label:"Öhlins 黃彈簧金瓶",short:"Öhlins",price:18500,spring:"#facc15",res:"#f59e0b"},{id:"rpm",label:"RPM 陽極紫紅掛瓶",short:"RPM 紫紅",price:9800,spring:"#e11d48",res:"#9333ea"},{id:"ti",label:"彩鈦漸層掛瓶避震",short:"彩鈦掛瓶",price:13600,spring:"#22d3ee",res:"#a855f7"}],Bi=[{id:"stock",label:"原廠鍍鉻管",short:"原廠管",price:0,flame:"#fbbf24"},{id:"akrapovic",label:"Akrapovič 蠍子碳纖",short:"蠍子碳纖",price:13e3,flame:"#fb923c"},{id:"polini",label:"Polini 運動斜口",short:"Polini 斜口",price:9500,flame:"#38bdf8"},{id:"ti",label:"手工藍紫金燒鈦管",short:"手工燒鈦",price:16800,flame:"#60a5fa"}],kr=[{id:"silver",label:"經典銀框",short:"經典銀框",price:0},{id:"black",label:"黑化鍛造框",short:"黑化鍛造",price:5600},{id:"rainbow",label:"炫彩電鍍框",short:"炫彩電鍍",price:7800}],Ka=[{id:"white",label:"復古白邊胎",short:"白邊胎",color:"#f8fafc"},{id:"black",label:"純黑熱熔胎",short:"純黑胎",color:"#18181b"},{id:"neon",label:"霓虹反光邊",short:"霓虹邊",color:"#ff4d8d"}],zr=[{id:"round_chrome",label:"圓形鍍鉻長鏡",short:"圓形長鏡",price:0},{id:"horn_black",label:"黑化牛角刀鋒",short:"牛角刀鋒",price:2400},{id:"bar_end",label:"復古端子鏡 Bar-End",short:"端子鏡",price:3200},{id:"hex_ti",label:"彩鈦陽極六角",short:"彩鈦六角",price:3800}],Hr=[{id:"chrome",label:"亮銀鍍鉻",short:"鍍鉻",price:0,color:"#e2e8f0"},{id:"black",label:"全車黑化",short:"黑化",price:3500,color:"#1e1e24"},{id:"titanium",label:"彩鈦燒色",short:"彩鈦",price:5200,color:"#ffffff",ti:!0},{id:"gold",label:"奢華亮金",short:"亮金",price:4800,color:"#fbbf24"}],Vr=[{id:"stock",label:"原廠拉桿",short:"原廠拉桿",price:0,lever:"#cbd5e1",grip:"#18181b"},{id:"redgold",label:"紅金 CNC 拉桿",short:"紅金 CNC",price:1800,lever:"#ef4444",grip:"#eab308"},{id:"purple",label:"粉紫陽極握把",short:"粉紫陽極",price:1800,lever:"#c084fc",grip:"#ec4899"}],bo=[{id:"none",label:"無風鏡",short:"無風鏡",price:0},{id:"smoke",label:"燻黑短風鏡",short:"燻黑短鏡",price:2800},{id:"tall",label:"透明長風鏡",short:"透明長鏡",price:3400}],ja=[{id:"flag",label:"彩虹旗",short:"彩虹旗"},{id:"case",label:"復古皮箱",short:"復古皮箱"},{id:"basket",label:"向日葵籃",short:"向日葵籃"},{id:"none",label:"無配件",short:"無貨架"}],Qa=[{id:"LOVE WINS",label:"LOVE WINS"},{id:"PROUD",label:"PROUD"},{id:"TAIPEI PRIDE",label:"TAIPEI"},{id:"RIDE FREE",label:"RIDE FREE"}],tl=[{id:"rainbow",label:"彩虹氛圍"},{id:"#ff4d8d",label:"霓虹粉光"},{id:"off",label:"關閉"}],Mo=[{id:"studio",label:"彩色攝影棚",short:"彩色攝影棚",icon:"studio",desc:"背景跟著塗裝換色",light:!0},{id:"ximen",label:"西門霓虹",short:"西門霓虹",icon:"night",desc:"直式招牌與濕地倒影",light:!1},{id:"crosswalk",label:"彩虹斑馬線",short:"彩虹斑馬線",icon:"pride",desc:"白天的六色路口",light:!0},{id:"sunset",label:"日落海濱",short:"日落海濱",icon:"sunset",desc:"夕陽剛好在海平面",light:!1}],So=[{id:"hero",label:"全景",pos:[2.42,1.36,3.62],look:[-.19,.68,0],alignBike:!1},{id:"front",label:"車頭",pos:[2.3,1.3,1.25],look:[.4,.92,0],alignBike:!0},{id:"brake",label:"卡鉗",pos:[1.42,.46,1.15],look:[.72,.3,.1],alignBike:!0},{id:"rear",label:"車尾",pos:[-2.45,1.05,1.95],look:[-.62,.55,0],alignBike:!0},{id:"cockpit",label:"騎士視角",pos:[-.72,1.62,.02],look:[.52,.98,0],alignBike:!0},{id:"top",label:"俯視",pos:[.3,4.6,1.7],look:[-.05,.45,0],alignBike:!1}],ki={tail:{label:"車身",key:"livery",list:"LIVERIES",tab:"model",sec:"livery",cam:"rear",anchor:[-.8,.7,.06],explode:[-.1,.16,0]},cowlR:{label:"側蓋塗裝",key:"livery",list:"LIVERIES",tab:"model",sec:"livery",cam:"hero",anchor:[-.45,.52,.24],explode:[0,.02,.52]},cowlL:{label:"側蓋塗裝",key:"livery",list:"LIVERIES",tab:"model",sec:"livery",cam:"hero",anchor:[-.45,.52,-.24],explode:[0,.02,-.52]},seat:{label:"坐墊",key:"saddle",list:"SADDLES",tab:"model",sec:"saddle",view:{pos:[-1.35,1.55,1.45],look:[-.4,.76,0]},anchor:[-.4,.81,0],explode:[-.02,.44,0]},shield:{label:"前貼紙",key:"sticker",list:"STICKERS",tab:"exterior",sec:"sticker",cam:"front",anchor:[.44,.8,.12],explode:[.1,.1,0]},floor:{label:"底盤",key:"underglow",list:"UNDERGLOWS",tab:"exterior",sec:"light",cam:"hero",anchor:[.08,.22,.18],explode:[0,0,0]},head:{label:"車頭",key:"headlight",tab:"exterior",sec:"light",cam:"front",anchor:[.46,1.03,.04],explode:[.1,.34,0]},controls:{label:"拉桿握把",key:"grip",list:"GRIPS",tab:"exterior",sec:"grip",cam:"cockpit",anchor:[.31,1.02,.31],explode:[.1,.34,0]},mirrors:{label:"後照鏡",key:"mirror",list:"MIRRORS",tab:"exterior",sec:"mirror",cam:"front",anchor:[.32,1.14,.36],explode:[.02,.56,0]},windshield:{label:"風鏡",key:"windshield",list:"WINDSHIELDS",tab:"exterior",sec:"screen",cam:"front",anchor:[.42,1.26,0],explode:[.34,.5,0]},fender:{label:"前土除",key:"livery",list:"LIVERIES",tab:"model",sec:"livery",cam:"front",anchor:[.8,.5,0],explode:[.3,.26,0]},wheelF:{label:"輪框",key:"rim",list:"RIMS",tab:"chassis",sec:"rim",cam:"brake",anchor:[.9,.3,.06],explode:[.42,0,0]},disc:{label:"碟盤",key:"disc",list:"DISCS",tab:"chassis",sec:"disc",cam:"brake",anchor:[.8,.26,.09],explode:[.42,0,.26]},caliper:{label:"卡鉗",key:"caliper",list:"CALIPERS",tab:"chassis",sec:"caliper",cam:"brake",anchor:[.66,.19,.09],explode:[.42,0,.46]},forkShock:{label:"前避震",key:"shock",list:"SHOCKS",tab:"chassis",sec:"shock",cam:"brake",anchor:[.66,.38,.13],explode:[.2,.04,.3]},wheelR:{label:"後輪",key:"tire",list:"TIRES",tab:"chassis",sec:"rim",cam:"rear",anchor:[-.66,.1,.05],explode:[-.4,0,0]},engine:{label:"後避震",key:"shock",list:"SHOCKS",tab:"chassis",sec:"shock",cam:"rear",anchor:[-.6,.25,0],explode:[0,0,0]},exhaust:{label:"排氣管",key:"exhaust",list:"EXHAUSTS",tab:"chassis",sec:"exhaust",view:{pos:[-1.95,.72,1.75],look:[-.8,.34,.12]},anchor:[-.86,.33,.24],explode:[-.12,0,.44]},crashbar:{label:"保桿",key:"crashbar",tab:"exterior",sec:"light",cam:"hero",anchor:[-.42,.43,.3],explode:[0,0,0]},rack:{label:"後貨架",key:"rack",list:"RACKS",tab:"exterior",sec:"rack",cam:"rear",anchor:[-.96,.83,.1],explode:[-.3,.42,0]}},Gh={model:"hero",livery:"hero",graphic:"hero",finish:"hero",saddle:"part:seat",caliper:"brake",disc:"brake",shock:"brake",exhaust:"part:exhaust",rim:"brake",tire:"brake",mirror:"front",trim:"hero",grip:"cockpit",windshield:"front",rack:"rear",sticker:"front",underglow:"hero",showroom:"hero"},_e={model:"sprint",livery:"rainbow",graphic:"stripe",finish:"gloss",saddle:"#8b4e2b",caliper:"brembo_red",disc:"goldwave",shock:"ohlins",exhaust:"akrapovic",rim:"black",tire:"white",mirror:"bar_end",trim:"chrome",grip:"redgold",windshield:"smoke",rack:"flag",sticker:"LOVE WINS",crashbar:!0,headlight:!0,underglow:"rainbow",showroom:"studio",plate:"PRIDE-946"},Wh={model:"primavera",livery:"mint",graphic:"solid",finish:"gloss",saddle:"#8b4e2b",caliper:"stock",disc:"stock",shock:"stock",exhaust:"stock",rim:"silver",tire:"white",mirror:"round_chrome",trim:"chrome",grip:"stock",windshield:"none",rack:"none",sticker:"PROUD",crashbar:!1,headlight:!0,underglow:"off",showroom:"studio",plate:"VESPA-150"},el=[{id:"preset-sprint-ximen",name:"西門霓虹滿配 Sprint",tag:"夜店風",state:{..._e,model:"sprint",livery:"holo",graphic:"fade",finish:"pearl",saddle:"#1a1d24",caliper:"cnc_rainbow",disc:"drilled",shock:"ohlins",exhaust:"ti",rim:"rainbow",tire:"neon",mirror:"hex_ti",trim:"titanium",grip:"purple",windshield:"smoke",rack:"flag",sticker:"TAIPEI PRIDE",crashbar:!0,headlight:!0,underglow:"rainbow",showroom:"ximen",plate:"XIMEN-88"}},{id:"preset-px-mint",name:"復古薄荷手排 PX 150",tag:"老派",state:{..._e,model:"px",livery:"mint",graphic:"stripe",finish:"gloss",saddle:"#8b4e2b",caliper:"brembo_gold",disc:"goldwave",shock:"rpm",exhaust:"polini",rim:"silver",tire:"white",mirror:"round_chrome",trim:"gold",grip:"redgold",windshield:"tall",rack:"case",sticker:"RIDE FREE",crashbar:!0,headlight:!0,underglow:"off",showroom:"sunset",plate:"OLD-1977"}},{id:"preset-946-studio",name:"懸浮糖果 Vespa 946",tag:"甜的",state:{..._e,model:"v946",livery:"trans",graphic:"stripe",finish:"pearl",saddle:"#ede0cf",caliper:"brembo_red",disc:"drilled",shock:"ti",exhaust:"akrapovic",rim:"black",tire:"black",mirror:"bar_end",trim:"black",grip:"stock",windshield:"none",rack:"basket",sticker:"LOVE WINS",crashbar:!1,headlight:!0,underglow:"#ff4d8d",showroom:"studio",plate:"946-LOVE"}},{id:"preset-gts-sunset",name:"日落長途 GTS 300",tag:"環島",state:{..._e,model:"gts",livery:"lesbian",graphic:"stripe",finish:"pearl",saddle:"#ede0cf",caliper:"brembo_gold",disc:"drilled",shock:"ohlins",exhaust:"ti",rim:"silver",tire:"white",mirror:"round_chrome",trim:"chrome",grip:"stock",windshield:"tall",rack:"case",sticker:"RIDE FREE",crashbar:!0,headlight:!0,underglow:"off",showroom:"sunset",plate:"ROAD-300"}}],ne=(i,t)=>i.find(e=>e.id===t)||i[0];function wo(i){return String(i??"").toUpperCase().replace(/[^A-Z0-9\-\s]/g,"").trim().slice(0,10)||"PRIDE-946"}function fr(i){if(!i||typeof i!="object")return{..._e};let t=(e,n,r)=>e.some(s=>s.id===n)?n:r;return{model:t(Hn,i.model,_e.model),livery:t(Ve,i.livery,_e.livery),graphic:t(ys,i.graphic,_e.graphic),finish:t(Za,i.finish,_e.finish),saddle:t(Ja,i.saddle,_e.saddle),caliper:t(Fi,i.caliper,_e.caliper),disc:t(_o,i.disc,_e.disc),shock:t(Oi,i.shock,_e.shock),exhaust:t(Bi,i.exhaust,_e.exhaust),rim:t(kr,i.rim,_e.rim),tire:t(Ka,i.tire,_e.tire),mirror:t(zr,i.mirror,_e.mirror),trim:t(Hr,i.trim,_e.trim),grip:t(Vr,i.grip,_e.grip),windshield:t(bo,i.windshield,_e.windshield),rack:t(ja,i.rack,_e.rack),sticker:t(Qa,i.sticker,_e.sticker),crashbar:typeof i.crashbar=="boolean"?i.crashbar:_e.crashbar,headlight:typeof i.headlight=="boolean"?i.headlight:_e.headlight,underglow:t(tl,i.underglow,_e.underglow),showroom:t(Mo,i.showroom,_e.showroom),plate:wo(i.plate??_e.plate)}}function dr(i){let t=[["卡鉗",ne(Fi,i.caliper)],["碟盤",ne(_o,i.disc)],["避震",ne(Oi,i.shock)],["排氣管",ne(Bi,i.exhaust)],["輪框",ne(kr,i.rim)],["後照鏡",ne(zr,i.mirror)],["飾條",ne(Hr,i.trim)],["拉桿",ne(Vr,i.grip)],["風鏡",ne(bo,i.windshield)]],e=[],n=0;for(let[r,s]of t)s.price>0&&(n+=s.price,e.push({category:r,label:s.short||s.label,price:s.price}));return{total:n,items:e}}function yi(i){return"NT$ "+Number(i||0).toLocaleString("en-US")}function Ke(i,t){let e=i.length>1?i.filter(n=>n.id!==t):i;return e[Math.floor(Math.random()*e.length)].id}function Xh(i=_e){return{...i,model:Ke(Hn,i.model),livery:Ke(Ve,i.livery),graphic:Ke(ys),finish:Ke(Za),saddle:Ke(Ja),caliper:Ke(Fi),disc:Ke(_o),shock:Ke(Oi),exhaust:Ke(Bi),rim:Ke(kr),tire:Ke(Ka),mirror:Ke(zr),trim:Ke(Hr),grip:Ke(Vr),windshield:Ke(bo),rack:Ke(ja),sticker:Ke(Qa),crashbar:Math.random()>.25,headlight:!0,underglow:Ke(tl),plate:wo(i.plate)}}var Sg=[["m","model"],["l","livery"],["f","finish"],["sa","saddle"],["c","caliper"],["d","disc"],["sh","shock"],["e","exhaust"],["r","rim"],["t","tire"],["mi","mirror"],["tr","trim"],["g","grip"],["w","windshield"],["rk","rack"],["st","sticker"],["cb","crashbar"],["hl","headlight"],["ug","underglow"],["sr","showroom"],["p","plate"]],wg="2",Ya=[["model",Hn],["livery",Ve],["graphic",ys],["finish",Za],["saddle",Ja],["caliper",Fi],["disc",_o],["shock",Oi],["exhaust",Bi],["rim",kr],["tire",Ka],["mirror",zr],["trim",Hr],["grip",Vr],["windshield",bo],["rack",ja],["sticker",Qa],["underglow",tl],["showroom",Mo]];function Eo(i){let t=Ya.map(([n,r])=>Math.max(0,r.findIndex(s=>s.id===i[n])).toString(36)).join(""),e=((i.crashbar?1:0)+(i.headlight?2:0)).toString(36);return`#c=${wg}${t}${e}.${encodeURIComponent(i.plate)}`}function Eg(i){let t=i.match(/[#&]c=2([0-9a-z]+)\.([^&]*)/);if(!t||t[1].length!==Ya.length+1)return null;let e={};Ya.forEach(([r,s],o)=>{var a;e[r]=(a=s[parseInt(t[1][o],36)])==null?void 0:a.id});let n=parseInt(t[1][Ya.length],36);return e.crashbar=!!(n&1),e.headlight=!!(n&2),e.plate=decodeURIComponent(t[2]),fr(e)}function nl(i){if(!i)return null;try{if(/[#&]c=2/.test(i))return Eg(i);let t=i.match(/[#&]b=([^&]+)/);if(!t)return null;let e=new URLSearchParams(decodeURIComponent(t[1])),n={graphic:"fade"};for(let[r,s]of Sg){if(!e.has(r))continue;let o=e.get(r);n[s]=s==="crashbar"||s==="headlight"?o==="1"||o==="true":o}return fr(n)}catch{return null}}var Nd=0,Lu=1,Fd=2;var Du=1,lc=2,Ai=3,Wn=0,$e=1,Me=2,Ri=0,$i=1,Ci=2,Uu=3,Nu=4,Od=5,_r=100,Bd=101,kd=102,zd=103,Hd=104,Vd=200,Gd=201,Wd=202,Xd=203,Ll=204,Dl=205,qd=206,$d=207,Yd=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,t0=214,cc=0,hc=1,uc=2,Zr=3,fc=4,dc=5,pc=6,mc=7,gc=0,e0=1,n0=2,tr=0,i0=1,r0=2,s0=3,o0=4,a0=5,l0=6,xc=7;var Fu=300,ns=301,is=302,vc=303,yc=304,va=306,Bs=1e3,bi=1001,Ul=1002,Nn=1003,c0=1004;var ya=1005;var wn=1006,_c=1007;var Pi=1008;var ui=1009,Ou=1010,Bu=1011,no=1012,bc=1013,wr=1014,fi=1015,er=1016,Mc=1017,Sc=1018,io=1020,ku=35902,zu=35899,Hu=1021,Vu=1022,ti=1023,ks=1026,ro=1027,wc=1028,Ec=1029,Tc=1030,Ac=1031;var Rc=1033,_a=33776,ba=33777,Ma=33778,Sa=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Uc=37492,Nc=37496,Fc=37808,Oc=37809,Bc=37810,kc=37811,zc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,$c=37819,Yc=37820,Zc=37821,Jc=36492,Kc=36494,jc=36495,Qc=36283,th=36284,eh=36285,nh=36286;var Ho=2300,Nl=2301,Il=2302,yu=2400,_u=2401,bu=2402;var h0=3200,u0=3201;var ih=0,f0=1,di="",mn="srgb",Jr="srgb-linear",Vo="linear",Ae="srgb";var $r=7680;var Mu=519,d0=512,p0=513,m0=514,Gu=515,g0=516,x0=517,v0=518,y0=519,Fl=35044,nr=35048;var Wu="300 es",hi=2e3,Go=2001;function Xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=Wo("canvas");return i.style.display="block",i}var nd={},zs=null;function Xo(...i){let t="THREE."+i.shift();zs?zs("log",t,...i):console.log(t,...i)}function ee(...i){let t="THREE."+i.shift();zs?zs("warn",t,...i):console.warn(t,...i)}function ae(...i){let t="THREE."+i.shift();zs?zs("error",t,...i):console.error(t,...i)}function Hs(...i){let t=i.join(" ");t in nd||(nd[t]=!0,ee(...i))}function b0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Oo=Math.PI/180,Vs=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function Tg(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ag(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function Rg(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function Cg(i,t=1){return t-Math.abs(qu(i,t*2)-t)}function Pg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ig(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Lg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dg(i,t){return i+Math.random()*(t-i)}function Ug(i){return i*(.5-Math.random())}function Ng(i){i!==void 0&&(id=i);let t=id+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fg(i){return i*Oo}function Og(i){return i*Vs}function Bg(i){return(i&i-1)===0&&i!==0}function kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hg(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rs={DEG2RAD:Oo,RAD2DEG:Vs,generateUUID:Mi,clamp:se,euclideanModulo:qu,mapLinear:Tg,inverseLerp:Ag,lerp:Bo,damp:Rg,pingpong:Cg,smoothstep:Pg,smootherstep:Ig,randInt:Lg,randFloat:Dg,randFloatSpread:Ug,seededRandom:Ng,degToRad:Fg,radToDeg:Og,isPowerOfTwo:Bg,ceilPowerOfTwo:kg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Hg,normalize:Ee,denormalize:ci},bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a<=0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a>=1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*v;m<0&&(f=-f,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),S=Math.sin(b);p=Math.sin(p*b)/S,a=Math.sin(a*b)/S,l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+v*a}else{l=l*p+f*a,c=c*p+d*a,h=h*p+g*a,u=u*p+v*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new N,rd=new Fn,oe=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],b=r[1],S=r[4],w=r[7],P=r[2],E=r[5],M=r[8];return s[0]=o*v+a*b+l*P,s[3]=o*m+a*S+l*E,s[6]=o*p+a*w+l*M,s[1]=c*v+h*b+u*P,s[4]=c*m+h*S+u*E,s[7]=c*p+h*w+u*M,s[2]=f*v+d*b+g*P,s[5]=f*m+d*S+g*E,s[8]=f*p+d*w+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,g=e*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(r*c-h*n)*v,t[2]=(a*n-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply($h.makeScale(t,e)),this}rotate(t){return this.premultiply($h.makeRotation(-t)),this}translate(t,e){return this.premultiply($h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$h=new oe,sd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ae&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(r.r=Os(r.r),r.g=Os(r.g),r.b=Os(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Hs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Hs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:sd,fromXYZ:od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:sd,fromXYZ:od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var xe=Vg();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Wo("canvas")),_s.width=t.width,_s.height=t.height;let r=_s.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gg=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yh(r[o].image)):s.push(Yh(r[o]))}else s=Yh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Wg=0,Zh=new N,En=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,r=bi,s=wn,o=Pi,a=ti,l=ui,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Mi(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bs:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bs:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Fu;En.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,w=(d+1)/2,P=(p+1)/2,E=(h+f)/4,M=(u+v)/4,A=(g+m)/4;return S>w&&S>P?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=E/n,s=M/n):w>P?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=E/r,s=A/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=M/s,r=A/s),this.set(n,r,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new En(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends En{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends En{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)),rl.applyMatrix4(t.matrixWorld),this.union(rl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(To),sl.subVectors(this.max,To),bs.subVectors(t.a,To),Ms.subVectors(t.b,To),Ss.subVectors(t.c,To),pr.subVectors(Ms,bs),mr.subVectors(Ss,Ms),Gr.subVectors(bs,Ss);let e=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Gr.z,Gr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Gr.z,0,-Gr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Gr.y,Gr.x,0];return!Jh(e,bs,Ms,Ss,sl)||(e=[1,0,0,0,1,0,0,0,1],!Jh(e,bs,Ms,Ss,sl))?!1:(ol.crossVectors(pr,mr),e=[ol.x,ol.y,ol.z],Jh(e,bs,Ms,Ss,sl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],oi=new N,rl=new Si,bs=new N,Ms=new N,Ss=new N,pr=new N,mr=new N,Gr=new N,To=new N,sl=new N,ol=new N,Wr=new N;function Jh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Wr.fromArray(i,s);let a=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),l=t.dot(Wr),c=e.dot(Wr),h=n.dot(Wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xg=new Si,Ao=new N,Kh=new N,Zi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xg.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ao.subVectors(t,this.center);let e=Ao.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ao,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ao.copy(t.center).add(Kh)),this.expandByPoint(Ao.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hi=new N,jh=new N,al=new N,gr=new N,Qh=new N,ll=new N,tu=new N,Ws=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){jh.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(jh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=gr.dot(this.direction),l=-gr.dot(al),c=gr.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jh).addScaledVector(al,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,r,s){Qh.subVectors(e,t),ll.subVectors(n,t),tu.crossVectors(Qh,ll);let o=this.direction.dot(tu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,t);let l=a*this.direction.dot(ll.crossVectors(gr,ll));if(l<0)return null;let c=a*this.direction.dot(Qh.cross(gr));if(c<0||l+c>o)return null;let h=-a*gr.dot(tu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,r,s,o,a,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,h,u,f,d,g,v,m)}set(t,e,n,r,s,o,a,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qg,t,$g)}lookAt(t,e,n){let r=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),xr.crossVectors(n,Vn),xr.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),xr.crossVectors(n,Vn)),xr.normalize(),cl.crossVectors(Vn,xr),r[0]=xr.x,r[4]=cl.x,r[8]=Vn.x,r[1]=xr.y,r[5]=cl.y,r[9]=Vn.y,r[2]=xr.z,r[6]=cl.z,r[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],S=n[7],w=n[11],P=n[15],E=r[0],M=r[4],A=r[8],x=r[12],y=r[1],T=r[5],L=r[9],D=r[13],B=r[2],V=r[6],W=r[10],H=r[14],k=r[3],lt=r[7],mt=r[11],wt=r[15];return s[0]=o*E+a*y+l*B+c*k,s[4]=o*M+a*T+l*V+c*lt,s[8]=o*A+a*L+l*W+c*mt,s[12]=o*x+a*D+l*H+c*wt,s[1]=h*E+u*y+f*B+d*k,s[5]=h*M+u*T+f*V+d*lt,s[9]=h*A+u*L+f*W+d*mt,s[13]=h*x+u*D+f*H+d*wt,s[2]=g*E+v*y+m*B+p*k,s[6]=g*M+v*T+m*V+p*lt,s[10]=g*A+v*L+m*W+p*mt,s[14]=g*x+v*D+m*H+p*wt,s[3]=b*E+S*y+w*B+P*k,s[7]=b*M+S*T+w*V+P*lt,s[11]=b*A+S*L+w*W+P*mt,s[15]=b*x+S*D+w*H+P*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-r*c*u-s*a*f+n*c*f+r*a*d-n*l*d)+v*(+e*l*d-e*c*f+s*o*f-r*o*d+r*c*h-s*l*h)+m*(+e*c*u-e*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-r*a*h-e*l*u+e*a*f+r*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*f*c+v*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,w=h*v*c-g*u*c+g*a*d-o*v*d-h*a*p+o*u*p,P=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,E=e*b+n*S+r*w+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return t[0]=b*M,t[1]=(v*f*s-u*m*s-v*r*d+n*m*d+u*r*p-n*f*p)*M,t[2]=(a*m*s-v*l*s+v*r*c-n*m*c-a*r*p+n*l*p)*M,t[3]=(u*l*s-a*f*s-u*r*c+n*f*c+a*r*d-n*l*d)*M,t[4]=S*M,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*M,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*p-e*l*p)*M,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*d+e*l*d)*M,t[8]=w*M,t[9]=(g*u*s-h*v*s-g*n*d+e*v*d+h*n*p-e*u*p)*M,t[10]=(o*v*s-g*a*s+g*n*c-e*v*c-o*n*p+e*a*p)*M,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*d-e*a*d)*M,t[12]=P*M,t[13]=(h*v*r-g*u*r+g*n*f-e*v*f-h*n*m+e*u*m)*M,t[14]=(g*a*r-o*v*r-g*n*l+e*v*l+o*n*m-e*a*m)*M,t[15]=(o*u*r-h*a*r+h*n*l-e*u*l-o*n*f+e*a*f)*M,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,b=l*c,S=l*h,w=l*u,P=n.x,E=n.y,M=n.z;return r[0]=(1-(v+p))*P,r[1]=(d+w)*P,r[2]=(g-S)*P,r[3]=0,r[4]=(d-w)*E,r[5]=(1-(f+p))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(g+S)*M,r[9]=(m-b)*M,r[10]=(1-(f+v))*M,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=ws.set(r[0],r[1],r[2]).length(),o=ws.set(r[4],r[5],r[6]).length(),a=ws.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ai.copy(this);let c=1/s,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=hi,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===hi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Go)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===hi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Go)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new N,ai=new fe,qg=new N(0,0,0),$g=new N(1,1,1),xr=new N,cl=new N,Vn=new N,ad=new fe,ld=new Fn,On=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yg=0,cd=new N,Es=new Fn,Vi=new fe,hl=new N,Ro=new N,Zg=new N,Jg=new Fn,hd=new N(1,0,0),ud=new N(0,1,0),fd=new N(0,0,1),dd={type:"added"},Kg={type:"removed"},Ts={type:"childadded",child:null},eu={type:"childremoved",child:null},Qe=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new On,n=new Fn,r=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fe},normalMatrix:{value:new oe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ro,hl,this.up):Vi.lookAt(hl,Ro,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(Vi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kg),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,t,Zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,Jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Qe.DEFAULT_UP=new N(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new N,Gi=new N,nu=new N,Wi=new N,As=new N,Rs=new N,pd=new N,iu=new N,ru=new N,su=new N,ou=new Te,au=new Te,lu=new Te,Xi=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),li.subVectors(t,e),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){li.subVectors(r,e),Gi.subVectors(n,e),nu.subVectors(t,e);let o=li.dot(li),a=li.dot(Gi),l=li.dot(nu),c=Gi.dot(Gi),h=Gi.dot(nu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return ou.setScalar(0),au.setScalar(0),lu.setScalar(0),ou.fromBufferAttribute(t,e),au.fromBufferAttribute(t,n),lu.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ou,s.x),o.addScaledVector(au,s.y),o.addScaledVector(lu,s.z),o}static isFrontFacing(t,e,n,r){return li.subVectors(n,e),Gi.subVectors(t,e),li.cross(Gi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),li.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;As.subVectors(r,n),Rs.subVectors(s,n),iu.subVectors(t,n);let l=As.dot(iu),c=Rs.dot(iu);if(l<=0&&c<=0)return e.copy(n);ru.subVectors(t,r);let h=As.dot(ru),u=Rs.dot(ru);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(As,o);su.subVectors(t,s);let d=As.dot(su),g=Rs.dot(su);if(g>=0&&d<=g)return e.copy(s);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Rs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pd.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(pd,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},M0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=xe.workingColorSpace){if(t=qu(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=cu(o,s,t+1/3),this.g=cu(o,s,t),this.b=cu(o,s,t-1/3)}return xe.colorSpaceToWorking(this,r),this}setStyle(t,e=mn){function n(s){s!==void 0&&parseFloat(s)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=M0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return xe.workingToColorSpace(pn.copy(this),t),Math.round(se(pn.r*255,0,255))*65536+Math.round(se(pn.g*255,0,255))*256+Math.round(se(pn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(pn.copy(this),e);let n=pn.r,r=pn.g,s=pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=mn){xe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,r=pn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(vr),this.setHSL(vr.h+t,vr.s+e,vr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vr),t.getHSL(ul);let n=Bo(vr.h,ul.h,e),r=Bo(vr.s,ul.s,e),s=Bo(vr.l,ul.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Rt;Rt.NAMES=M0;var jg=0,Qn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=$i,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ze=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,fl=new bt,Qg=0,he=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}};var $o=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},tx=0,Kn=new fe,hu=new Qe,Cs=new N,Gn=new Si,Co=new Si,je=new N,Re=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?Yo:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Gn.min,Co.min),Gn.expandByPoint(je),je.addVectors(Gn.max,Co.max),Gn.expandByPoint(je)):(Gn.expandByPoint(Co.min),Gn.expandByPoint(Co.max))}Gn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)je.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(je));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(t,c),je.add(Cs)),r=Math.max(r,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new he(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;let c=new N,h=new N,u=new N,f=new bt,d=new bt,g=new bt,v=new N,m=new N;function p(A,x,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,x),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(T),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(T),a[A].add(v),a[x].add(v),a[y].add(v),l[A].add(m),l[x].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,x=b.length;A<x;++A){let y=b[A],T=y.start,L=y.count;for(let D=T,B=T+L;D<B;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new N,w=new N,P=new N,E=new N;function M(A){P.fromBufferAttribute(r,A),E.copy(P);let x=a[A];S.copy(x),S.sub(P.multiplyScalar(P.dot(x))).normalize(),w.crossVectors(E,x);let T=w.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,T)}for(let A=0,x=b.length;A<x;++A){let y=b[A],T=y.start,L=y.count;for(let D=T,B=T+L;D<B;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new he(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new fe,Xr=new Ws,dl=new Zi,gd=new N,pl=new N,ml=new N,gl=new N,uu=new N,xl=new N,xd=new N,vl=new N,Xt=class extends Qe{constructor(t=new Re,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){xl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(uu.fromBufferAttribute(u,t),o?xl.addScaledVector(uu,h):xl.addScaledVector(uu.sub(e),h))}e.add(xl)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),Xr.copy(t.ray).recast(t.near),!(dl.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(dl,gd)===null||Xr.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(s).invert(),Xr.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let w=b,P=S;w<P;w+=3){let E=a.getX(w),M=a.getX(w+1),A=a.getX(w+2);r=yl(this,p,t,n,c,h,u,E,M,A),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),w=a.getX(m+2);r=yl(this,o,t,n,c,h,u,b,S,w),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=b,P=S;w<P;w+=3){let E=w,M=w+1,A=w+2;r=yl(this,p,t,n,c,h,u,E,M,A),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,S=m+1,w=m+2;r=yl(this,o,t,n,c,h,u,b,S,w),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function ex(i,t,e,n,r,s,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Wn,a),l===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function yl(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,pl),i.getVertexPosition(l,ml),i.getVertexPosition(c,gl);let h=ex(i,t,e,n,pl,ml,gl,xd);if(h){let u=new N;Xi.getBarycoord(xd,pl,ml,gl,u),r&&(h.uv=Xi.getInterpolatedAttribute(r,a,l,c,u,new bt)),s&&(h.uv1=Xi.getInterpolatedAttribute(s,a,l,c,u,new bt)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Xi.getNormal(pl,ml,gl,f.normal),h.face=f,h.barycoord=u}return h}var Tn=class i extends Re{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,b,S,w,P,E,M,A,x){let y=w/M,T=P/A,L=w/2,D=P/2,B=E/2,V=M+1,W=A+1,H=0,k=0,lt=new N;for(let mt=0;mt<W;mt++){let wt=mt*T-D;for(let qt=0;qt<V;qt++){let zt=qt*y-L;lt[v]=zt*b,lt[m]=wt*S,lt[p]=B,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[m]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(qt/M),u.push(1-mt/A),H+=1}}for(let mt=0;mt<A;mt++)for(let wt=0;wt<M;wt++){let qt=f+wt+V*mt,zt=f+wt+V*(mt+1),Yt=f+(wt+1)+V*(mt+1),j=f+(wt+1)+V*mt;l.push(qt,zt,j),l.push(zt,Yt,j),k+=6}a.addGroup(d,k,x),d+=k,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let r in n)t[r]=n[r]}return t}function nx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var S0={clone:ss,merge:gn},ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ix,this.fragmentShader=rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=nx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zo=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yr=new N,vd=new bt,yd=new bt,qe=class extends Zo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yr.x,yr.y).multiplyScalar(-t/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-t/yr.z)}getViewSize(t,e){return this.getViewBounds(t,vd,yd),e.subVectors(yd,vd)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,zl=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qe(Ps,Is,t,e);r.layers=this.layers,this.add(r);let s=new qe(Ps,Is,t,e);s.layers=this.layers,this.add(s);let o=new qe(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new qe(Ps,Is,t,e);a.layers=this.layers,this.add(a);let l=new qe(Ps,Is,t,e);l.layers=this.layers,this.add(l);let c=new qe(Ps,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jo=class extends En{constructor(t=[],e=ns,n,r,s,o,a,l,c,h){super(t,e,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Jo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tn(5,5,5),s=new ke({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ri});s.uniforms.tEquirect.value=e;let o=new Xt(r,s),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=wn),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},me=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},sx={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ko=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new N,jo=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$s=class extends Qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ls,Po=new N,Ds=new N,Us=new N,Ns=new bt,Io=new bt,w0=new fe,_l=new N,Lo=new N,bl=new N,_d=new bt,fu=new bt,bd=new bt,Ys=class extends Qe{constructor(t=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vl(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new jo(n,3,0,!1)),Ls.setAttribute("uv",new jo(n,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),w0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Us.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ml(_l.set(-.5,-.5,0),Us,o,Ds,r,s),Ml(Lo.set(.5,-.5,0),Us,o,Ds,r,s),Ml(bl.set(.5,.5,0),Us,o,Ds,r,s),_d.set(0,0),fu.set(1,0),bd.set(1,1);let a=t.ray.intersectTriangle(_l,Lo,bl,!1,Po);if(a===null&&(Ml(Lo.set(-.5,.5,0),Us,o,Ds,r,s),fu.set(0,1),a=t.ray.intersectTriangle(_l,bl,Lo,!1,Po),a===null))return;let l=t.ray.origin.distanceTo(Po);l<t.near||l>t.far||e.push({distance:l,point:Po.clone(),uv:Xi.getInterpolation(Po,_l,Lo,bl,_d,fu,bd,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ml(i,t,e,n,r,s){Ns.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Io.x=s*Ns.x-r*Ns.y,Io.y=r*Ns.x+s*Ns.y):Io.copy(Ns),i.copy(t),i.x+=Io.x,i.y+=Io.y,i.applyMatrix4(w0)}var Ki=class extends En{constructor(t=null,e=1,n=1,r,s,o,a,l,c=Nn,h=Nn,u,f){super(null,o,a,l,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qo=class extends he{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new fe,Md=new fe,Sl=[],Sd=new Si,ox=new fe,Do=new Xt,Uo=new Zi,ta=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Sd.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Uo.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fs),Md.multiplyMatrices(n,Fs),Do.matrixWorld=Md,Do.raycast(t,Sl);for(let o=0,a=Sl.length;o<a;o++){let l=Sl[o];l.instanceId=s,l.object=this,e.push(l)}Sl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(r*this.count),r,this.count,wc,fi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},du=new N,ax=new N,lx=new oe,_i=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=du.subVectors(n,e).cross(ax.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(du),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lx.getNormalMatrix(t),r=this.coplanarPoint(du).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qr=new Zi,cx=new bt(.5,.5),wl=new N,Zs=class{constructor(t=new _i,e=new _i,n=new _i,r=new _i,s=new _i,o=new _i){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],b=s[12],S=s[13],w=s[14],P=s[15];if(r[0].setComponents(c-o,d-h,p-g,P-b).normalize(),r[1].setComponents(c+o,d+h,p+g,P+b).normalize(),r[2].setComponents(c+a,d+u,p+v,P+S).normalize(),r[3].setComponents(c-a,d-u,p-v,P-S).normalize(),n)r[4].setComponents(l,f,m,w).normalize(),r[5].setComponents(c-l,d-f,p-m,P-w).normalize();else if(r[4].setComponents(c-l,d-f,p-m,P-w).normalize(),e===hi)r[5].setComponents(c+l,d+f,p+m,P+w).normalize();else if(e===Go)r[5].setComponents(l,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(t){qr.center.set(0,0,0);let e=cx.distanceTo(t.center);return qr.radius=.7071067811865476+e,qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(wl.x=r.normal.x>0?t.max.x:t.min.x,wl.y=r.normal.y>0?t.max.y:t.min.y,wl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gl=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wd=new fe,Su=new Ws,El=new Zi,Tl=new N,Kr=class extends Qe{constructor(t=new Re,e=new Gl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=s,t.ray.intersectsSphere(El)===!1)return;wd.copy(r).invert(),Su.copy(t.ray).applyMatrix4(wd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Tl.fromBufferAttribute(u,m),Ed(Tl,m,l,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Tl.fromBufferAttribute(u,g),Ed(Tl,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ed(i,t,e,n,r,s,o){let a=Su.distanceSqToPoint(i);if(a<e){let l=new N;Su.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends En{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},na=class extends En{constructor(t,e,n=wr,r,s,o,a=Nn,l=Nn,c,h=ks,u=1){if(h!==ks&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ia=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends Re{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},br=class i extends Re{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(d,2));function b(){let w=new N,P=new N,E=0,M=(e-t)/n;for(let A=0;A<=s;A++){let x=[],y=A/s,T=y*(e-t)+t;for(let L=0;L<=r;L++){let D=L/r,B=D*l+a,V=Math.sin(B),W=Math.cos(B);P.x=T*V,P.y=-y*n+m,P.z=T*W,u.push(P.x,P.y,P.z),w.set(V,M,W).normalize(),f.push(w.x,w.y,w.z),d.push(D,1-y),x.push(g++)}v.push(x)}for(let A=0;A<r;A++)for(let x=0;x<s;x++){let y=v[x][A],T=v[x+1][A],L=v[x+1][A+1],D=v[x][A+1];(t>0||x!==0)&&(h.push(y,T,D),E+=3),(e>0||x!==s-1)&&(h.push(T,L,D),E+=3)}c.addGroup(p,E,0),p+=E}function S(w){let P=g,E=new bt,M=new N,A=0,x=w===!0?t:e,y=w===!0?1:-1;for(let L=1;L<=r;L++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let T=g;for(let L=0;L<=r;L++){let B=L/r*l+a,V=Math.cos(B),W=Math.sin(B);M.x=x*W,M.y=m*y,M.z=x*V,u.push(M.x,M.y,M.z),f.push(0,y,0),E.x=V*.5+.5,E.y=W*.5*y+.5,d.push(E.x,E.y),g++}for(let L=0;L<r;L++){let D=P+L,B=T+L;w===!0?h.push(B,B+1,D):h.push(B+1,B,D),A+=3}c.addGroup(p,A,w===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new bt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,r=[],s=[],o=[],a=new N,l=new fe;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Js=class extends Xn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends Js{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yu(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Al=new N,pu=new Yu,mu=new Yu,gu=new Yu,Ei=class extends Xn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new N){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Al.subVectors(r[0],r[1]).add(r[0]),c=Al);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Al.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Al),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),pu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),mu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),gu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function hx(i,t){let e=1-i;return e*e*t}function ux(i,t){return 2*(1-i)*i*t}function fx(i,t){return i*i*t}function ko(i,t,e,n){return hx(i,t)+ux(i,e)+fx(i,n)}function dx(i,t){let e=1-i;return e*e*e*t}function px(i,t){let e=1-i;return 3*e*e*i*t}function mx(i,t){return 3*(1-i)*i*i*t}function gx(i,t){return i*i*i*t}function zo(i,t,e,n,r){return dx(i,t)+px(i,e)+mx(i,n)+gx(i,r)}var ra=class extends Xn{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,r.x,s.x,o.x,a.x),zo(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends Xn{constructor(t=new N,e=new N,n=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,r.x,s.x,o.x,a.x),zo(t,r.y,s.y,o.y,a.y),zo(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Xn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Xn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Xn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ko(t,r.x,s.x,o.x),ko(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends Xn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ko(t,r.x,s.x,o.x),ko(t,r.y,s.y,o.y),ko(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Td(a,l.x,c.x,h.x,u.x),Td(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new bt().fromArray(r))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Ei,CubicBezierCurve:ra,CubicBezierCurve3:Xl,EllipseCurve:Js,LineCurve:sa,LineCurve3:ql,QuadraticBezierCurve:oa,QuadraticBezierCurve3:$l,SplineCurve:aa}),Yl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new wu[r.type]().fromJSON(r))}return this}},Ti=class extends Yl{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new oa(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new ra(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,r,s,o,a,l),this}absellipse(t,e,n,r,s,o,a,l){let c=new Js(t,e,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},An=class extends Ti{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ti().fromJSON(r))}return this}};function xx(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=E0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Mx(i,t,s,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<r;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return la(s,o,e,a,l,c,0),o}function E0(i,t,e,n,r){let s;if(r===Dx(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ad(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ad(o/n|0,i[o],i[o+1],s);return s&&Ks(s,s.next)&&(ha(s),s=s.next),s}function jr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Fe(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ax(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?yx(i,n,r,s):vx(i)){t.push(l.i,i.i,c.i),ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_x(jr(i),t),la(i,t,e,n,r,s,2)):o===2&&bx(i,t,e,n,r,s):la(jr(i),t,e,n,r,s,1);break}}}function vx(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(r,s,o),u=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Fo(r,a,s,l,o,c,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yx(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Fe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),p=Eu(d,g,t,e,n),b=Eu(v,m,t,e,n),S=i.prevZ,w=i.nextZ;for(;S&&S.z>=p&&w&&w.z<=b;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Fo(a,h,l,u,c,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0||(S=S.prevZ,w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&Fo(a,h,l,u,c,f,w.x,w.y)&&Fe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&Fo(a,h,l,u,c,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;w&&w.z<=b;){if(w.x>=d&&w.x<=v&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&Fo(a,h,l,u,c,f,w.x,w.y)&&Fe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function _x(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ks(n,r)&&A0(n,e,e.next,r)&&ca(n,r)&&ca(r,n)&&(t.push(n.i,e.i,r.i),ha(e),ha(e.next),e=i=r),e=e.next}while(e!==i);return jr(e)}function bx(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Px(o,a)){let l=R0(o,a);o=jr(o,o.next),l=jr(l,l.next),la(o,t,e,n,r,s,0),la(l,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Mx(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:i.length,c=E0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Cx(c))}r.sort(Sx);for(let s=0;s<r.length;s++)e=wx(r[s],e);return e}function Sx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function wx(i,t){let e=Ex(i,t);if(!e)return t;let n=R0(e,i);return jr(n,n.next),jr(e,e.next)}function Ex(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&T0(r<c?n:s,r,l,c,r<c?s:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Tx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Tx(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Ax(i,t,e,n){let r=i;do r.z===0&&(r.z=Eu(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Rx(r)}function Rx(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Eu(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function T0(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Fo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&T0(i,t,e,n,r,s,o,a)}function Px(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ix(i,t)&&(ca(i,t)&&ca(t,i)&&Lx(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Ks(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function A0(i,t,e,n){let r=Cl(Fe(i,t,e)),s=Cl(Fe(i,t,n)),o=Cl(Fe(e,n,i)),a=Cl(Fe(e,n,t));return!!(r!==s&&o!==a||r===0&&Rl(i,e,t)||s===0&&Rl(i,n,t)||o===0&&Rl(e,i,n)||a===0&&Rl(e,t,n))}function Rl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cl(i){return i>0?1:i<0?-1:0}function Ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&A0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Lx(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function R0(i,t){let e=Tu(i.i,i.x,i.y),n=Tu(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ad(i,t,e,n){let r=Tu(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Au=class{static triangulate(t,e,n=2){return xx(t,e,n)}},Yr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Rd(t),Cd(n,t);let o=t.length;e.forEach(Rd);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Cd(n,e[l]);let a=Au.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Rd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qr=class i extends Re{constructor(t=new An([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(r,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Ux,S,w=!1,P,E,M,A;p&&(S=p.getSpacedPoints(h),w=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new N,M=new N,A=new N),f||(m=0,d=0,g=0,v=0);let x=a.extractPoints(c),y=x.shape,T=x.holes;if(!Yr.isClockWise(y)){y=y.reverse();for(let Q=0,I=T.length;Q<I;Q++){let K=T[Q];Yr.isClockWise(K)&&(T[Q]=K.reverse())}}function D(Q){let K=10000000000000001e-36,rt=Q[0];for(let xt=1;xt<=Q.length;xt++){let pt=xt%Q.length,Ot=Q[pt],Tt=Ot.x-rt.x,Y=Ot.y-rt.y,R=Tt*Tt+Y*Y,_=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(rt.x),Math.abs(rt.y)),O=K*_*_;if(R<=O){Q.splice(pt,1),xt--;continue}rt=Ot}}D(y),T.forEach(D);let B=T.length,V=y;for(let Q=0;Q<B;Q++){let I=T[Q];y=y.concat(I)}function W(Q,I,K){return I||ae("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(I,K)}let H=y.length;function k(Q,I,K){let rt,xt,pt,Ot=Q.x-I.x,Tt=Q.y-I.y,Y=K.x-Q.x,R=K.y-Q.y,_=Ot*Ot+Tt*Tt,O=Ot*R-Tt*Y;if(Math.abs(O)>Number.EPSILON){let q=Math.sqrt(_),et=Math.sqrt(Y*Y+R*R),X=I.x-Tt/q,st=I.y+Ot/q,ut=K.x-R/et,St=K.y+Y/et,Mt=((ut-X)*R-(St-st)*Y)/(Ot*R-Tt*Y);rt=X+Ot*Mt-Q.x,xt=st+Tt*Mt-Q.y;let ot=rt*rt+xt*xt;if(ot<=2)return new bt(rt,xt);pt=Math.sqrt(ot/2)}else{let q=!1;Ot>Number.EPSILON?Y>Number.EPSILON&&(q=!0):Ot<-Number.EPSILON?Y<-Number.EPSILON&&(q=!0):Math.sign(Tt)===Math.sign(R)&&(q=!0),q?(rt=-Tt,xt=Ot,pt=Math.sqrt(_)):(rt=Ot,xt=Tt,pt=Math.sqrt(_/2))}return new bt(rt/pt,xt/pt)}let lt=[];for(let Q=0,I=V.length,K=I-1,rt=Q+1;Q<I;Q++,K++,rt++)K===I&&(K=0),rt===I&&(rt=0),lt[Q]=k(V[Q],V[K],V[rt]);let mt=[],wt,qt=lt.concat();for(let Q=0,I=B;Q<I;Q++){let K=T[Q];wt=[];for(let rt=0,xt=K.length,pt=xt-1,Ot=rt+1;rt<xt;rt++,pt++,Ot++)pt===xt&&(pt=0),Ot===xt&&(Ot=0),wt[rt]=k(K[rt],K[pt],K[Ot]);mt.push(wt),qt=qt.concat(wt)}let zt;if(m===0)zt=Yr.triangulateShape(V,T);else{let Q=[],I=[];for(let K=0;K<m;K++){let rt=K/m,xt=d*Math.cos(rt*Math.PI/2),pt=g*Math.sin(rt*Math.PI/2)+v;for(let Ot=0,Tt=V.length;Ot<Tt;Ot++){let Y=W(V[Ot],lt[Ot],pt);ct(Y.x,Y.y,-xt),rt===0&&Q.push(Y)}for(let Ot=0,Tt=B;Ot<Tt;Ot++){let Y=T[Ot];wt=mt[Ot];let R=[];for(let _=0,O=Y.length;_<O;_++){let q=W(Y[_],wt[_],pt);ct(q.x,q.y,-xt),rt===0&&R.push(q)}rt===0&&I.push(R)}}zt=Yr.triangulateShape(Q,I)}let Yt=zt.length,j=g+v;for(let Q=0;Q<H;Q++){let I=f?W(y[Q],qt[Q],j):y[Q];w?(M.copy(P.normals[0]).multiplyScalar(I.x),E.copy(P.binormals[0]).multiplyScalar(I.y),A.copy(S[0]).add(M).add(E),ct(A.x,A.y,A.z)):ct(I.x,I.y,0)}for(let Q=1;Q<=h;Q++)for(let I=0;I<H;I++){let K=f?W(y[I],qt[I],j):y[I];w?(M.copy(P.normals[Q]).multiplyScalar(K.x),E.copy(P.binormals[Q]).multiplyScalar(K.y),A.copy(S[Q]).add(M).add(E),ct(A.x,A.y,A.z)):ct(K.x,K.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let I=Q/m,K=d*Math.cos(I*Math.PI/2),rt=g*Math.sin(I*Math.PI/2)+v;for(let xt=0,pt=V.length;xt<pt;xt++){let Ot=W(V[xt],lt[xt],rt);ct(Ot.x,Ot.y,u+K)}for(let xt=0,pt=T.length;xt<pt;xt++){let Ot=T[xt];wt=mt[xt];for(let Tt=0,Y=Ot.length;Tt<Y;Tt++){let R=W(Ot[Tt],wt[Tt],rt);w?ct(R.x,R.y+S[h-1].y,S[h-1].x+K):ct(R.x,R.y,u+K)}}}z(),U();function z(){let Q=r.length/3;if(f){let I=0,K=H*I;for(let rt=0;rt<Yt;rt++){let xt=zt[rt];ht(xt[2]+K,xt[1]+K,xt[0]+K)}I=h+m*2,K=H*I;for(let rt=0;rt<Yt;rt++){let xt=zt[rt];ht(xt[0]+K,xt[1]+K,xt[2]+K)}}else{for(let I=0;I<Yt;I++){let K=zt[I];ht(K[2],K[1],K[0])}for(let I=0;I<Yt;I++){let K=zt[I];ht(K[0]+H*h,K[1]+H*h,K[2]+H*h)}}n.addGroup(Q,r.length/3-Q,0)}function U(){let Q=r.length/3,I=0;tt(V,I),I+=V.length;for(let K=0,rt=T.length;K<rt;K++){let xt=T[K];tt(xt,I),I+=xt.length}n.addGroup(Q,r.length/3-Q,1)}function tt(Q,I){let K=Q.length;for(;--K>=0;){let rt=K,xt=K-1;xt<0&&(xt=Q.length-1);for(let pt=0,Ot=h+m*2;pt<Ot;pt++){let Tt=H*pt,Y=H*(pt+1),R=I+rt+Tt,_=I+xt+Tt,O=I+xt+Y,q=I+rt+Y;vt(R,_,O,q)}}}function ct(Q,I,K){l.push(Q),l.push(I),l.push(K)}function ht(Q,I,K){Ut(Q),Ut(I),Ut(K);let rt=r.length/3,xt=b.generateTopUV(n,r,rt-3,rt-2,rt-1);yt(xt[0]),yt(xt[1]),yt(xt[2])}function vt(Q,I,K,rt){Ut(Q),Ut(I),Ut(rt),Ut(I),Ut(K),Ut(rt);let xt=r.length/3,pt=b.generateSideWallUV(n,r,xt-6,xt-3,xt-2,xt-1);yt(pt[0]),yt(pt[1]),yt(pt[3]),yt(pt[1]),yt(pt[2]),yt(pt[3])}function Ut(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function yt(Q){s.push(Q.x),s.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nx(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new wu[r.type]().fromJSON(r)),new i(n,t.options)}},Ux={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[r*3],h=t[r*3+1];return[new bt(s,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(f,1-g),new bt(v,1-p)]:[new bt(a,1-l),new bt(h,1-u),new bt(d,1-g),new bt(m,1-p)]}};function Nx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ua=class i extends Re{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=se(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new bt,d=new N,g=new N,v=new N,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=e;b++){let S=n+b*h*r,w=Math.sin(S),P=Math.cos(S);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*w,u.y=t[E].y,u.z=t[E].x*P,o.push(u.x,u.y,u.z),f.x=b/e,f.y=E/(t.length-1),a.push(f.x,f.y);let M=l[3*E+0]*w,A=l[3*E+1],x=l[3*E+0]*P;c.push(M,A,x)}}for(let b=0;b<e;b++)for(let S=0;S<t.length-1;S++){let w=S+b*t.length,P=w,E=w+t.length,M=w+t.length+1,A=w+1;s.push(P,E,A),s.push(M,A,E)}this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var He=class i extends Re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let S=0;S<c;S++){let w=S*u-s;g.push(w,-b,0),v.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let S=b+c*p,w=b+c*(p+1),P=b+1+c*(p+1),E=b+1+c*p;d.push(S,w,E),d.push(w,P,E)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},js=class i extends Re{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/r,d=new N,g=new bt;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<r;v++){let m=v*(n+1);for(let p=0;p<n;p++){let b=p+m,S=b,w=b+n+1,P=b+n+2,E=b+1;a.push(S,w,E),a.push(w,P,E)}}this.setIndex(a),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ji=class i extends Re{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,w=0;p===0&&o===0?w=.5/e:p===n&&l===Math.PI&&(w=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(r+E*s)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(r+E*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+w,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let S=h[p][b+1],w=h[p][b],P=h[p+1][b],E=h[p+1][b+1];(p!==0||o>0)&&d.push(S,w,E),(p!==n-1||l<Math.PI)&&d.push(w,P,E)}this.setIndex(d),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qi=class i extends Re{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fa=class extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Rt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var be=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bn=class extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var da=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ts=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends ts{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:s=t,a=2*e-n;break;case bu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,l=2*n-e;break;case bu:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*v+.5*g,w=d*m-d*v;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+b*o[c+P]+S*o[l+P]+w*o[u+P];return s}},jl=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Ql=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pl(e,this.TimeBufferType),this.values=Pl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pl(t.times,Array),values:Pl(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ae("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Fx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ae("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Il,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Nl;var Mr=class extends qn{constructor(t,e,n){super(t,e,n)}};Mr.prototype.ValueTypeName="bool";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Ho;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends qn{constructor(t,e,n,r){super(t,e,n,r)}};tc.prototype.ValueTypeName="color";var ec=class extends qn{constructor(t,e,n,r){super(t,e,n,r)}};ec.prototype.ValueTypeName="number";var nc=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(s,0,o,c-a,o,c,l);return s}},pa=class extends qn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends qn{constructor(t,e,n){super(t,e,n)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Ho;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends qn{constructor(t,e,n,r){super(t,e,n,r)}};ic.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new rc,sc=class{constructor(t){this.manager=t!==void 0?t:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xu=new fe,Pd=new N,Id=new N,oc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=new fe,No=new N,vu=new N,Ru=class extends oc{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),No.setFromMatrixPosition(t.matrixWorld),n.position.copy(No),vu.copy(n.position),vu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vu),n.updateMatrixWorld(),r.makeTranslation(-No.x,-No.y,-No.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld,n.coordinateSystem,n.reversedDepth)}},to=class extends Qs{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ru}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ga=class extends Zo{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cu=class extends oc{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Cu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ac=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zu="\\[\\]\\.:\\/",Ox=new RegExp("["+Zu+"]","g"),Ju="[^"+Zu+"]",Bx="[^"+Zu.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",Ju),zx=/(WCOD+)?/.source.replace("WCOD",Bx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Gx=new RegExp("^"+kx+zx+Hx+Vx+"$"),Wx=["material","materials","bones","map"],Pu=class{constructor(t,e,n){let r=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(t){let e=Gx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Wx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Pu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var Dd=new fe,xa=class{constructor(t,e,n=0,r=1/0){this.ray=new Ws(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dd),this}intersectObject(t,e=!0,n=[]){return Iu(t,this,n,e),n.sort(Ud),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Iu(t[r],this,n,e);return n.sort(Ud),n}};function Ud(i,t){return i.distance-t.distance}function Iu(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Iu(s[o],t,e,!0)}}var es=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function Ku(i,t,e,n){let r=Xx(n);switch(e){case Hu:return i*t;case wc:return i*t/r.components*r.byteLength;case Ec:return i*t/r.components*r.byteLength;case Tc:return i*t*2/r.components*r.byteLength;case Ac:return i*t*2/r.components*r.byteLength;case Vu:return i*t*3/r.components*r.byteLength;case ti:return i*t*4/r.components*r.byteLength;case Rc:return i*t*4/r.components*r.byteLength;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Cc:case Ic:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jc:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case th:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xx(i){switch(i){case ui:case Ou:return{byteLength:1,components:1};case no:case Bu:case er:return{byteLength:2,components:1};case Mc:case Sc:return{byteLength:2,components:4};case wr:case bc:case fi:return{byteLength:4,components:1};case ku:case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function j0(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $x(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,a1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,l1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,x1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,v1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,y1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,I1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,z1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,iv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ty=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ey=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ny=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,oy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,py=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,my=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_y=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ey=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:Yx,alphahash_pars_fragment:Zx,alphamap_fragment:Jx,alphamap_pars_fragment:Kx,alphatest_fragment:jx,alphatest_pars_fragment:Qx,aomap_fragment:t1,aomap_pars_fragment:e1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:r1,beginnormal_vertex:s1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:x1,cube_uv_reflection_fragment:v1,defaultnormal_vertex:y1,displacementmap_pars_vertex:_1,displacementmap_vertex:b1,emissivemap_fragment:M1,emissivemap_pars_fragment:S1,colorspace_fragment:w1,colorspace_pars_fragment:E1,envmap_fragment:T1,envmap_common_pars_fragment:A1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:z1,envmap_vertex:P1,fog_vertex:I1,fog_pars_vertex:L1,fog_fragment:D1,fog_pars_fragment:U1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:B1,lights_pars_begin:k1,lights_toon_fragment:H1,lights_toon_pars_fragment:V1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:$1,lights_fragment_maps:Y1,lights_fragment_end:Z1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:tv,map_pars_fragment:ev,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:rv,metalnessmap_pars_fragment:sv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:fv,normal_pars_fragment:dv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:xv,clearcoat_normal_fragment_maps:vv,clearcoat_pars_fragment:yv,iridescence_pars_fragment:_v,opaque_fragment:bv,packing:Mv,premultiplied_alpha_fragment:Sv,project_vertex:wv,dithering_fragment:Ev,dithering_pars_fragment:Tv,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Rv,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Uv,skinning_vertex:Nv,skinnormal_vertex:Fv,specularmap_fragment:Ov,specularmap_pars_fragment:Bv,tonemapping_fragment:kv,tonemapping_pars_fragment:zv,transmission_fragment:Hv,transmission_pars_fragment:Vv,uv_pars_fragment:Gv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:$v,background_frag:Yv,backgroundCube_vert:Zv,backgroundCube_frag:Jv,cube_vert:Kv,cube_frag:jv,depth_vert:Qv,depth_frag:ty,distanceRGBA_vert:ey,distanceRGBA_frag:ny,equirect_vert:iy,equirect_frag:ry,linedashed_vert:sy,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:fy,meshnormal_vert:dy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:xy,meshphysical_frag:vy,meshtoon_vert:yy,meshtoon_frag:_y,points_vert:by,points_frag:My,shadow_vert:Sy,shadow_frag:wy,sprite_vert:Ey,sprite_frag:Ty},Ft={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ii={basic:{uniforms:gn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:gn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:gn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:gn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:gn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:gn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:gn([Ft.points,Ft.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:gn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:gn([Ft.common,Ft.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:gn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:gn([Ft.sprite,Ft.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:gn([Ft.common,Ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:gn([Ft.lights,Ft.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ii.physical={uniforms:gn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var rh={r:0,b:0,g:0},os=new On,Ay=new fe;function Ry(i,t,e,n,r,s,o){let a=new Rt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?e:t).get(w)),w}function v(S){let w=!1,P=g(S);P===null?p(a,l):P&&P.isColor&&(p(P,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,w){let P=g(w);P&&(P.isCubeTexture||P.mapping===va)?(h===void 0&&(h=new Xt(new Tn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:ss(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),os.copy(w.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(os)),h.material.toneMapped=xe.getTransfer(P.colorSpace)!==Ae,(u!==P||f!==P.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Xt(new He(2,2),new ke({name:"BackgroundMaterial",uniforms:ss(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=xe.getTransfer(P.colorSpace)!==Ae,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,w){S.getRGB(rh,$u(i)),n.buffers.color.setClear(rh.r,rh.g,rh.b,w,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:v,addToRenderList:m,dispose:b}}function Cy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,T,L,D,B){let V=!1,W=u(D,L,T);s!==W&&(s=W,c(s.object)),V=d(y,D,L,B),V&&g(y,D,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,w(y,T,L,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,T,L){let D=L.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let V=B[T.id];V===void 0&&(V={},B[T.id]=V);let W=V[D];return W===void 0&&(W=f(l()),V[D]=W),W}function f(y){let T=[],L=[],D=[];for(let B=0;B<e;B++)T[B]=0,L[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,T,L,D){let B=s.attributes,V=T.attributes,W=0,H=L.getAttributes();for(let k in H)if(H[k].location>=0){let mt=B[k],wt=V[k];if(wt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(wt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(wt=y.instanceColor)),mt===void 0||mt.attribute!==wt||wt&&mt.data!==wt.data)return!0;W++}return s.attributesNum!==W||s.index!==D}function g(y,T,L,D){let B={},V=T.attributes,W=0,H=L.getAttributes();for(let k in H)if(H[k].location>=0){let mt=V[k];mt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));let wt={};wt.attribute=mt,mt&&mt.data&&(wt.data=mt.data),B[k]=wt,W++}s.attributes=B,s.attributesNum=W,s.index=D}function v(){let y=s.newAttributes;for(let T=0,L=y.length;T<L;T++)y[T]=0}function m(y){p(y,0)}function p(y,T){let L=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;L[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),B[y]!==T&&(i.vertexAttribDivisor(y,T),B[y]=T)}function b(){let y=s.newAttributes,T=s.enabledAttributes;for(let L=0,D=T.length;L<D;L++)T[L]!==y[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function S(y,T,L,D,B,V,W){W===!0?i.vertexAttribIPointer(y,T,L,B,V):i.vertexAttribPointer(y,T,L,D,B,V)}function w(y,T,L,D){v();let B=D.attributes,V=L.getAttributes(),W=T.defaultAttributeValues;for(let H in V){let k=V[H];if(k.location>=0){let lt=B[H];if(lt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){let mt=lt.normalized,wt=lt.itemSize,qt=t.get(lt);if(qt===void 0)continue;let zt=qt.buffer,Yt=qt.type,j=qt.bytesPerElement,z=Yt===i.INT||Yt===i.UNSIGNED_INT||lt.gpuType===bc;if(lt.isInterleavedBufferAttribute){let U=lt.data,tt=U.stride,ct=lt.offset;if(U.isInstancedInterleavedBuffer){for(let ht=0;ht<k.locationSize;ht++)p(k.location+ht,U.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let ht=0;ht<k.locationSize;ht++)S(k.location+ht,wt/k.locationSize,Yt,mt,tt*j,(ct+wt/k.locationSize*ht)*j,z)}else{if(lt.isInstancedBufferAttribute){for(let U=0;U<k.locationSize;U++)p(k.location+U,lt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let U=0;U<k.locationSize;U++)m(k.location+U);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let U=0;U<k.locationSize;U++)S(k.location+U,wt/k.locationSize,Yt,mt,wt*j,wt/k.locationSize*U*j,z)}}else if(W!==void 0){let mt=W[H];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(k.location,mt);break;case 3:i.vertexAttrib3fv(k.location,mt);break;case 4:i.vertexAttrib4fv(k.location,mt);break;default:i.vertexAttrib1fv(k.location,mt)}}}}b()}function P(){A();for(let y in n){let T=n[y];for(let L in T){let D=T[L];for(let B in D)h(D[B].object),delete D[B];delete T[L]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let L in T){let D=T[L];for(let B in D)h(D[B].object),delete D[B];delete T[L]}delete n[y.id]}function M(y){for(let T in n){let L=n[T];if(L[y.id]===void 0)continue;let D=L[y.id];for(let B in D)h(D[B].object),delete D[B];delete L[y.id]}}function A(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:x,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Py(i,t,e){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Iy(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(M){return!(M!==ti&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ui&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==fi&&!A)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:w,vertexTextures:P,maxSamples:E}}function Ly(i){let t=this,e=null,n=0,r=!1,s=!1,o=new _i,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,S=b*4,w=p.clippingState||null;l.value=w,w=h(g,f,S,d);for(let P=0;P!==S;++P)w[P]=e[P];p.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,w=d;S!==v;++S,w+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Dy(i){let t=new WeakMap;function e(o,a){return a===vc?o.mapping=ns:a===yc&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vc||a===yc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Er=4,P0=[.125,.215,.35,.446,.526,.582],ls=20,Uy=256,wa=new ga,I0=new Rt,ju=null,Qu=0,tf=0,ef=!1,Ny=new N,ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ny}=s;ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=U0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ju,Qu,tf),this._renderer.xr.enabled=ef,t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ju=this._renderer.getRenderTarget(),Qu=this._renderer.getActiveCubeFace(),tf=this._renderer.getActiveMipmapLevel(),ef=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:er,format:ti,colorSpace:Jr,depthBuffer:!1},r=L0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L0(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Fy(s)),this._blurMaterial=By(s,t,e),this._ggxMaterial=Oy(s,t,e)}return r}_compileMaterial(t){let e=new Xt(new Re,t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,r,s){let l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(I0),u.toneMapping=tr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new Tn,new ze({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,p=!1,b=t.background;b?b.isColor&&(m.color.copy(b),t.background=null,p=!0):(m.color.copy(I0),p=!0);for(let S=0;S<6;S++){let w=S%3;w===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):w===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));let P=this._cubeSize;so(r,w*P,S>2?P:0,P,P),u.setRenderTarget(r),p&&u.render(v,l),u.render(t,l)}u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ns||t.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=U0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;so(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:g}=this,v=this._sizeLods[n],m=3*v*(n>g-Er?n-g+Er:0),p=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,so(s,m,p,3*v,2*v),r.setRenderTarget(s),r.render(a,wa),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,so(t,m,p,3*v,2*v),r.setRenderTarget(t),r.render(a,wa)}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ae("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[r];u.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ls-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):ls;m>ls&&ee(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let p=[],b=0;for(let M=0;M<ls;++M){let A=M/v,x=Math.exp(-A*A/2);p.push(x),M===0?b+=x:M<m&&(b+=2*x)}for(let M=0;M<p.length;M++)p[M]=p[M]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let w=this._sizeLods[r],P=3*w*(r>S-Er?r-S+Er:0),E=4*(this._cubeSize-w);so(e,P,E,3*w,2*w),l.setRenderTarget(e),l.render(u,wa)}};function Fy(i){let t=[],e=[],n=[],r=i,s=i-Er+1+P0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Er?l=P0[o-i+Er-1]:o===0&&(l=0),e.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),S=new Float32Array(m*g*d),w=new Float32Array(p*g*d);for(let E=0;E<d;E++){let M=E%3*2/3-1,A=E>2?0:-1,x=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];b.set(x,v*g*E),S.set(f,m*g*E);let y=[E,E,E,E,E,E];w.set(y,p*g*E)}let P=new Re;P.setAttribute("position",new he(b,v)),P.setAttribute("uv",new he(S,m)),P.setAttribute("faceIndex",new he(w,p)),n.push(new Xt(P,null)),r>Er&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function L0(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Oy(i,t,e){return new ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Uy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ah(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function By(i,t,e){let n=new Float32Array(ls),r=new N(0,1,0);return new ke({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function D0(){return new ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function U0(){return new ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ky(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vc||l===yc,h=l===ns||l===is;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ao(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new ao(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Hs("WebGLRenderer: "+n+" extension not supported."),r}}}function Hy(i,t,e,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let S=0,w=b.length;S<w;S+=3){let P=b[S+0],E=b[S+1],M=b[S+2];f.push(P,E,E,M,M,P)}}else if(g!==void 0){let b=g.array;v=g.version;for(let S=0,w=b.length/3-1;S<w;S+=3){let P=S+0,E=S+1,M=S+2;f.push(P,E,E,M,M,P)}}else return;let m=new(Xu(f)?Yo:$o)(f,1);m.version=v;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Vy(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:ae("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Wy(i,t,e){let n=new WeakMap,r=new Te;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let x=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let w=a.attributes.position.count*S,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*P*4*u),M=new qo(E,w,P,u);M.type=fi,M.needsUpdate=!0;let A=S*4;for(let y=0;y<u;y++){let T=m[y],L=p[y],D=b[y],B=w*P*4*y;for(let V=0;V<T.count;V++){let W=V*A;d===!0&&(r.fromBufferAttribute(T,V),E[B+W+0]=r.x,E[B+W+1]=r.y,E[B+W+2]=r.z,E[B+W+3]=0),g===!0&&(r.fromBufferAttribute(L,V),E[B+W+4]=r.x,E[B+W+5]=r.y,E[B+W+6]=r.z,E[B+W+7]=0),v===!0&&(r.fromBufferAttribute(D,V),E[B+W+8]=r.x,E[B+W+9]=r.y,E[B+W+10]=r.z,E[B+W+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:M,size:new bt(w,P)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Xy(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Q0=new En,N0=new na(1,1),tp=new qo,ep=new kl,np=new Jo,F0=[],O0=[],B0=new Float32Array(16),k0=new Float32Array(9),z0=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=F0[r];if(s===void 0&&(s=new Float32Array(r),F0[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lh(i,t){let e=O0[t];e===void 0&&(e=new Int32Array(t),O0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),Ze(e,n)}}function Ky(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;k0.set(n),i.uniformMatrix3fv(this.addr,!1,k0),Ze(e,n)}}function jy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;B0.set(n),i.uniformMatrix4fv(this.addr,!1,B0),Ze(e,n)}}function Qy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function a_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(N0.compareFunction=Gu,s=N0):s=Q0,e.setTexture2D(t||s,r)}function l_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ep,r)}function c_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||np,r)}function h_(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||tp,r)}function u_(i){switch(i){case 5126:return qy;case 35664:return $y;case 35665:return Yy;case 35666:return Zy;case 35674:return Jy;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return r_;case 36295:return s_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(i,t){i.uniform1fv(this.addr,t)}function d_(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function p_(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function m_(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function g_(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x_(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y_(i,t){i.uniform1iv(this.addr,t)}function __(i,t){i.uniform2iv(this.addr,t)}function b_(i,t){i.uniform3iv(this.addr,t)}function M_(i,t){i.uniform4iv(this.addr,t)}function S_(i,t){i.uniform1uiv(this.addr,t)}function w_(i,t){i.uniform2uiv(this.addr,t)}function E_(i,t){i.uniform3uiv(this.addr,t)}function T_(i,t){i.uniform4uiv(this.addr,t)}function A_(i,t,e){let n=this.cache,r=t.length,s=lh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Q0,s[o])}function R_(i,t,e){let n=this.cache,r=t.length,s=lh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ep,s[o])}function C_(i,t,e){let n=this.cache,r=t.length,s=lh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||np,s[o])}function P_(i,t,e){let n=this.cache,r=t.length,s=lh(e,r);Ye(n,s)||(i.uniform1iv(this.addr,s),Ze(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||tp,s[o])}function I_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return b_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u_(e.type)}},sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I_(e.type)}},of=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},nf=/(\w+)(\])?(\[|\.)?/g;function H0(i,t){i.seq.push(t),i.map[t.id]=t}function L_(i,t,e){let n=i.name,r=n.length;for(nf.lastIndex=0;;){let s=nf.exec(n),o=nf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){H0(e,c===void 0?new rf(a,i,t):new sf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new of(a),H0(e,u)),e=u}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);L_(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function V0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var D_=37297,U_=0;function N_(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var G0=new oe;function F_(i){xe._getMatrix(G0,xe.workingColorSpace,i);let t=`mat3( ${G0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function W0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+N_(i.getShaderSource(t),a)}else return s}function O_(i,t){let e=F_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B_(i,t){let e;switch(t){case i0:e="Linear";break;case r0:e="Reinhard";break;case s0:e="Cineon";break;case o0:e="ACESFilmic";break;case l0:e="AgX";break;case xc:e="Neutral";break;case a0:e="Custom";break;default:ee("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new N;function k_(){xe.getLuminanceCoefficients(sh);let i=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function X0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function q0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(i){return i.replace(G_,X_)}var W_=new Map;function X_(i,t){let e=le[t];if(e===void 0){let n=W_.get(t);if(n!==void 0)e=le[n],ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return af(e)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(i){return i.replace(q_,$_)}function $_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Y0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Z_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function K_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case e0:t="ENVMAP_BLENDING_MIX";break;case n0:t="ENVMAP_BLENDING_ADD";break}return t}function j_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Q_(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Y_(e),c=Z_(e),h=J_(e),u=K_(e),f=j_(e),d=z_(e),g=H_(s),v=r.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tr?"#define TONE_MAPPING":"",e.toneMapping!==tr?le.tonemapping_pars_fragment:"",e.toneMapping!==tr?B_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,O_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=af(o),o=X0(o,e),o=q0(o,e),a=af(a),a=X0(a,e),a=q0(a,e),o=$0(o),a=$0(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,w=b+p+a,P=V0(r,r.VERTEX_SHADER,S),E=V0(r,r.FRAGMENT_SHADER,w);r.attachShader(v,P),r.attachShader(v,E),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function M(T){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(P)||"",B=r.getShaderInfoLog(E)||"",V=L.trim(),W=D.trim(),H=B.trim(),k=!0,lt=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,P,E);else{let mt=W0(r,P,"vertex"),wt=W0(r,E,"fragment");ae("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+mt+`
`+wt)}else V!==""?ee("WebGLProgram: Program Info Log:",V):(W===""||H==="")&&(lt=!1);lt&&(T.diagnostics={runnable:k,programLog:V,vertexShader:{log:W,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(P),r.deleteShader(E),A=new oo(r,v),x=V_(r,v)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let x;this.getAttributes=function(){return x===void 0&&M(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,D_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var t2=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cf(t),e.set(t,n)),n}},cf=class{constructor(t){this.id=t2++,this.code=t,this.usedTimes=0}};function e2(i,t,e,n,r,s,o){let a=new Xs,l=new lf,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,T,L,D){let B=L.fog,V=D.geometry,W=x.isMeshStandardMaterial?L.environment:null,H=(x.isMeshStandardMaterial?e:t).get(x.envMap||W),k=H&&H.mapping===va?H.image.height:null,lt=g[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,wt=mt!==void 0?mt.length:0,qt=0;V.morphAttributes.position!==void 0&&(qt=1),V.morphAttributes.normal!==void 0&&(qt=2),V.morphAttributes.color!==void 0&&(qt=3);let zt,Yt,j,z;if(lt){let de=Ii[lt];zt=de.vertexShader,Yt=de.fragmentShader}else zt=x.vertexShader,Yt=x.fragmentShader,l.update(x),j=l.getVertexShaderID(x),z=l.getFragmentShaderID(x);let U=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ct=D.isInstancedMesh===!0,ht=D.isBatchedMesh===!0,vt=!!x.map,Ut=!!x.matcap,yt=!!H,Q=!!x.aoMap,I=!!x.lightMap,K=!!x.bumpMap,rt=!!x.normalMap,xt=!!x.displacementMap,pt=!!x.emissiveMap,Ot=!!x.metalnessMap,Tt=!!x.roughnessMap,Y=x.anisotropy>0,R=x.clearcoat>0,_=x.dispersion>0,O=x.iridescence>0,q=x.sheen>0,et=x.transmission>0,X=Y&&!!x.anisotropyMap,st=R&&!!x.clearcoatMap,ut=R&&!!x.clearcoatNormalMap,St=R&&!!x.clearcoatRoughnessMap,Mt=O&&!!x.iridescenceMap,ot=O&&!!x.iridescenceThicknessMap,ft=q&&!!x.sheenColorMap,Dt=q&&!!x.sheenRoughnessMap,Bt=!!x.specularMap,Pt=!!x.specularColorMap,Vt=!!x.specularIntensityMap,F=et&&!!x.transmissionMap,It=et&&!!x.thicknessMap,Ct=!!x.gradientMap,Et=!!x.alphaMap,gt=x.alphaTest>0,dt=!!x.alphaHash,Ht=!!x.extensions,Qt=tr;x.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let we={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:zt,fragmentShader:Yt,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ht,batchingColor:ht&&D._colorsTexture!==null,instancing:ct,instancingColor:ct&&D.instanceColor!==null,instancingMorph:ct&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Jr,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:Ut,envMap:yt,envMapMode:yt&&H.mapping,envMapCubeUVHeight:k,aoMap:Q,lightMap:I,bumpMap:K,normalMap:rt,displacementMap:f&&xt,emissiveMap:pt,normalMapObjectSpace:rt&&x.normalMapType===f0,normalMapTangentSpace:rt&&x.normalMapType===ih,metalnessMap:Ot,roughnessMap:Tt,anisotropy:Y,anisotropyMap:X,clearcoat:R,clearcoatMap:st,clearcoatNormalMap:ut,clearcoatRoughnessMap:St,dispersion:_,iridescence:O,iridescenceMap:Mt,iridescenceThicknessMap:ot,sheen:q,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:Bt,specularColorMap:Pt,specularIntensityMap:Vt,transmission:et,transmissionMap:F,thicknessMap:It,gradientMap:Ct,opaque:x.transparent===!1&&x.blending===$i&&x.alphaToCoverage===!1,alphaMap:Et,alphaTest:gt,alphaHash:dt,combine:x.combine,mapUv:vt&&v(x.map.channel),aoMapUv:Q&&v(x.aoMap.channel),lightMapUv:I&&v(x.lightMap.channel),bumpMapUv:K&&v(x.bumpMap.channel),normalMapUv:rt&&v(x.normalMap.channel),displacementMapUv:xt&&v(x.displacementMap.channel),emissiveMapUv:pt&&v(x.emissiveMap.channel),metalnessMapUv:Ot&&v(x.metalnessMap.channel),roughnessMapUv:Tt&&v(x.roughnessMap.channel),anisotropyMapUv:X&&v(x.anisotropyMap.channel),clearcoatMapUv:st&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ut&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(x.sheenRoughnessMap.channel),specularMapUv:Bt&&v(x.specularMap.channel),specularColorMapUv:Pt&&v(x.specularColorMap.channel),specularIntensityMapUv:Vt&&v(x.specularIntensityMap.channel),transmissionMapUv:F&&v(x.transmissionMap.channel),thicknessMapUv:It&&v(x.thicknessMap.channel),alphaMapUv:Et&&v(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(rt||Y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(vt||Et),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:pt&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Me,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let T in x.defines)y.push(T),y.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(b(y,x),S(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function b(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function S(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function w(x){let y=g[x.type],T;if(y){let L=Ii[y];T=S0.clone(L.uniforms)}else T=x.uniforms;return T}function P(x,y){let T;for(let L=0,D=h.length;L<D;L++){let B=h[L];if(B.cacheKey===y){T=B,++T.usedTimes;break}}return T===void 0&&(T=new Q_(i,y,x,s),h.push(T)),T}function E(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function M(x){l.remove(x)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:P,releaseProgram:E,releaseShaderCache:M,programs:h,dispose:A}}function n2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function i2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function J0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||i2),n.length>1&&n.sort(f||Z0),r.length>1&&r.sort(f||Z0)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function r2(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new J0,i.set(n,[o])):r>=s.length?(o=new J0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Rt};break;case"SpotLight":e={position:new N,direction:new N,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function o2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a2=0;function l2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c2(i){let t=new s2,e=o2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new fe,o=new fe;function a(c){let h=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,S=0,w=0,P=0,E=0,M=0;c.sort(l2);for(let x=0,y=c.length;x<y;x++){let T=c[x],L=T.color,D=T.intensity,B=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],D);M++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let H=T.shadow,k=e.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=T.shadow.matrix,b++}n.directional[d]=W,d++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(L).multiplyScalar(D),W.distance=B,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[v]=W;let H=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,H.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[v]=H.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=V,w++}v++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(L).multiplyScalar(D),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=W,m++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let H=T.shadow,k=e.get(T);k.shadowIntensity=H.intensity,k.shadowBias=H.bias,k.shadowNormalBias=H.normalBias,k.shadowRadius=H.radius,k.shadowMapSize=H.mapSize,k.shadowCameraNear=H.camera.near,k.shadowCameraFar=H.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=W,g++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(D),W.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==w||A.numSpotMaps!==P||A.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=w+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=M,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=w,A.numSpotMaps=P,A.numLightProbes=M,n.version=a2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let S=c[p];if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let w=n.hemi[v];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function K0(i){let t=new c2(i),e=[],n=[];function r(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function h2(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new K0(i),t.set(r,[a])):s>=o.length?(a=new K0(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d2(i,t,e){let n=new Zs,r=new bt,s=new bt,o=new Te,a=new Zl({depthPacking:u0}),l=new Jl,c={},h=e.maxTextureSize,u={[Wn]:$e,[$e]:Wn,[Me]:Me},f=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(E,M,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let x=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ri),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==Ai&&this.type===Ai,B=p===Ai&&this.type!==Ai;for(let V=0,W=E.length;V<W;V++){let H=E[V],k=H.shadow;if(k===void 0){ee("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let lt=k.getFrameExtents();if(r.multiply(lt),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/lt.x),r.x=s.x*lt.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/lt.y),r.y=s.y*lt.y,k.mapSize.y=s.y)),k.map===null||D===!0||B===!0){let wt=this.type!==Ai?{minFilter:Nn,magFilter:Nn}:{};k.map!==null&&k.map.dispose(),k.map=new jn(r.x,r.y,wt),k.map.texture.name=H.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let mt=k.getViewportCount();for(let wt=0;wt<mt;wt++){let qt=k.getViewport(wt);o.set(s.x*qt.x,s.y*qt.y,s.x*qt.z,s.y*qt.w),L.viewport(o),k.updateMatrices(H,wt),n=k.getFrustum(),w(M,A,k.camera,H,this.type)}k.isPointLightShadow!==!0&&this.type===Ai&&b(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,y,T)};function b(E,M){let A=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new jn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,A,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,A,d,v,null)}function S(E,M,A,x){let y=null,T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)y=T;else if(y=A.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let L=y.uuid,D=M.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let V=B[D];V===void 0&&(V=y.clone(),B[D]=V,M.addEventListener("dispose",P)),y=V}if(y.visible=M.visible,y.wireframe=M.wireframe,x===Ai?y.side=M.shadowSide!==null?M.shadowSide:M.side:y.side=M.shadowSide!==null?M.shadowSide:u[M.side],y.alphaMap=M.alphaMap,y.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,y.map=M.map,y.clipShadows=M.clipShadows,y.clippingPlanes=M.clippingPlanes,y.clipIntersection=M.clipIntersection,y.displacementMap=M.displacementMap,y.displacementScale=M.displacementScale,y.displacementBias=M.displacementBias,y.wireframeLinewidth=M.wireframeLinewidth,y.linewidth=M.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=A}return y}function w(E,M,A,x,y){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ai)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let D=t.update(E),B=E.material;if(Array.isArray(B)){let V=D.groups;for(let W=0,H=V.length;W<H;W++){let k=V[W],lt=B[k.materialIndex];if(lt&&lt.visible){let mt=S(E,lt,x,y);E.onBeforeShadow(i,E,M,A,D,mt,k),i.renderBufferDirect(A,null,D,mt,E,k),E.onAfterShadow(i,E,M,A,D,mt,k)}}}else if(B.visible){let V=S(E,B,x,y);E.onBeforeShadow(i,E,M,A,D,V,null),i.renderBufferDirect(A,null,D,V,E,null),E.onAfterShadow(i,E,M,A,D,V,null)}}let L=E.children;for(let D=0,B=L.length;D<B;D++)w(L[D],M,A,x,y)}function P(E){E.target.removeEventListener("dispose",P);for(let A in c){let x=c[A],y=E.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var p2={[cc]:hc,[uc]:pc,[fc]:mc,[Zr]:dc,[hc]:cc,[pc]:uc,[mc]:fc,[dc]:Zr};function m2(i,t){function e(){let F=!1,It=new Te,Ct=null,Et=new Te(0,0,0,0);return{setMask:function(gt){Ct!==gt&&!F&&(i.colorMask(gt,gt,gt,gt),Ct=gt)},setLocked:function(gt){F=gt},setClear:function(gt,dt,Ht,Qt,we){we===!0&&(gt*=Qt,dt*=Qt,Ht*=Qt),It.set(gt,dt,Ht,Qt),Et.equals(It)===!1&&(i.clearColor(gt,dt,Ht,Qt),Et.copy(It))},reset:function(){F=!1,Ct=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,It=!1,Ct=null,Et=null,gt=null;return{setReversed:function(dt){if(It!==dt){let Ht=t.get("EXT_clip_control");dt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),It=dt;let Qt=gt;gt=null,this.setClear(Qt)}},getReversed:function(){return It},setTest:function(dt){dt?U(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(dt){Ct!==dt&&!F&&(i.depthMask(dt),Ct=dt)},setFunc:function(dt){if(It&&(dt=p2[dt]),Et!==dt){switch(dt){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=dt}},setLocked:function(dt){F=dt},setClear:function(dt){gt!==dt&&(It&&(dt=1-dt),i.clearDepth(dt),gt=dt)},reset:function(){F=!1,Ct=null,Et=null,gt=null,It=!1}}}function r(){let F=!1,It=null,Ct=null,Et=null,gt=null,dt=null,Ht=null,Qt=null,we=null;return{setTest:function(de){F||(de?U(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(de){It!==de&&!F&&(i.stencilMask(de),It=de)},setFunc:function(de,_n,Ce){(Ct!==de||Et!==_n||gt!==Ce)&&(i.stencilFunc(de,_n,Ce),Ct=de,Et=_n,gt=Ce)},setOp:function(de,_n,Ce){(dt!==de||Ht!==_n||Qt!==Ce)&&(i.stencilOp(de,_n,Ce),dt=de,Ht=_n,Qt=Ce)},setLocked:function(de){F=de},setClear:function(de){we!==de&&(i.clearStencil(de),we=de)},reset:function(){F=!1,It=null,Ct=null,Et=null,gt=null,dt=null,Ht=null,Qt=null,we=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,S=null,w=null,P=null,E=null,M=new Rt(0,0,0),A=0,x=!1,y=null,T=null,L=null,D=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,H=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=H>=2);let lt=null,mt={},wt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),zt=new Te().fromArray(wt),Yt=new Te().fromArray(qt);function j(F,It,Ct,Et){let gt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Ct;Ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(It+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return dt}let z={};z[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Zr),K(!1),rt(Lu),U(i.CULL_FACE),Q(Ri);function U(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function tt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ct(F,It){return u[F]!==It?(i.bindFramebuffer(F,It),u[F]=It,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function ht(F,It){let Ct=d,Et=!1;if(F){Ct=f.get(It),Ct===void 0&&(Ct=[],f.set(It,Ct));let gt=F.textures;if(Ct.length!==gt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ht=gt.length;dt<Ht;dt++)Ct[dt]=i.COLOR_ATTACHMENT0+dt;Ct.length=gt.length,Et=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Et=!0);Et&&i.drawBuffers(Ct)}function vt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Ut={[_r]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Ut[zd]=i.MIN,Ut[Hd]=i.MAX;let yt={[Vd]:i.ZERO,[Gd]:i.ONE,[Wd]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(F,It,Ct,Et,gt,dt,Ht,Qt,we,de){if(F===Ri){v===!0&&(tt(i.BLEND),v=!1);return}if(v===!1&&(U(i.BLEND),v=!0),F!==Od){if(F!==m||de!==x){if((p!==_r||w!==_r)&&(i.blendEquation(i.FUNC_ADD),p=_r,w=_r),de)switch(F){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",F);break}else switch(F){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uu:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",F);break}b=null,S=null,P=null,E=null,M.set(0,0,0),A=0,m=F,x=de}return}gt=gt||It,dt=dt||Ct,Ht=Ht||Et,(It!==p||gt!==w)&&(i.blendEquationSeparate(Ut[It],Ut[gt]),p=It,w=gt),(Ct!==b||Et!==S||dt!==P||Ht!==E)&&(i.blendFuncSeparate(yt[Ct],yt[Et],yt[dt],yt[Ht]),b=Ct,S=Et,P=dt,E=Ht),(Qt.equals(M)===!1||we!==A)&&(i.blendColor(Qt.r,Qt.g,Qt.b,we),M.copy(Qt),A=we),m=F,x=!1}function I(F,It){F.side===Me?tt(i.CULL_FACE):U(i.CULL_FACE);let Ct=F.side===$e;It&&(Ct=!Ct),K(Ct),F.blending===$i&&F.transparent===!1?Q(Ri):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Et=F.stencilWrite;a.setTest(Et),Et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function rt(F){F!==Nd?(U(i.CULL_FACE),F!==T&&(F===Lu?i.cullFace(i.BACK):F===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),T=F}function xt(F){F!==L&&(W&&i.lineWidth(F),L=F)}function pt(F,It,Ct){F?(U(i.POLYGON_OFFSET_FILL),(D!==It||B!==Ct)&&(i.polygonOffset(It,Ct),D=It,B=Ct)):tt(i.POLYGON_OFFSET_FILL)}function Ot(F){F?U(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function Tt(F){F===void 0&&(F=i.TEXTURE0+V-1),lt!==F&&(i.activeTexture(F),lt=F)}function Y(F,It,Ct){Ct===void 0&&(lt===null?Ct=i.TEXTURE0+V-1:Ct=lt);let Et=mt[Ct];Et===void 0&&(Et={type:void 0,texture:void 0},mt[Ct]=Et),(Et.type!==F||Et.texture!==It)&&(lt!==Ct&&(i.activeTexture(Ct),lt=Ct),i.bindTexture(F,It||z[F]),Et.type=F,Et.texture=It)}function R(){let F=mt[lt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function q(){try{i.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function et(){try{i.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ut(){try{i.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function St(){try{i.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Mt(){try{i.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ot(){try{i.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ft(F){zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),zt.copy(F))}function Dt(F){Yt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Yt.copy(F))}function Bt(F,It){let Ct=c.get(It);Ct===void 0&&(Ct=new WeakMap,c.set(It,Ct));let Et=Ct.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(It,F.name),Ct.set(F,Et))}function Pt(F,It){let Et=c.get(It).get(F);l.get(It)!==Et&&(i.uniformBlockBinding(It,Et,F.__bindingPointIndex),l.set(It,Et))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,mt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,S=null,w=null,P=null,E=null,M=new Rt(0,0,0),A=0,x=!1,y=null,T=null,L=null,D=null,B=null,zt.set(0,0,i.canvas.width,i.canvas.height),Yt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:U,disable:tt,bindFramebuffer:ct,drawBuffers:ht,useProgram:vt,setBlending:Q,setMaterial:I,setFlipSided:K,setCullFace:rt,setLineWidth:xt,setPolygonOffset:pt,setScissorTest:Ot,activeTexture:Tt,bindTexture:Y,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:Mt,texImage3D:ot,updateUBOMapping:Bt,uniformBlockBinding:Pt,texStorage2D:ut,texStorage3D:St,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:st,scissor:ft,viewport:Dt,reset:Vt}}function g2(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return d?new OffscreenCanvas(R,_):Wo("canvas")}function v(R,_,O){let q=1,et=Y(R);if((et.width>O||et.height>O)&&(q=O/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let X=Math.floor(q*et.width),st=Math.floor(q*et.height);u===void 0&&(u=g(X,st));let ut=_?g(X,st):u;return ut.width=X,ut.height=st,ut.getContext("2d").drawImage(R,0,0,X,st),ee("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+st+")."),ut}else return"data"in R&&ee("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,_,O,q,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=_;if(_===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),_===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let st=et?Vo:xe.getTransfer(q);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=st===Ae?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function w(R,_){let O;return R?_===null||_===wr||_===io?O=i.DEPTH24_STENCIL8:_===fi?O=i.DEPTH32F_STENCIL8:_===no&&(O=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===wr||_===io?O=i.DEPTH_COMPONENT24:_===fi?O=i.DEPTH_COMPONENT32F:_===no&&(O=i.DEPTH_COMPONENT16),O}function P(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nn&&R.minFilter!==wn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function E(R){let _=R.target;_.removeEventListener("dispose",E),A(_),_.isVideoTexture&&h.delete(_)}function M(R){let _=R.target;_.removeEventListener("dispose",M),y(_)}function A(R){let _=n.get(R);if(_.__webglInit===void 0)return;let O=R.source,q=f.get(O);if(q){let et=q[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&x(R),Object.keys(q).length===0&&f.delete(O)}n.remove(R)}function x(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let O=R.source,q=f.get(O);delete q[_.__cacheKey],o.memory.textures--}function y(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(_.__webglFramebuffer[q]))for(let et=0;et<_.__webglFramebuffer[q].length;et++)i.deleteFramebuffer(_.__webglFramebuffer[q][et]);else i.deleteFramebuffer(_.__webglFramebuffer[q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[q])}else{if(Array.isArray(_.__webglFramebuffer))for(let q=0;q<_.__webglFramebuffer.length;q++)i.deleteFramebuffer(_.__webglFramebuffer[q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let q=0;q<_.__webglColorRenderbuffer.length;q++)_.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=R.textures;for(let q=0,et=O.length;q<et;q++){let X=n.get(O[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(R)}let T=0;function L(){T=0}function D(){let R=T;return R>=r.maxTextures&&ee("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),T+=1,R}function B(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function V(R,_){let O=n.get(R);if(R.isVideoTexture&&Ot(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let q=R.image;if(q===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{z(O,R,_);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function W(R,_){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){z(O,R,_);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function H(R,_){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){z(O,R,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function k(R,_){let O=n.get(R);if(R.version>0&&O.__version!==R.version){U(O,R,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let lt={[Bs]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},mt={[Nn]:i.NEAREST,[c0]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[_c]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},wt={[d0]:i.NEVER,[y0]:i.ALWAYS,[p0]:i.LESS,[Gu]:i.LEQUAL,[m0]:i.EQUAL,[v0]:i.GEQUAL,[g0]:i.GREATER,[x0]:i.NOTEQUAL};function qt(R,_){if(_.type===fi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===wn||_.magFilter===_c||_.magFilter===ya||_.magFilter===Pi||_.minFilter===wn||_.minFilter===_c||_.minFilter===ya||_.minFilter===Pi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,lt[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,lt[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,lt[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,wt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Nn||_.minFilter!==ya&&_.minFilter!==Pi||_.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function zt(R,_){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",E));let q=_.source,et=f.get(q);et===void 0&&(et={},f.set(q,et));let X=B(_);if(X!==R.__cacheKey){et[X]===void 0&&(et[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[X].usedTimes++;let st=et[R.__cacheKey];st!==void 0&&(et[R.__cacheKey].usedTimes--,st.usedTimes===0&&x(_)),R.__cacheKey=X,R.__webglTexture=et[X].texture}return O}function Yt(R,_,O){return Math.floor(Math.floor(R/O)/_)}function j(R,_,O,q){let X=R.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,q,_.data);else{X.sort((ot,ft)=>ot.start-ft.start);let st=0;for(let ot=1;ot<X.length;ot++){let ft=X[st],Dt=X[ot],Bt=ft.start+ft.count,Pt=Yt(Dt.start,_.width,4),Vt=Yt(ft.start,_.width,4);Dt.start<=Bt+1&&Pt===Vt&&Yt(Dt.start+Dt.count-1,_.width,4)===Pt?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++st,X[st]=Dt)}X.length=st+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Mt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ot=0,ft=X.length;ot<ft;ot++){let Dt=X[ot],Bt=Math.floor(Dt.start/4),Pt=Math.ceil(Dt.count/4),Vt=Bt%_.width,F=Math.floor(Bt/_.width),It=Pt,Ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Vt,F,It,Ct,O,q,_.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function z(R,_,O){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let et=zt(R,_),X=_.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+O);let st=n.get(X);if(X.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+O);let ut=xe.getPrimaries(xe.workingColorSpace),St=_.colorSpace===di?null:xe.getPrimaries(_.colorSpace),Mt=_.colorSpace===di||ut===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let ot=v(_.image,!1,r.maxTextureSize);ot=Tt(_,ot);let ft=s.convert(_.format,_.colorSpace),Dt=s.convert(_.type),Bt=S(_.internalFormat,ft,Dt,_.colorSpace,_.isVideoTexture);qt(q,_);let Pt,Vt=_.mipmaps,F=_.isVideoTexture!==!0,It=st.__version===void 0||et===!0,Ct=X.dataReady,Et=P(_,ot);if(_.isDepthTexture)Bt=w(_.format===ro,_.type),It&&(F?e.texStorage2D(i.TEXTURE_2D,1,Bt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ot.width,ot.height,0,ft,Dt,null));else if(_.isDataTexture)if(Vt.length>0){F&&It&&e.texStorage2D(i.TEXTURE_2D,Et,Bt,Vt[0].width,Vt[0].height);for(let gt=0,dt=Vt.length;gt<dt;gt++)Pt=Vt[gt],F?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Pt.width,Pt.height,ft,Dt,Pt.data):e.texImage2D(i.TEXTURE_2D,gt,Bt,Pt.width,Pt.height,0,ft,Dt,Pt.data);_.generateMipmaps=!1}else F?(It&&e.texStorage2D(i.TEXTURE_2D,Et,Bt,ot.width,ot.height),Ct&&j(_,ot,ft,Dt)):e.texImage2D(i.TEXTURE_2D,0,Bt,ot.width,ot.height,0,ft,Dt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){F&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Bt,Vt[0].width,Vt[0].height,ot.depth);for(let gt=0,dt=Vt.length;gt<dt;gt++)if(Pt=Vt[gt],_.format!==ti)if(ft!==null)if(F){if(Ct)if(_.layerUpdates.size>0){let Ht=Ku(Pt.width,Pt.height,_.format,_.type);for(let Qt of _.layerUpdates){let we=Pt.data.subarray(Qt*Ht/Pt.data.BYTES_PER_ELEMENT,(Qt+1)*Ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Qt,Pt.width,Pt.height,1,ft,we)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Pt.width,Pt.height,ot.depth,ft,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Bt,Pt.width,Pt.height,ot.depth,0,Pt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Pt.width,Pt.height,ot.depth,ft,Dt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Bt,Pt.width,Pt.height,ot.depth,0,ft,Dt,Pt.data)}else{F&&It&&e.texStorage2D(i.TEXTURE_2D,Et,Bt,Vt[0].width,Vt[0].height);for(let gt=0,dt=Vt.length;gt<dt;gt++)Pt=Vt[gt],_.format!==ti?ft!==null?F?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Pt.width,Pt.height,ft,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Bt,Pt.width,Pt.height,0,Pt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Pt.width,Pt.height,ft,Dt,Pt.data):e.texImage2D(i.TEXTURE_2D,gt,Bt,Pt.width,Pt.height,0,ft,Dt,Pt.data)}else if(_.isDataArrayTexture)if(F){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Bt,ot.width,ot.height,ot.depth),Ct)if(_.layerUpdates.size>0){let gt=Ku(ot.width,ot.height,_.format,_.type);for(let dt of _.layerUpdates){let Ht=ot.data.subarray(dt*gt/ot.data.BYTES_PER_ELEMENT,(dt+1)*gt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,ot.width,ot.height,1,ft,Dt,Ht)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,ft,Dt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ot.width,ot.height,ot.depth,0,ft,Dt,ot.data);else if(_.isData3DTexture)F?(It&&e.texStorage3D(i.TEXTURE_3D,Et,Bt,ot.width,ot.height,ot.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,ft,Dt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ot.width,ot.height,ot.depth,0,ft,Dt,ot.data);else if(_.isFramebufferTexture){if(It)if(F)e.texStorage2D(i.TEXTURE_2D,Et,Bt,ot.width,ot.height);else{let gt=ot.width,dt=ot.height;for(let Ht=0;Ht<Et;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Bt,gt,dt,0,ft,Dt,null),gt>>=1,dt>>=1}}else if(Vt.length>0){if(F&&It){let gt=Y(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Et,Bt,gt.width,gt.height)}for(let gt=0,dt=Vt.length;gt<dt;gt++)Pt=Vt[gt],F?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ft,Dt,Pt):e.texImage2D(i.TEXTURE_2D,gt,Bt,ft,Dt,Pt);_.generateMipmaps=!1}else if(F){if(It){let gt=Y(ot);e.texStorage2D(i.TEXTURE_2D,Et,Bt,gt.width,gt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Dt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Bt,ft,Dt,ot);m(_)&&p(q),st.__version=X.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function U(R,_,O){if(_.image.length!==6)return;let q=zt(R,_),et=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let X=n.get(et);if(et.version!==X.__version||q===!0){e.activeTexture(i.TEXTURE0+O);let st=xe.getPrimaries(xe.workingColorSpace),ut=_.colorSpace===di?null:xe.getPrimaries(_.colorSpace),St=_.colorSpace===di||st===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Mt=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,ft=[];for(let dt=0;dt<6;dt++)!Mt&&!ot?ft[dt]=v(_.image[dt],!0,r.maxCubemapSize):ft[dt]=ot?_.image[dt].image:_.image[dt],ft[dt]=Tt(_,ft[dt]);let Dt=ft[0],Bt=s.convert(_.format,_.colorSpace),Pt=s.convert(_.type),Vt=S(_.internalFormat,Bt,Pt,_.colorSpace),F=_.isVideoTexture!==!0,It=X.__version===void 0||q===!0,Ct=et.dataReady,Et=P(_,Dt);qt(i.TEXTURE_CUBE_MAP,_);let gt;if(Mt){F&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,Dt.width,Dt.height);for(let dt=0;dt<6;dt++){gt=ft[dt].mipmaps;for(let Ht=0;Ht<gt.length;Ht++){let Qt=gt[Ht];_.format!==ti?Bt!==null?F?Ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Qt.width,Qt.height,Bt,Qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,Vt,Qt.width,Qt.height,0,Qt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,0,0,Qt.width,Qt.height,Bt,Pt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht,Vt,Qt.width,Qt.height,0,Bt,Pt,Qt.data)}}}else{if(gt=_.mipmaps,F&&It){gt.length>0&&Et++;let dt=Y(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Vt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(ot){F?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ft[dt].width,ft[dt].height,Bt,Pt,ft[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,ft[dt].width,ft[dt].height,0,Bt,Pt,ft[dt].data);for(let Ht=0;Ht<gt.length;Ht++){let we=gt[Ht].image[dt].image;F?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,we.width,we.height,Bt,Pt,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,Vt,we.width,we.height,0,Bt,Pt,we.data)}}else{F?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Bt,Pt,ft[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Vt,Bt,Pt,ft[dt]);for(let Ht=0;Ht<gt.length;Ht++){let Qt=gt[Ht];F?Ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,0,0,Bt,Pt,Qt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ht+1,Vt,Bt,Pt,Qt.image[dt])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),X.__version=et.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function tt(R,_,O,q,et,X){let st=s.convert(O.format,O.colorSpace),ut=s.convert(O.type),St=S(O.internalFormat,st,ut,O.colorSpace),Mt=n.get(_),ot=n.get(O);if(ot.__renderTarget=_,!Mt.__hasExternalTextures){let ft=Math.max(1,_.width>>X),Dt=Math.max(1,_.height>>X);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,X,St,ft,Dt,_.depth,0,st,ut,null):e.texImage2D(et,X,St,ft,Dt,0,st,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,et,ot.__webglTexture,0,xt(_)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,et,ot.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(R,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let q=_.depthTexture,et=q&&q.isDepthTexture?q.type:null,X=w(_.stencilBuffer,et),st=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=xt(_);pt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,X,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,R)}else{let q=_.textures;for(let et=0;et<q.length;et++){let X=q[et],st=s.convert(X.format,X.colorSpace),ut=s.convert(X.type),St=S(X.internalFormat,st,ut,X.colorSpace),Mt=xt(_);O&&pt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,St,_.width,_.height):pt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,St,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,St,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(_.depthTexture);q.__renderTarget=_,(!q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);let et=q.__webglTexture,X=xt(_);if(_.depthTexture.format===ks)pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(_.depthTexture.format===ro)pt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function vt(R){let _=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=q}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?ht(_.__webglFramebuffer[0],R):ht(_.__webglFramebuffer,R)}else if(O){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),ct(_.__webglDepthbuffer[q],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ct(_.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,_,O){let q=n.get(R);_!==void 0&&tt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&vt(R)}function yt(R){let _=R.texture,O=n.get(R),q=n.get(_);R.addEventListener("dispose",M);let et=R.textures,X=R.isWebGLCubeRenderTarget===!0,st=et.length>1;if(st||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ut]=[];for(let St=0;St<_.mipmaps.length;St++)O.__webglFramebuffer[ut][St]=i.createFramebuffer()}else O.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ut=0;ut<_.mipmaps.length;ut++)O.__webglFramebuffer[ut]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(st)for(let ut=0,St=et.length;ut<St;ut++){let Mt=n.get(et[ut]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&pt(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let St=et[ut];O.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ut]);let Mt=s.convert(St.format,St.colorSpace),ot=s.convert(St.type),ft=S(St.internalFormat,Mt,ot,St.colorSpace,R.isXRRenderTarget===!0),Dt=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,O.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),qt(i.TEXTURE_CUBE_MAP,_);for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)tt(O.__webglFramebuffer[ut][St],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St);else tt(O.__webglFramebuffer[ut],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let ut=0,St=et.length;ut<St;ut++){let Mt=et[ut],ot=n.get(Mt),ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,ot.__webglTexture),qt(ft,Mt),tt(O.__webglFramebuffer,R,Mt,i.COLOR_ATTACHMENT0+ut,ft,0),m(Mt)&&p(ft)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),qt(ut,_),_.mipmaps&&_.mipmaps.length>0)for(let St=0;St<_.mipmaps.length;St++)tt(O.__webglFramebuffer[St],R,_,i.COLOR_ATTACHMENT0,ut,St);else tt(O.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,ut,0);m(_)&&p(ut),e.unbindTexture()}R.depthBuffer&&vt(R)}function Q(R){let _=R.textures;for(let O=0,q=_.length;O<q;O++){let et=_[O];if(m(et)){let X=b(R),st=n.get(et).__webglTexture;e.bindTexture(X,st),p(X),e.unbindTexture()}}}let I=[],K=[];function rt(R){if(R.samples>0){if(pt(R)===!1){let _=R.textures,O=R.width,q=R.height,et=i.COLOR_BUFFER_BIT,X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(R),ut=_.length>1;if(ut)for(let Mt=0;Mt<_.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let St=R.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Mt=0;Mt<_.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[Mt]);let ot=n.get(_[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,et,i.NEAREST),l===!0&&(I.length=0,K.length=0,I.push(i.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(I.push(X),K.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Mt=0;Mt<_.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,st.__webglColorRenderbuffer[Mt]);let ot=n.get(_[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function xt(R){return Math.min(r.maxSamples,R.samples)}function pt(R){let _=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ot(R){let _=o.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Tt(R,_){let O=R.colorSpace,q=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Jr&&O!==di&&(xe.getTransfer(O)===Ae?(q!==ti||et!==ui)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",O)),_}function Y(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Ut,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=pt}function x2(i,t){function e(n,r=di){let s,o=xe.getTransfer(r);if(n===ui)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ou)return i.BYTE;if(n===Bu)return i.SHORT;if(n===no)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===wr)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===ti)return i.RGBA;if(n===ks)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ec)return i.RED_INTEGER;if(n===Tc)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===_a||n===ba||n===Ma||n===Sa)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Nc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Dc||n===Uc)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===$c||n===Yc||n===Zc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Kc||n===jc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jc)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===th||n===eh||n===nh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===th)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:v2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends Yi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new hf,p={},b=e.getContextAttributes(),S=null,w=null,P=[],E=[],M=new bt,A=null,x=new qe;x.viewport=new Te;let y=new qe;y.viewport=new Te;let T=[x,y],L=new ac,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let U=P[z];return U===void 0&&(U=new qs,P[z]=U),U.getTargetRaySpace()},this.getControllerGrip=function(z){let U=P[z];return U===void 0&&(U=new qs,P[z]=U),U.getGripSpace()},this.getHand=function(z){let U=P[z];return U===void 0&&(U=new qs,P[z]=U),U.getHandSpace()};function V(z){let U=E.indexOf(z.inputSource);if(U===-1)return;let tt=P[U];tt!==void 0&&(tt.update(z.inputSource,z.frame,c||o),tt.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",H);for(let z=0;z<P.length;z++){let U=E[z];U!==null&&(E[z]=null,P[z].disconnect(U))}D=null,B=null,m.reset();for(let z in p)delete p[z];t.setRenderTarget(S),d=null,f=null,u=null,r=null,w=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",W),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ct=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=b.stencil?ro:ks,ct=b.stencil?io:wr);let vt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(vt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new jn(f.textureWidth,f.textureHeight,{format:ti,type:ui,depthTexture:new na(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,tt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new jn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(z){for(let U=0;U<z.removed.length;U++){let tt=z.removed[U],ct=E.indexOf(tt);ct>=0&&(E[ct]=null,P[ct].disconnect(tt))}for(let U=0;U<z.added.length;U++){let tt=z.added[U],ct=E.indexOf(tt);if(ct===-1){for(let vt=0;vt<P.length;vt++)if(vt>=E.length){E.push(tt),ct=vt;break}else if(E[vt]===null){E[vt]=tt,ct=vt;break}if(ct===-1)break}let ht=P[ct];ht&&ht.connect(tt)}}let k=new N,lt=new N;function mt(z,U,tt){k.setFromMatrixPosition(U.matrixWorld),lt.setFromMatrixPosition(tt.matrixWorld);let ct=k.distanceTo(lt),ht=U.projectionMatrix.elements,vt=tt.projectionMatrix.elements,Ut=ht[14]/(ht[10]-1),yt=ht[14]/(ht[10]+1),Q=(ht[9]+1)/ht[5],I=(ht[9]-1)/ht[5],K=(ht[8]-1)/ht[0],rt=(vt[8]+1)/vt[0],xt=Ut*K,pt=Ut*rt,Ot=ct/(-K+rt),Tt=Ot*-K;if(U.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Tt),z.translateZ(Ot),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ht[10]===-1)z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let Y=Ut+Ot,R=yt+Ot,_=xt-Tt,O=pt+(ct-Tt),q=Q*yt/R*Y,et=I*yt/R*Y;z.projectionMatrix.makePerspective(_,O,q,et,Y,R),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function wt(z,U){U===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(U.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let U=z.near,tt=z.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),L.near=y.near=x.near=U,L.far=y.far=x.far=tt,(D!==L.near||B!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,B=L.far),L.layers.mask=z.layers.mask|6,x.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let ct=z.parent,ht=L.cameras;wt(L,ct);for(let vt=0;vt<ht.length;vt++)wt(ht[vt],ct);ht.length===2?mt(L,x,y):L.projectionMatrix.copy(x.projectionMatrix),qt(z,L,ct)};function qt(z,U,tt){tt===null?z.matrix.copy(U.matrixWorld):(z.matrix.copy(tt.matrixWorld),z.matrix.invert(),z.matrix.multiply(U.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(z){return p[z]};let zt=null;function Yt(z,U){if(h=U.getViewerPose(c||o),g=U,h!==null){let tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let ct=!1;tt.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let yt=0;yt<tt.length;yt++){let Q=tt[yt],I=null;if(d!==null)I=d.getViewport(Q);else{let rt=u.getViewSubImage(f,Q);I=rt.viewport,yt===0&&(t.setRenderTargetTextures(w,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(w))}let K=T[yt];K===void 0&&(K=new qe,K.layers.enable(yt),K.viewport=new Te,T[yt]=K),K.matrix.fromArray(Q.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Q.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(I.x,I.y,I.width,I.height),yt===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push(K)}let ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let yt=u.getDepthInformation(tt[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,r.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let yt=0;yt<tt.length;yt++){let Q=tt[yt].camera;if(Q){let I=p[Q];I||(I=new ia,p[Q]=I);let K=u.getCameraImage(Q);I.sourceTexture=K}}}}for(let tt=0;tt<P.length;tt++){let ct=E[tt],ht=P[tt];ct!==null&&ht!==void 0&&ht.update(ct,U,c||o)}zt&&zt(z,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let j=new j0;j.setAnimationLoop(Yt),this.setAnimationLoop=function(z){zt=z},this.dispose=function(){}}},as=new On,_2=new fe;function b2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$u(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,S,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,w=b.envMapRotation;S&&(m.envMap.value=S,as.copy(w),as.x*=-1,as.y*=-1,as.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),m.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(as)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function M2(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let w=S.program;n.uniformBlockBinding(b,w)}function c(b,S){let w=r[b.id];w===void 0&&(g(b),w=h(b),r[b.id]=w,b.addEventListener("dispose",m));let P=S.program;n.updateUBOMapping(b,P);let E=t.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function h(b){let S=u();b.__bindingPointIndex=S;let w=i.createBuffer(),P=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,w),w}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return ae("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=r[b.id],w=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,M=w.length;E<M;E++){let A=Array.isArray(w[E])?w[E]:[w[E]];for(let x=0,y=A.length;x<y;x++){let T=A[x];if(d(T,E,x,P)===!0){let L=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],B=0;for(let V=0;V<D.length;V++){let W=D[V],H=v(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,L+B,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,B),B+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,w,P){let E=b.value,M=S+"_"+w;if(P[M]===void 0)return typeof E=="number"||typeof E=="boolean"?P[M]=E:P[M]=E.clone(),!0;{let A=P[M];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return P[M]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(b){let S=b.uniforms,w=0,P=16;for(let M=0,A=S.length;M<A;M++){let x=Array.isArray(S[M])?S[M]:[S[M]];for(let y=0,T=x.length;y<T;y++){let L=x[y],D=Array.isArray(L.value)?L.value:[L.value];for(let B=0,V=D.length;B<V;B++){let W=D[B],H=v(W),k=w%P,lt=k%H.boundary,mt=k+lt;w+=lt,mt!==0&&P-mt<H.storage&&(w+=P-mt),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=w,w+=H.storage}}}let E=w%P;return E>0&&(w+=P-E),b.__size=w,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ee("WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var S2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ir=null;function w2(){return ir===null&&(ir=new Ki(S2,32,32,Tc,er),ir.minFilter=wn,ir.magFilter=wn,ir.wrapS=bi,ir.wrapT=bi,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var oh=class{constructor(t={}){let{canvas:e=_0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Set([Rc,Ac,Ec]),v=new Set([ui,wr,no,io,Mc,Sc]),m=new Uint32Array(4),p=new Int32Array(4),b=null,S=null,w=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,M=!1;this._outputColorSpace=mn;let A=0,x=0,y=null,T=-1,L=null,D=new Te,B=new Te,V=null,W=new Rt(0),H=0,k=e.width,lt=e.height,mt=1,wt=null,qt=null,zt=new Te(0,0,k,lt),Yt=new Te(0,0,k,lt),j=!1,z=new Zs,U=!1,tt=!1,ct=new fe,ht=new N,vt=new Te,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Q(){return y===null?mt:1}let I=n;function K(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),I===null){let G="webgl2";if(I=K(G,C),I===null)throw K(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw C("WebGLRenderer: "+C.message),C}let rt,xt,pt,Ot,Tt,Y,R,_,O,q,et,X,st,ut,St,Mt,ot,ft,Dt,Bt,Pt,Vt,F,It;function Ct(){rt=new zy(I),rt.init(),Vt=new x2(I,rt),xt=new Iy(I,rt,t,Vt),pt=new m2(I,rt),xt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Ot=new Gy(I),Tt=new n2,Y=new g2(I,rt,pt,Tt,xt,Vt,Ot),R=new Dy(E),_=new ky(E),O=new $x(I),F=new Cy(I,O),q=new Hy(I,O,Ot,F),et=new Xy(I,q,O,Ot),Dt=new Wy(I,xt,Y),Mt=new Ly(Tt),X=new e2(E,R,_,rt,xt,F,Mt),st=new b2(E,Tt),ut=new r2,St=new h2(rt),ft=new Ry(E,R,_,pt,et,d,l),ot=new d2(E,et,xt),It=new M2(I,Ot,xt,pt),Bt=new Py(I,rt,Ot),Pt=new Vy(I,rt,Ot),Ot.programs=X.programs,E.capabilities=xt,E.extensions=rt,E.properties=Tt,E.renderLists=ut,E.shadowMap=ot,E.state=pt,E.info=Ot}Ct();let Et=new uf(E,I);this.xr=Et,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(C){C!==void 0&&(mt=C,this.setSize(k,lt,!1))},this.getSize=function(C){return C.set(k,lt)},this.setSize=function(C,G,nt=!0){if(Et.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,lt=G,e.width=Math.floor(C*mt),e.height=Math.floor(G*mt),nt===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(k*mt,lt*mt).floor()},this.setDrawingBufferSize=function(C,G,nt){k=C,lt=G,mt=nt,e.width=Math.floor(C*nt),e.height=Math.floor(G*nt),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(zt)},this.setViewport=function(C,G,nt,it){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,G,nt,it),pt.viewport(D.copy(zt).multiplyScalar(mt).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,G,nt,it){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,G,nt,it),pt.scissor(B.copy(Yt).multiplyScalar(mt).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(C){pt.setScissorTest(j=C)},this.setOpaqueSort=function(C){wt=C},this.setTransparentSort=function(C){qt=C},this.getClearColor=function(C){return C.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,nt=!0){let it=0;if(C){let $=!1;if(y!==null){let Lt=y.texture.format;$=g.has(Lt)}if($){let Lt=y.texture.type,Nt=v.has(Lt),Gt=ft.getClearColor(),kt=ft.getClearAlpha(),jt=Gt.r,te=Gt.g,Zt=Gt.b;Nt?(m[0]=jt,m[1]=te,m[2]=Zt,m[3]=kt,I.clearBufferuiv(I.COLOR,0,m)):(p[0]=jt,p[1]=te,p[2]=Zt,p[3]=kt,I.clearBufferiv(I.COLOR,0,p))}else it|=I.COLOR_BUFFER_BIT}G&&(it|=I.DEPTH_BUFFER_BIT),nt&&(it|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),ft.dispose(),ut.dispose(),St.dispose(),Tt.dispose(),R.dispose(),_.dispose(),et.dispose(),F.dispose(),It.dispose(),X.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",pe),Et.removeEventListener("sessionend",ie),Be.stop()};function gt(C){C.preventDefault(),Xo("WebGLRenderer: Context Lost."),M=!0}function dt(){Xo("WebGLRenderer: Context Restored."),M=!1;let C=Ot.autoReset,G=ot.enabled,nt=ot.autoUpdate,it=ot.needsUpdate,$=ot.type;Ct(),Ot.autoReset=C,ot.enabled=G,ot.autoUpdate=nt,ot.needsUpdate=it,ot.type=$}function Ht(C){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Qt(C){let G=C.target;G.removeEventListener("dispose",Qt),we(G)}function we(C){de(C),Tt.remove(C)}function de(C){let G=Tt.get(C).programs;G!==void 0&&(G.forEach(function(nt){X.releaseProgram(nt)}),C.isShaderMaterial&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,nt,it,$,Lt){G===null&&(G=Ut);let Nt=$.isMesh&&$.matrixWorld.determinant()<0,Gt=vi(C,G,nt,it,$);pt.setMaterial(it,Nt);let kt=nt.index,jt=1;if(it.wireframe===!0){if(kt=q.getWireframeAttribute(nt),kt===void 0)return;jt=2}let te=nt.drawRange,Zt=nt.attributes.position,ce=te.start*jt,ge=(te.start+te.count)*jt;Lt!==null&&(ce=Math.max(ce,Lt.start*jt),ge=Math.min(ge,(Lt.start+Lt.count)*jt)),kt!==null?(ce=Math.max(ce,0),ge=Math.min(ge,kt.count)):Zt!=null&&(ce=Math.max(ce,0),ge=Math.min(ge,Zt.count));let Z=ge-ce;if(Z<0||Z===1/0)return;F.setup($,it,Gt,nt,kt);let at,At=Bt;if(kt!==null&&(at=O.get(kt),At=Pt,At.setIndex(at)),$.isMesh)it.wireframe===!0?(pt.setLineWidth(it.wireframeLinewidth*Q()),At.setMode(I.LINES)):At.setMode(I.TRIANGLES);else if($.isLine){let _t=it.linewidth;_t===void 0&&(_t=1),pt.setLineWidth(_t*Q()),$.isLineSegments?At.setMode(I.LINES):$.isLineLoop?At.setMode(I.LINE_LOOP):At.setMode(I.LINE_STRIP)}else $.isPoints?At.setMode(I.POINTS):$.isSprite&&At.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Hs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))At.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let _t=$._multiDrawStarts,Jt=$._multiDrawCounts,Kt=$._multiDrawCount,ue=kt?O.get(kt).bytesPerElement:1,rn=Tt.get(it).currentProgram.getUniforms();for(let sn=0;sn<Kt;sn++)rn.setValue(I,"_gl_DrawID",sn),At.render(_t[sn]/ue,Jt[sn])}else if($.isInstancedMesh)At.renderInstances(ce,Z,$.count);else if(nt.isInstancedBufferGeometry){let _t=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Jt=Math.min(nt.instanceCount,_t);At.renderInstances(ce,Z,Jt)}else At.render(ce,Z)};function _n(C,G,nt){C.transparent===!0&&C.side===Me&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,fn(C,G,nt),C.side=Wn,C.needsUpdate=!0,fn(C,G,nt),C.side=Me):fn(C,G,nt)}this.compile=function(C,G,nt=null){nt===null&&(nt=C),S=St.get(nt),S.init(G),P.push(S),nt.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),C!==nt&&C.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights();let it=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Lt=$.material;if(Lt)if(Array.isArray(Lt))for(let Nt=0;Nt<Lt.length;Nt++){let Gt=Lt[Nt];_n(Gt,nt,$),it.add(Gt)}else _n(Lt,nt,$),it.add(Lt)}),S=P.pop(),it},this.compileAsync=function(C,G,nt=null){let it=this.compile(C,G,nt);return new Promise($=>{function Lt(){if(it.forEach(function(Nt){Tt.get(Nt).currentProgram.isReady()&&it.delete(Nt)}),it.size===0){$(C);return}setTimeout(Lt,10)}rt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ce=null;function ur(C){Ce&&Ce(C)}function pe(){Be.stop()}function ie(){Be.start()}let Be=new j0;Be.setAnimationLoop(ur),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(C){Ce=C,Et.setAnimationLoop(C),C===null?Be.stop():Be.start()},Et.addEventListener("sessionstart",pe),Et.addEventListener("sessionend",ie),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(G),G=Et.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,G,y),S=St.get(C,P.length),S.init(G),P.push(S),ct.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z.setFromProjectionMatrix(ct,hi,G.reversedDepth),tt=this.localClippingEnabled,U=Mt.init(this.clippingPlanes,tt),b=ut.get(C,w.length),b.init(),w.push(b),Et.enabled===!0&&Et.isPresenting===!0){let Lt=E.xr.getDepthSensingMesh();Lt!==null&&en(Lt,G,-1/0,E.sortObjects)}en(C,G,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(wt,qt),yt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,yt&&ft.addToRenderList(b,C),this.info.render.frame++,U===!0&&Mt.beginShadows();let nt=S.state.shadowsArray;ot.render(nt,C,G),U===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=b.opaque,$=b.transmissive;if(S.setupLights(),G.isArrayCamera){let Lt=G.cameras;if($.length>0)for(let Nt=0,Gt=Lt.length;Nt<Gt;Nt++){let kt=Lt[Nt];vs(it,$,C,kt)}yt&&ft.render(C);for(let Nt=0,Gt=Lt.length;Nt<Gt;Nt++){let kt=Lt[Nt];un(b,C,kt,kt.viewport)}}else $.length>0&&vs(it,$,C,G),yt&&ft.render(C),un(b,C,G);y!==null&&x===0&&(Y.updateMultisampleRenderTarget(y),Y.updateRenderTargetMipmap(y)),C.isScene===!0&&C.onAfterRender(E,C,G),F.resetDefaultState(),T=-1,L=null,P.pop(),P.length>0?(S=P[P.length-1],U===!0&&Mt.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,w.pop(),w.length>0?b=w[w.length-1]:b=null};function en(C,G,nt,it){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||z.intersectsSprite(C)){it&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);let Nt=et.update(C),Gt=C.material;Gt.visible&&b.push(C,Nt,Gt,nt,vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||z.intersectsObject(C))){let Nt=et.update(C),Gt=C.material;if(it&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),vt.copy(Nt.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Gt)){let kt=Nt.groups;for(let jt=0,te=kt.length;jt<te;jt++){let Zt=kt[jt],ce=Gt[Zt.materialIndex];ce&&ce.visible&&b.push(C,Nt,ce,nt,vt.z,Zt)}}else Gt.visible&&b.push(C,Nt,Gt,nt,vt.z,null)}}let Lt=C.children;for(let Nt=0,Gt=Lt.length;Nt<Gt;Nt++)en(Lt[Nt],G,nt,it)}function un(C,G,nt,it){let{opaque:$,transmissive:Lt,transparent:Nt}=C;S.setupLightsView(nt),U===!0&&Mt.setGlobalState(E.clippingPlanes,nt),it&&pt.viewport(D.copy(it)),$.length>0&&In($,G,nt),Lt.length>0&&In(Lt,G,nt),Nt.length>0&&In(Nt,G,nt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function vs(C,G,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[it.id]===void 0&&(S.state.transmissionRenderTarget[it.id]=new jn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?er:ui,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Lt=S.state.transmissionRenderTarget[it.id],Nt=it.viewport||D;Lt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let Gt=E.getRenderTarget(),kt=E.getActiveCubeFace(),jt=E.getActiveMipmapLevel();E.setRenderTarget(Lt),E.getClearColor(W),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),yt&&ft.render(nt);let te=E.toneMapping;E.toneMapping=tr;let Zt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),S.setupLightsView(it),U===!0&&Mt.setGlobalState(E.clippingPlanes,it),In(C,nt,it),Y.updateMultisampleRenderTarget(Lt),Y.updateRenderTargetMipmap(Lt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,Z=G.length;ge<Z;ge++){let at=G[ge],{object:At,geometry:_t,material:Jt,group:Kt}=at;if(Jt.side===Me&&At.layers.test(it.layers)){let ue=Jt.side;Jt.side=$e,Jt.needsUpdate=!0,Ln(At,nt,it,_t,Jt,Kt),Jt.side=ue,Jt.needsUpdate=!0,ce=!0}}ce===!0&&(Y.updateMultisampleRenderTarget(Lt),Y.updateRenderTargetMipmap(Lt))}E.setRenderTarget(Gt,kt,jt),E.setClearColor(W,H),Zt!==void 0&&(it.viewport=Zt),E.toneMapping=te}function In(C,G,nt){let it=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Lt=C.length;$<Lt;$++){let Nt=C[$],{object:Gt,geometry:kt,group:jt}=Nt,te=Nt.material;te.allowOverride===!0&&it!==null&&(te=it),Gt.layers.test(nt.layers)&&Ln(Gt,G,nt,kt,te,jt)}}function Ln(C,G,nt,it,$,Lt){C.onBeforeRender(E,G,nt,it,$,Lt),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(E,G,nt,it,C,Lt),$.transparent===!0&&$.side===Me&&$.forceSinglePass===!1?($.side=$e,$.needsUpdate=!0,E.renderBufferDirect(nt,G,it,$,C,Lt),$.side=Wn,$.needsUpdate=!0,E.renderBufferDirect(nt,G,it,$,C,Lt),$.side=Me):E.renderBufferDirect(nt,G,it,$,C,Lt),C.onAfterRender(E,G,nt,it,$,Lt)}function fn(C,G,nt){G.isScene!==!0&&(G=Ut);let it=Tt.get(C),$=S.state.lights,Lt=S.state.shadowsArray,Nt=$.state.version,Gt=X.getParameters(C,$.state,Lt,G,nt),kt=X.getProgramCacheKey(Gt),jt=it.programs;it.environment=C.isMeshStandardMaterial?G.environment:null,it.fog=G.fog,it.envMap=(C.isMeshStandardMaterial?_:R).get(C.envMap||it.environment),it.envMapRotation=it.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,jt===void 0&&(C.addEventListener("dispose",Qt),jt=new Map,it.programs=jt);let te=jt.get(kt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===Nt)return bn(C,Gt),te}else Gt.uniforms=X.getUniforms(C),C.onBeforeCompile(Gt,E),te=X.acquireProgram(Gt,kt),jt.set(kt,te),it.uniforms=Gt.uniforms;let Zt=it.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=Mt.uniform),bn(C,Gt),it.needsLights=ri(C),it.lightsStateVersion=Nt,it.needsLights&&(Zt.ambientLightColor.value=$.state.ambient,Zt.lightProbe.value=$.state.probe,Zt.directionalLights.value=$.state.directional,Zt.directionalLightShadows.value=$.state.directionalShadow,Zt.spotLights.value=$.state.spot,Zt.spotLightShadows.value=$.state.spotShadow,Zt.rectAreaLights.value=$.state.rectArea,Zt.ltc_1.value=$.state.rectAreaLTC1,Zt.ltc_2.value=$.state.rectAreaLTC2,Zt.pointLights.value=$.state.point,Zt.pointLightShadows.value=$.state.pointShadow,Zt.hemisphereLights.value=$.state.hemi,Zt.directionalShadowMap.value=$.state.directionalShadowMap,Zt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Zt.spotShadowMap.value=$.state.spotShadowMap,Zt.spotLightMatrix.value=$.state.spotLightMatrix,Zt.spotLightMap.value=$.state.spotLightMap,Zt.pointShadowMap.value=$.state.pointShadowMap,Zt.pointShadowMatrix.value=$.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function ii(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=oo.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function bn(C,G){let nt=Tt.get(C);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function vi(C,G,nt,it,$){G.isScene!==!0&&(G=Ut),Y.resetTextureUnits();let Lt=G.fog,Nt=it.isMeshStandardMaterial?G.environment:null,Gt=y===null?E.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Jr,kt=(it.isMeshStandardMaterial?_:R).get(it.envMap||Nt),jt=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Zt=!!nt.morphAttributes.position,ce=!!nt.morphAttributes.normal,ge=!!nt.morphAttributes.color,Z=tr;it.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Z=E.toneMapping);let at=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,At=at!==void 0?at.length:0,_t=Tt.get(it),Jt=S.state.lights;if(U===!0&&(tt===!0||C!==L)){let Mn=C===L&&it.id===T;Mt.setState(it,C,Mn)}let Kt=!1;it.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Jt.state.version||_t.outputColorSpace!==Gt||$.isBatchedMesh&&_t.batching===!1||!$.isBatchedMesh&&_t.batching===!0||$.isBatchedMesh&&_t.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&_t.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&_t.instancing===!1||!$.isInstancedMesh&&_t.instancing===!0||$.isSkinnedMesh&&_t.skinning===!1||!$.isSkinnedMesh&&_t.skinning===!0||$.isInstancedMesh&&_t.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&_t.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&_t.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&_t.instancingMorph===!1&&$.morphTexture!==null||_t.envMap!==kt||it.fog===!0&&_t.fog!==Lt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Mt.numPlanes||_t.numIntersection!==Mt.numIntersection)||_t.vertexAlphas!==jt||_t.vertexTangents!==te||_t.morphTargets!==Zt||_t.morphNormals!==ce||_t.morphColors!==ge||_t.toneMapping!==Z||_t.morphTargetsCount!==At)&&(Kt=!0):(Kt=!0,_t.__version=it.version);let ue=_t.currentProgram;Kt===!0&&(ue=fn(it,G,$));let rn=!1,sn=!1,zn=!1,ye=ue.getUniforms(),on=_t.uniforms;if(pt.useProgram(ue.program)&&(rn=!0,sn=!0,zn=!0),it.id!==T&&(T=it.id,sn=!0),rn||L!==C){pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",C.projectionMatrix),ye.setValue(I,"viewMatrix",C.matrixWorldInverse);let Un=ye.map.cameraPosition;Un!==void 0&&Un.setValue(I,ht.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&ye.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),L!==C&&(L=C,sn=!0,zn=!0)}if($.isSkinnedMesh){ye.setOptional(I,$,"bindMatrix"),ye.setOptional(I,$,"bindMatrixInverse");let Mn=$.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ye.setValue(I,"boneTexture",Mn.boneTexture,Y))}$.isBatchedMesh&&(ye.setOptional(I,$,"batchingTexture"),ye.setValue(I,"batchingTexture",$._matricesTexture,Y),ye.setOptional(I,$,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",$._indirectTexture,Y),ye.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",$._colorsTexture,Y));let Dn=nt.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Dt.update($,nt,ue),(sn||_t.receiveShadow!==$.receiveShadow)&&(_t.receiveShadow=$.receiveShadow,ye.setValue(I,"receiveShadow",$.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(on.envMap.value=kt,on.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&G.environment!==null&&(on.envMapIntensity.value=G.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=w2()),sn&&(ye.setValue(I,"toneMappingExposure",E.toneMappingExposure),_t.needsLights&&Or(on,zn),Lt&&it.fog===!0&&st.refreshFogUniforms(on,Lt),st.refreshMaterialUniforms(on,it,mt,lt,S.state.transmissionRenderTarget[C.id]),oo.upload(I,ii(_t),on,Y)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(oo.upload(I,ii(_t),on,Y),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&ye.setValue(I,"center",$.center),ye.setValue(I,"modelViewMatrix",$.modelViewMatrix),ye.setValue(I,"normalMatrix",$.normalMatrix),ye.setValue(I,"modelMatrix",$.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let Mn=it.uniformsGroups;for(let Un=0,Hh=Mn.length;Un<Hh;Un++){let Br=Mn[Un];It.update(Br,ue),It.bind(Br,ue)}}return ue}function Or(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function ri(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(C,G,nt){let it=Tt.get(C);it.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=G,Tt.get(C.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:nt,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let nt=Tt.get(C);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0};let nn=I.createFramebuffer();this.setRenderTarget=function(C,G=0,nt=0){y=C,A=G,x=nt;let it=!0,$=null,Lt=!1,Nt=!1;if(C){let kt=Tt.get(C);if(kt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(I.FRAMEBUFFER,null),it=!1;else if(kt.__webglFramebuffer===void 0)Y.setupRenderTarget(C);else if(kt.__hasExternalTextures)Y.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Zt=C.depthTexture;if(kt.__boundDepthTexture!==Zt){if(Zt!==null&&Tt.has(Zt)&&(C.width!==Zt.image.width||C.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(C)}}let jt=C.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Nt=!0);let te=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[G])?$=te[G][nt]:$=te[G],Lt=!0):C.samples>0&&Y.useMultisampledRTT(C)===!1?$=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?$=te[nt]:$=te,D.copy(C.viewport),B.copy(C.scissor),V=C.scissorTest}else D.copy(zt).multiplyScalar(mt).floor(),B.copy(Yt).multiplyScalar(mt).floor(),V=j;if(nt!==0&&($=nn),pt.bindFramebuffer(I.FRAMEBUFFER,$)&&it&&pt.drawBuffers(C,$),pt.viewport(D),pt.scissor(B),pt.setScissorTest(V),Lt){let kt=Tt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,kt.__webglTexture,nt)}else if(Nt){let kt=G;for(let jt=0;jt<C.textures.length;jt++){let te=Tt.get(C.textures[jt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+jt,te.__webglTexture,nt,kt)}}else if(C!==null&&nt!==0){let kt=Tt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kt.__webglTexture,nt)}T=-1},this.readRenderTargetPixels=function(C,G,nt,it,$,Lt,Nt,Gt=0){if(!(C&&C.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt){pt.bindFramebuffer(I.FRAMEBUFFER,kt);try{let jt=C.textures[Gt],te=jt.format,Zt=jt.type;if(!xt.textureFormatReadable(te)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Zt)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-it&&nt>=0&&nt<=C.height-$&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Gt),I.readPixels(G,nt,it,$,Vt.convert(te),Vt.convert(Zt),Lt))}finally{let jt=y!==null?Tt.get(y).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,G,nt,it,$,Lt,Nt,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(kt=kt[Nt]),kt)if(G>=0&&G<=C.width-it&&nt>=0&&nt<=C.height-$){pt.bindFramebuffer(I.FRAMEBUFFER,kt);let jt=C.textures[Gt],te=jt.format,Zt=jt.type;if(!xt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.bufferData(I.PIXEL_PACK_BUFFER,Lt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Gt),I.readPixels(G,nt,it,$,Vt.convert(te),Vt.convert(Zt),0);let ge=y!==null?Tt.get(y).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,ge);let Z=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await b0(I,Z,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ce),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Lt),I.deleteBuffer(ce),I.deleteSync(Z),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,nt=0){let it=Math.pow(2,-nt),$=Math.floor(C.image.width*it),Lt=Math.floor(C.image.height*it),Nt=G!==null?G.x:0,Gt=G!==null?G.y:0;Y.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,nt,0,0,Nt,Gt,$,Lt),pt.unbindTexture()};let si=I.createFramebuffer(),$a=I.createFramebuffer();this.copyTextureToTexture=function(C,G,nt=null,it=null,$=0,Lt=null){Lt===null&&($!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=$,$=0):Lt=0);let Nt,Gt,kt,jt,te,Zt,ce,ge,Z,at=C.isCompressedTexture?C.mipmaps[Lt]:C.image;if(nt!==null)Nt=nt.max.x-nt.min.x,Gt=nt.max.y-nt.min.y,kt=nt.isBox3?nt.max.z-nt.min.z:1,jt=nt.min.x,te=nt.min.y,Zt=nt.isBox3?nt.min.z:0;else{let Dn=Math.pow(2,-$);Nt=Math.floor(at.width*Dn),Gt=Math.floor(at.height*Dn),C.isDataArrayTexture?kt=at.depth:C.isData3DTexture?kt=Math.floor(at.depth*Dn):kt=1,jt=0,te=0,Zt=0}it!==null?(ce=it.x,ge=it.y,Z=it.z):(ce=0,ge=0,Z=0);let At=Vt.convert(G.format),_t=Vt.convert(G.type),Jt;G.isData3DTexture?(Y.setTexture3D(G,0),Jt=I.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Y.setTexture2DArray(G,0),Jt=I.TEXTURE_2D_ARRAY):(Y.setTexture2D(G,0),Jt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Kt=I.getParameter(I.UNPACK_ROW_LENGTH),ue=I.getParameter(I.UNPACK_IMAGE_HEIGHT),rn=I.getParameter(I.UNPACK_SKIP_PIXELS),sn=I.getParameter(I.UNPACK_SKIP_ROWS),zn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,at.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,at.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,jt),I.pixelStorei(I.UNPACK_SKIP_ROWS,te),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);let ye=C.isDataArrayTexture||C.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Dn=Tt.get(C),Mn=Tt.get(G),Un=Tt.get(Dn.__renderTarget),Hh=Tt.get(Mn.__renderTarget);pt.bindFramebuffer(I.READ_FRAMEBUFFER,Un.__webglFramebuffer),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hh.__webglFramebuffer);for(let Br=0;Br<kt;Br++)ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,$,Zt+Br),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(G).__webglTexture,Lt,Z+Br)),I.blitFramebuffer(jt,te,Nt,Gt,ce,ge,Nt,Gt,I.DEPTH_BUFFER_BIT,I.NEAREST);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Tt.has(C)){let Dn=Tt.get(C),Mn=Tt.get(G);pt.bindFramebuffer(I.READ_FRAMEBUFFER,si),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,$a);for(let Un=0;Un<kt;Un++)ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dn.__webglTexture,$,Zt+Un):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dn.__webglTexture,$),on?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mn.__webglTexture,Lt,Z+Un):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mn.__webglTexture,Lt),$!==0?I.blitFramebuffer(jt,te,Nt,Gt,ce,ge,Nt,Gt,I.COLOR_BUFFER_BIT,I.NEAREST):on?I.copyTexSubImage3D(Jt,Lt,ce,ge,Z+Un,jt,te,Nt,Gt):I.copyTexSubImage2D(Jt,Lt,ce,ge,jt,te,Nt,Gt);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Jt,Lt,ce,ge,Z,Nt,Gt,kt,At,_t,at.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Jt,Lt,ce,ge,Z,Nt,Gt,kt,At,at.data):I.texSubImage3D(Jt,Lt,ce,ge,Z,Nt,Gt,kt,At,_t,at):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Lt,ce,ge,Nt,Gt,At,_t,at.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Lt,ce,ge,at.width,at.height,At,at.data):I.texSubImage2D(I.TEXTURE_2D,Lt,ce,ge,Nt,Gt,At,_t,at);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue),I.pixelStorei(I.UNPACK_SKIP_PIXELS,rn),I.pixelStorei(I.UNPACK_SKIP_ROWS,sn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,zn),Lt===0&&G.generateMipmaps&&I.generateMipmap(Jt),pt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&Y.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Y.setTextureCube(C,0):C.isData3DTexture?Y.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Y.setTexture2DArray(C,0):Y.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){A=0,x=0,y=null,pt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ln=Uint8Array,Yn=Uint16Array,xf=Int32Array,vf=new ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yf=new ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ip=new ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cp=function(i,t){for(var e=new Yn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var r=new xf(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)r[s]=s-e[n]<<5|n;return{b:e,r}},hp=cp(vf,2),E2=hp.b,df=hp.r;E2[28]=258,df[258]=28;var up=cp(yf,0),XS=up.b,rp=up.r,pf=new Yn(32768);for(Se=0;Se<32768;++Se)rr=(Se&43690)>>1|(Se&21845)<<1,rr=(rr&52428)>>2|(rr&13107)<<2,rr=(rr&61680)>>4|(rr&3855)<<4,pf[Se]=((rr&65280)>>8|(rr&255)<<8)>>1;var rr,Se,Ra=(function(i,t,e){for(var n=i.length,r=0,s=new Yn(t);r<n;++r)i[r]&&++s[i[r]-1];var o=new Yn(t);for(r=1;r<t;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(e){a=new Yn(1<<t);var l=15-t;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=t-i[r],u=o[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[pf[u]>>l]=c}else for(a=new Yn(n),r=0;r<n;++r)i[r]&&(a[r]=pf[o[i[r]-1]++]>>15-i[r]);return a}),cs=new ln(288);for(Se=0;Se<144;++Se)cs[Se]=8;var Se;for(Se=144;Se<256;++Se)cs[Se]=9;var Se;for(Se=256;Se<280;++Se)cs[Se]=7;var Se;for(Se=280;Se<288;++Se)cs[Se]=8;var Se,ch=new ln(32);for(Se=0;Se<32;++Se)ch[Se]=5;var Se,T2=Ra(cs,9,0);var A2=Ra(ch,5,0);var fp=function(i){return(i+7)/8|0},dp=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new ln(i.subarray(t,e))};var R2=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],hh=function(i,t,e){var n=new Error(t||R2[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,hh),!e)throw n;return n};var sr=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Ta=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},ff=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var r=e.length,s=e.slice();if(!r)return{t:mp,l:0};if(r==1){var o=new ln(e[0].s+1);return o[e[0].s]=1,{t:o,l:1}}e.sort(function(P,E){return P.f-E.f}),e.push({s:-1,f:25001});var a=e[0],l=e[1],c=0,h=1,u=2;for(e[0]={s:-1,f:a.f+l.f,l:a,r:l};h!=r-1;)a=e[e[c].f<e[u].f?c++:u++],l=e[c!=h&&e[c].f<e[u].f?c++:u++],e[h++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=s[0].s,n=1;n<r;++n)s[n].s>f&&(f=s[n].s);var d=new Yn(f+1),g=mf(e[h-1],d,0);if(g>t){var n=0,v=0,m=g-t,p=1<<m;for(s.sort(function(E,M){return d[M.s]-d[E.s]||E.f-M.f});n<r;++n){var b=s[n].s;if(d[b]>t)v+=p-(1<<g-d[b]),d[b]=t;else break}for(v>>=m;v>0;){var S=s[n].s;d[S]<t?v-=1<<t-d[S]++-1:++n}for(;n>=0&&v;--n){var w=s[n].s;d[w]==t&&(--d[w],++v)}g=t}return{t:new ln(d),l:g}},mf=function(i,t,e){return i.s==-1?Math.max(mf(i.l,t,e+1),mf(i.r,t,e+1)):t[i.s]=e},sp=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Yn(++t),n=0,r=i[0],s=1,o=function(l){e[n++]=l},a=1;a<=t;++a)if(i[a]==r&&a!=t)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=i[a]}return{c:e.subarray(0,n),n:t}},Aa=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},pp=function(i,t,e){var n=e.length,r=fp(t+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=e[s];return(r+4+n)*8},op=function(i,t,e,n,r,s,o,a,l,c,h){sr(t,h++,e),++r[256];for(var u=ff(r,15),f=u.t,d=u.l,g=ff(s,15),v=g.t,m=g.l,p=sp(f),b=p.c,S=p.n,w=sp(v),P=w.c,E=w.n,M=new Yn(19),A=0;A<b.length;++A)++M[b[A]&31];for(var A=0;A<P.length;++A)++M[P[A]&31];for(var x=ff(M,7),y=x.t,T=x.l,L=19;L>4&&!y[ip[L-1]];--L);var D=c+5<<3,B=Aa(r,cs)+Aa(s,ch)+o,V=Aa(r,f)+Aa(s,v)+o+14+3*L+Aa(M,y)+2*M[16]+3*M[17]+7*M[18];if(l>=0&&D<=B&&D<=V)return pp(t,h,i.subarray(l,l+c));var W,H,k,lt;if(sr(t,h,1+(V<B)),h+=2,V<B){W=Ra(f,d,0),H=f,k=Ra(v,m,0),lt=v;var mt=Ra(y,T,0);sr(t,h,S-257),sr(t,h+5,E-1),sr(t,h+10,L-4),h+=14;for(var A=0;A<L;++A)sr(t,h+3*A,y[ip[A]]);h+=3*L;for(var wt=[b,P],qt=0;qt<2;++qt)for(var zt=wt[qt],A=0;A<zt.length;++A){var Yt=zt[A]&31;sr(t,h,mt[Yt]),h+=y[Yt],Yt>15&&(sr(t,h,zt[A]>>5&127),h+=zt[A]>>12)}}else W=T2,H=cs,k=A2,lt=ch;for(var A=0;A<a;++A){var j=n[A];if(j>255){var Yt=j>>18&31;Ta(t,h,W[Yt+257]),h+=H[Yt+257],Yt>7&&(sr(t,h,j>>23&31),h+=vf[Yt]);var z=j&31;Ta(t,h,k[z]),h+=lt[z],z>3&&(Ta(t,h,j>>5&8191),h+=yf[z])}else Ta(t,h,W[j]),h+=H[j]}return Ta(t,h,W[256]),h+H[256]},C2=new xf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),mp=new ln(0),P2=function(i,t,e,n,r,s){var o=s.z||i.length,a=new ln(n+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(n,a.length-r),c=s.l,h=(s.r||0)&7;if(t){h&&(l[0]=s.r>>3);for(var u=C2[t-1],f=u>>13,d=u&8191,g=(1<<e)-1,v=s.p||new Yn(32768),m=s.h||new Yn(g+1),p=Math.ceil(e/3),b=2*p,S=function(Q){return(i[Q]^i[Q+1]<<p^i[Q+2]<<b)&g},w=new xf(25e3),P=new Yn(288),E=new Yn(32),M=0,A=0,x=s.i||0,y=0,T=s.w||0,L=0;x+2<o;++x){var D=S(x),B=x&32767,V=m[D];if(v[B]=V,m[D]=B,T<=x){var W=o-x;if((M>7e3||y>24576)&&(W>423||!c)){h=op(i,l,0,w,P,E,A,y,L,x-L,h),y=M=A=0,L=x;for(var H=0;H<286;++H)P[H]=0;for(var H=0;H<30;++H)E[H]=0}var k=2,lt=0,mt=d,wt=B-V&32767;if(W>2&&D==S(x-wt))for(var qt=Math.min(f,W)-1,zt=Math.min(32767,x),Yt=Math.min(258,W);wt<=zt&&--mt&&B!=V;){if(i[x+k]==i[x+k-wt]){for(var j=0;j<Yt&&i[x+j]==i[x+j-wt];++j);if(j>k){if(k=j,lt=wt,j>qt)break;for(var z=Math.min(wt,j-2),U=0,H=0;H<z;++H){var tt=x-wt+H&32767,ct=v[tt],ht=tt-ct&32767;ht>U&&(U=ht,V=tt)}}}B=V,V=v[B],wt+=B-V&32767}if(lt){w[y++]=268435456|df[k]<<18|rp[lt];var vt=df[k]&31,Ut=rp[lt]&31;A+=vf[vt]+yf[Ut],++P[257+vt],++E[Ut],T=x+k,++M}else w[y++]=i[x],++P[i[x]]}}for(x=Math.max(x,T);x<o;++x)w[y++]=i[x],++P[i[x]];h=op(i,l,c,w,P,E,A,y,L,x-L,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=m,s.p=v,s.i=x,s.w=T)}else{for(var x=s.w||0;x<o+c;x+=65535){var yt=x+65535;yt>=o&&(l[h/8|0]=c,yt=o),h=pp(l,h+1,i.subarray(x,yt))}s.i=o}return dp(a,0,n+fp(h)+r)},I2=(function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i})(),L2=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=I2[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}};var D2=function(i,t,e,n,r){if(!r&&(r={l:1},t.dictionary)){var s=t.dictionary.subarray(-32768),o=new ln(s.length+i.length);o.set(s),o.set(i,s.length),i=o,r.w=s.length}return P2(i,t.level==null?6:t.level,t.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,r)},gp=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e};var an=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8};function U2(i,t){return D2(i,t||{},0,0)}var xp=function(i,t,e,n){for(var r in i){var s=i[r],o=t+r,a=n;Array.isArray(s)&&(a=gp(n,s[1]),s=s[0]),s instanceof ln?e[o]=[s,a]:(e[o+="/"]=[new ln(0),a],xp(s,o,e,n))}},ap=typeof TextEncoder<"u"&&new TextEncoder,N2=typeof TextDecoder<"u"&&new TextDecoder,F2=0;try{N2.decode(mp,{stream:!0}),F2=1}catch{}function Ca(i,t){if(t){for(var e=new ln(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(ap)return ap.encode(i);for(var r=i.length,s=new ln(i.length+(i.length>>1)),o=0,a=function(h){s[o++]=h},n=0;n<r;++n){if(o+5>s.length){var l=new ln(o+8+(r-n<<1));l.set(s),s=l}var c=i.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|i.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return dp(s,0,o)}var gf=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;n>65535&&hh(9),t+=n+4}return t},lp=function(i,t,e,n,r,s,o,a){var l=n.length,c=e.extra,h=a&&a.length,u=gf(c);an(i,t,o!=null?33639248:67324752),t+=4,o!=null&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(s<0&&8),i[t++]=r&&8,i[t++]=e.compression&255,i[t++]=e.compression>>8;var f=new Date(e.mtime==null?Date.now():e.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&hh(10),an(i,t,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,s!=-1&&(an(i,t,e.crc),an(i,t+4,s<0?-s-2:s),an(i,t+8,e.size)),an(i,t+12,l),an(i,t+14,u),t+=16,o!=null&&(an(i,t,h),an(i,t+6,e.attrs),an(i,t+10,o),t+=14),i.set(n,t),t+=l,u)for(var g in c){var v=c[g],m=v.length;an(i,t,+g),an(i,t+2,m),i.set(v,t+4),t+=4+m}return h&&(i.set(a,t),t+=h),t},O2=function(i,t,e,n,r){an(i,t,101010256),an(i,t+8,e),an(i,t+10,e),an(i,t+12,n),an(i,t+16,r)};function vp(i,t){t||(t={});var e={},n=[];xp(i,"",e,t);var r=0,s=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,u=Ca(o),f=u.length,d=c.comment,g=d&&Ca(d),v=g&&g.length,m=gf(c.extra);f>65535&&hh(11);var p=h?U2(l,c):l,b=p.length,S=L2();S.p(l),n.push(gp(c,{size:l.length,crc:S.d(),c:p,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h})),r+=30+f+m+b,s+=76+2*(f+m)+(v||0)+b}for(var w=new ln(s+22),P=r,E=s-r,M=0;M<n.length;++M){var u=n[M];lp(w,u.o,u,u.f,u.u,u.c.length);var A=30+u.f.length+gf(u.extra);w.set(u.c,u.o+A),lp(w,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+A+(u.m?u.m.length:0)}return O2(w,r,n.length,E,P),w}var Rn=class{constructor(t,e="",n=[],r=[]){this.name=t,this.type=e,this.metadata=n,this.properties=r,this.children=[]}addMetadata(t,e){this.metadata.push({key:t,value:e})}addProperty(t,e=[]){this.properties.push({property:t,metadata:e})}addChild(t){this.children.push(t)}toString(t=0){let e="	".repeat(t),n=this.metadata.map(h=>{let u=h.key,f=h.value;if(Array.isArray(f)){let d=[];return d.push(`${u} = {`),f.forEach(g=>{d.push(`${e}		${g}`)}),d.push(`${e}	}`),d.join(`
`)}else return`${u} = ${f}`}),r=n.length?` (
${n.map(h=>`${e}	${h}`).join(`
`)}
${e})`:"",s=this.properties.map(h=>{let u=h.property,f=h.metadata.length?` (
${h.metadata.map(d=>`${e}		${d}`).join(`
`)}
${e}	)`:"";return`${e}	${u}${f}`}),o=this.children.map(h=>h.toString(t+1)),a=[];if(s.length>0&&a.push(...s),o.length>0){s.length>0&&a.push("");for(let h=0;h<o.length;h++)a.push(o[h]),h<o.length-1&&a.push("")}let l=a.join(`
`),c=this.type?this.type+" ":"";return`${e}def ${c}"${this.name}"${r}
${e}{
${l}
${e}}`}},fh=class{constructor(){this.textureUtils=null}setTextureUtils(t){this.textureUtils=t}parse(t,e,n,r){this.parseAsync(t,r).then(e).catch(n)}async parseAsync(t,e={}){e=Object.assign({ar:{anchoring:{type:"plane"},planeAnchoring:{alignment:"horizontal"}},includeAnchoringProperties:!0,onlyVisible:!0,quickLookCompatible:!1,maxTextureSize:1024},e);let n=new Set,r={},s="model.usda";r[s]=null;let o=new Rn("Root","Xform"),a=new Rn("Scenes","Scope");a.addMetadata("kind",'"sceneLibrary"'),o.addChild(a);let l="Scene",c=new Rn(l,"Xform");c.addMetadata("customData",["bool preliminary_collidesWithEnvironment = 0",`string sceneName = "${l}"`]),c.addMetadata("sceneName",`"${l}"`),e.includeAnchoringProperties&&(c.addProperty(`token preliminary:anchoring:type = "${e.ar.anchoring.type}"`),c.addProperty(`token preliminary:planeAnchoring:alignment = "${e.ar.planeAnchoring.alignment}"`)),a.addChild(c);let h,u={},f={};Sp(t,c,u,n,r,e);let d=X2(u,f,e.quickLookCompatible);h=Mp()+`
`+o.toString()+`

`+d.toString(),r[s]=Ca(h),h=null;for(let v in f){let m=f[v];if(m.isCompressedTexture===!0){if(this.textureUtils===null)throw new Error("THREE.USDZExporter: setTextureUtils() must be called to process compressed textures.");m=await this.textureUtils.decompress(m)}let p=B2(m.image,m.flipY,e.maxTextureSize),b=await new Promise(S=>p.toBlob(S,"image/png",1));r[`textures/Texture_${v}.png`]=new Uint8Array(await b.arrayBuffer())}let g=0;for(let v in r){let m=r[v],p=34+v.length;g+=p;let b=g&63;if(b!==4){let S=64-b,w=new Uint8Array(S);r[v]=[m,{extra:{12345:w}}]}g=m.length}return vp(r,{level:0})}};function bp(i,t){let e=i.name;return e=e.replace(/[^A-Za-z0-9_]/g,""),/^[0-9]/.test(e)&&(e="_"+e),e===""&&(i.isCamera?e="Camera":e="Object"),t.has(e)&&(e=e+"_"+i.id),t.add(e),e}function B2(i,t,e){if(typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&i instanceof ImageBitmap){let n=e/Math.max(i.width,i.height),r=document.createElement("canvas");r.width=i.width*Math.min(1,n),r.height=i.height*Math.min(1,n);let s=r.getContext("2d");return t===!0&&(s.translate(0,r.height),s.scale(1,-1)),s.drawImage(i,0,0,r.width,r.height),r}else throw new Error("THREE.USDZExporter: No valid image data found. Unable to process texture.")}var pi=7;function Mp(){return`#usda 1.0
(
	customLayerData = {
		string creator = "Three.js USDZExporter"
	}
	defaultPrim = "Root"
	metersPerUnit = 1
	upAxis = "Y"
)
`}function Sp(i,t,e,n,r,s){for(let o=0,a=i.children.length;o<a;o++){let l=i.children[o];if(l.visible===!1&&s.onlyVisible===!0)continue;let c;if(l.isMesh){let h=l.geometry,u=l.material;if(u.isMeshStandardMaterial){let f="geometries/Geometry_"+h.id+".usda";if(!(f in r)){let d=z2(h);r[f]=Ca(Mp()+`
`+d.toString())}u.uuid in e||(e[u.uuid]=u),c=k2(l,h,e[u.uuid],n)}else console.warn("THREE.USDZExporter: Unsupported material type (USDZ only supports MeshStandardMaterial)",l)}else l.isCamera?c=Y2(l,n):c=wp(l,n);c&&(t.addChild(c),Sp(l,c,e,n,r,s))}}function wp(i,t){let e=bp(i,t),n=Ep(i.matrix);i.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",i);let r=new Rn(e,"Xform");return r.addProperty(`matrix4d xformOp:transform = ${n}`),r.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]'),r}function k2(i,t,e,n){let r=wp(i,n);return r.addMetadata("prepend references",`@./geometries/Geometry_${t.id}.usda@</Geometry>`),r.addMetadata("prepend apiSchemas",'["MaterialBindingAPI"]'),r.addProperty(`rel material:binding = </Materials/Material_${e.id}>`),r}function Ep(i){let t=i.elements;return`( ${uh(t,0)}, ${uh(t,4)}, ${uh(t,8)}, ${uh(t,12)} )`}function uh(i,t){return`(${i[t+0]}, ${i[t+1]}, ${i[t+2]}, ${i[t+3]})`}function z2(i){let t=new Rn("Geometry"),e=H2(i);return t.addChild(e),t}function H2(i){let t="Geometry",e=i.attributes,n=e.position.count,r=new Rn(t,"Mesh");r.addProperty(`int[] faceVertexCounts = [${V2(i)}]`),r.addProperty(`int[] faceVertexIndices = [${G2(i)}]`),r.addProperty(`normal3f[] normals = [${_f(e.normal,n)}]`,['interpolation = "vertex"']),r.addProperty(`point3f[] points = [${_f(e.position,n)}]`);for(let o=0;o<4;o++){let a=o>0?o:"",l=e["uv"+a];l!==void 0&&r.addProperty(`texCoord2f[] primvars:st${a} = [${W2(l)}]`,['interpolation = "vertex"'])}let s=e.color;return s!==void 0&&r.addProperty(`color3f[] primvars:displayColor = [${_f(s,n)}]`,['interpolation = "vertex"']),r.addProperty('uniform token subdivisionScheme = "none"'),r}function V2(i){let t=i.index!==null?i.index.count:i.attributes.position.count;return Array(t/3).fill(3).join(", ")}function G2(i){let t=i.index,e=[];if(t!==null)for(let n=0;n<t.count;n++)e.push(t.getX(n));else{let n=i.attributes.position.count;for(let r=0;r<n;r++)e.push(r)}return e.join(", ")}function _f(i,t){if(i===void 0)return console.warn("USDZExporter: Normals missing."),Array(t).fill("(0, 0, 0)").join(", ");let e=[];for(let n=0;n<i.count;n++){let r=i.getX(n),s=i.getY(n),o=i.getZ(n);e.push(`(${+r.toFixed(4)}, ${+s.toFixed(4)}, ${+o.toFixed(4)})`)}return e.join(", ")}function W2(i){let t=[];for(let e=0;e<i.count;e++){let n=i.getX(e),r=i.getY(e);t.push(`(${n.toPrecision(pi)}, ${1-r.toPrecision(pi)})`)}return t.join(", ")}function X2(i,t,e=!1){let n=new Rn("Materials");for(let r in i){let s=i[r];n.addChild(q2(s,t,e))}return n}function q2(i,t,e=!1){let n=new Rn(`Material_${i.id}`,"Material");function r(o,a,l){let c=o.source.id+"_"+o.flipY;t[c]=o;let h=o.channel>0?"st"+o.channel:"st",u={1e3:"repeat",1001:"clamp",1002:"mirror"},f=o.repeat.clone(),d=o.offset.clone(),g=o.rotation,v=Math.sin(g),m=Math.cos(g);d.y=1-d.y-f.y,e?(d.x=d.x/f.x,d.y=d.y/f.y,d.x+=v/f.x,d.y+=m-1):(d.x+=v*f.x,d.y+=(1-m)*f.y);let p=new Rn(`PrimvarReader_${a}`,"Shader");p.addProperty('uniform token info:id = "UsdPrimvarReader_float2"'),p.addProperty("float2 inputs:fallback = (0.0, 0.0)"),p.addProperty(`string inputs:varname = "${h}"`),p.addProperty("float2 outputs:result");let b=new Rn(`Transform2d_${a}`,"Shader");b.addProperty('uniform token info:id = "UsdTransform2d"'),b.addProperty(`float2 inputs:in.connect = </Materials/Material_${i.id}/PrimvarReader_${a}.outputs:result>`),b.addProperty(`float inputs:rotation = ${(g*(180/Math.PI)).toFixed(pi)}`),b.addProperty(`float2 inputs:scale = ${_p(f)}`),b.addProperty(`float2 inputs:translation = ${_p(d)}`),b.addProperty("float2 outputs:result");let S=new Rn(`Texture_${o.id}_${a}`,"Shader");return S.addProperty('uniform token info:id = "UsdUVTexture"'),S.addProperty(`asset inputs:file = @textures/Texture_${c}.png@`),S.addProperty(`float2 inputs:st.connect = </Materials/Material_${i.id}/Transform2d_${a}.outputs:result>`),l!==void 0&&S.addProperty(`float4 inputs:scale = ${$2(l)}`),a==="normal"&&(S.addProperty("float4 inputs:scale = (2, 2, 2, 1)"),S.addProperty("float4 inputs:bias = (-1, -1, -1, 0)")),S.addProperty(`token inputs:sourceColorSpace = "${o.colorSpace===di?"raw":"sRGB"}"`),S.addProperty(`token inputs:wrapS = "${u[o.wrapS]}"`),S.addProperty(`token inputs:wrapT = "${u[o.wrapT]}"`),S.addProperty("float outputs:r"),S.addProperty("float outputs:g"),S.addProperty("float outputs:b"),S.addProperty("float3 outputs:rgb"),(i.transparent||i.alphaTest>0)&&S.addProperty("float outputs:a"),[p,b,S]}i.side===Me&&console.warn("THREE.USDZExporter: USDZ does not support double sided materials",i);let s=new Rn("PreviewSurface","Shader");if(s.addProperty('uniform token info:id = "UsdPreviewSurface"'),i.map!==null?(s.addProperty(`color3f inputs:diffuseColor.connect = </Materials/Material_${i.id}/Texture_${i.map.id}_diffuse.outputs:rgb>`),i.transparent?s.addProperty(`float inputs:opacity.connect = </Materials/Material_${i.id}/Texture_${i.map.id}_diffuse.outputs:a>`):i.alphaTest>0&&(s.addProperty(`float inputs:opacity.connect = </Materials/Material_${i.id}/Texture_${i.map.id}_diffuse.outputs:a>`),s.addProperty(`float inputs:opacityThreshold = ${i.alphaTest}`)),r(i.map,"diffuse",i.color).forEach(a=>n.addChild(a))):s.addProperty(`color3f inputs:diffuseColor = ${yp(i.color)}`),i.emissiveMap!==null){s.addProperty(`color3f inputs:emissiveColor.connect = </Materials/Material_${i.id}/Texture_${i.emissiveMap.id}_emissive.outputs:rgb>`);let o=new Rt(i.emissive.r*i.emissiveIntensity,i.emissive.g*i.emissiveIntensity,i.emissive.b*i.emissiveIntensity);r(i.emissiveMap,"emissive",o).forEach(l=>n.addChild(l))}else i.emissive.getHex()>0&&s.addProperty(`color3f inputs:emissiveColor = ${yp(i.emissive)}`);if(i.normalMap!==null&&(s.addProperty(`normal3f inputs:normal.connect = </Materials/Material_${i.id}/Texture_${i.normalMap.id}_normal.outputs:rgb>`),r(i.normalMap,"normal").forEach(a=>n.addChild(a))),i.aoMap!==null){s.addProperty(`float inputs:occlusion.connect = </Materials/Material_${i.id}/Texture_${i.aoMap.id}_occlusion.outputs:r>`);let o=new Rt(i.aoMapIntensity,i.aoMapIntensity,i.aoMapIntensity);r(i.aoMap,"occlusion",o).forEach(l=>n.addChild(l))}if(i.roughnessMap!==null){s.addProperty(`float inputs:roughness.connect = </Materials/Material_${i.id}/Texture_${i.roughnessMap.id}_roughness.outputs:g>`);let o=new Rt(i.roughness,i.roughness,i.roughness);r(i.roughnessMap,"roughness",o).forEach(l=>n.addChild(l))}else s.addProperty(`float inputs:roughness = ${i.roughness}`);if(i.metalnessMap!==null){s.addProperty(`float inputs:metallic.connect = </Materials/Material_${i.id}/Texture_${i.metalnessMap.id}_metallic.outputs:b>`);let o=new Rt(i.metalness,i.metalness,i.metalness);r(i.metalnessMap,"metallic",o).forEach(l=>n.addChild(l))}else s.addProperty(`float inputs:metallic = ${i.metalness}`);if(i.alphaMap!==null?(s.addProperty(`float inputs:opacity.connect = </Materials/Material_${i.id}/Texture_${i.alphaMap.id}_opacity.outputs:r>`),s.addProperty("float inputs:opacityThreshold = 0.0001"),r(i.alphaMap,"opacity").forEach(a=>n.addChild(a))):s.addProperty(`float inputs:opacity = ${i.opacity}`),i.isMeshPhysicalMaterial){if(i.clearcoatMap!==null){s.addProperty(`float inputs:clearcoat.connect = </Materials/Material_${i.id}/Texture_${i.clearcoatMap.id}_clearcoat.outputs:r>`);let o=new Rt(i.clearcoat,i.clearcoat,i.clearcoat);r(i.clearcoatMap,"clearcoat",o).forEach(l=>n.addChild(l))}else s.addProperty(`float inputs:clearcoat = ${i.clearcoat}`);if(i.clearcoatRoughnessMap!==null){s.addProperty(`float inputs:clearcoatRoughness.connect = </Materials/Material_${i.id}/Texture_${i.clearcoatRoughnessMap.id}_clearcoatRoughness.outputs:g>`);let o=new Rt(i.clearcoatRoughness,i.clearcoatRoughness,i.clearcoatRoughness);r(i.clearcoatRoughnessMap,"clearcoatRoughness",o).forEach(l=>n.addChild(l))}else s.addProperty(`float inputs:clearcoatRoughness = ${i.clearcoatRoughness}`);s.addProperty(`float inputs:ior = ${i.ior}`)}return s.addProperty("int inputs:useSpecularWorkflow = 0"),s.addProperty("token outputs:surface"),n.addChild(s),n.addProperty(`token outputs:surface.connect = </Materials/Material_${i.id}/PreviewSurface.outputs:surface>`),n}function yp(i){return`(${i.r}, ${i.g}, ${i.b})`}function $2(i){return`(${i.r}, ${i.g}, ${i.b}, 1.0)`}function _p(i){return`(${i.x}, ${i.y})`}function Y2(i,t){let e=bp(i,t),n=Ep(i.matrix);i.matrix.determinant()<0&&console.warn("THREE.USDZExporter: USDZ does not support negative scales",i);let r=new Rn(e,"Camera");r.addProperty(`matrix4d xformOp:transform = ${n}`),r.addProperty('uniform token[] xformOpOrder = ["xformOp:transform"]');let s=i.isOrthographicCamera?"orthographic":"perspective";r.addProperty(`token projection = "${s}"`);let o=`(${i.near.toPrecision(pi)}, ${i.far.toPrecision(pi)})`;r.addProperty(`float2 clippingRange = ${o}`);let a;i.isOrthographicCamera?a=((Math.abs(i.left)+Math.abs(i.right))*10).toPrecision(pi):a=i.getFilmWidth().toPrecision(pi),r.addProperty(`float horizontalAperture = ${a}`);let l;if(i.isOrthographicCamera?l=((Math.abs(i.top)+Math.abs(i.bottom))*10).toPrecision(pi):l=i.getFilmHeight().toPrecision(pi),r.addProperty(`float verticalAperture = ${l}`),i.isPerspectiveCamera){let c=i.getFocalLength().toPrecision(pi);r.addProperty(`float focalLength = ${c}`);let h=i.focus.toPrecision(pi);r.addProperty(`float focusDistance = ${h}`)}return r}var Ap=Math.PI*2,bf=1;function Pa(i){bf=i}var Rp=()=>bf,hs=(i,t)=>Math.max(t,Math.round(i*bf)),J=(i,t,e=0)=>new N(i,t,e);function Li(i,t){let e=i.length,n=[],r=new Array(e).fill(0);for(let s=0;s<e-1;s++)n.push((t[s+1]-t[s])/(i[s+1]-i[s]));r[0]=n[0],r[e-1]=n[e-2];for(let s=1;s<e-1;s++)r[s]=n[s-1]*n[s]<=0?0:2*n[s-1]*n[s]/(n[s-1]+n[s]);return s=>{if(s<=i[0])return t[0];if(s>=i[e-1])return t[e-1];let o=0;for(;s>i[o+1];)o++;let a=i[o+1]-i[o],l=(s-i[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*r[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*r[o+1]}}var Tp=(i,t)=>Math.sign(i)*Math.pow(Math.abs(i),t);function cn(i,{closed:t=!1,flip:e=!1}={}){let n=i.length,r=i[0].length,s=new Float32Array(n*r*3),o=0;for(let u of i)for(let f of u)s[o++]=f.x,s[o++]=f.y,s[o++]=f.z;let a=[],l=t?r:r-1;for(let u=0;u<n-1;u++)for(let f=0;f<l;f++){let d=u*r+f,g=u*r+(f+1)%r,v=d+r,m=g+r;e?a.push(d,g,v,g,m,v):a.push(d,v,g,g,v,m)}let c=new Re;c.setAttribute("position",new he(s,3)),c.setIndex(a),c.computeVertexNormals();let h=c.attributes.normal;for(let u of[0,n-1]){let f=i[u];if(f[0].distanceTo(f[Math.floor(r/2)])>1e-5)continue;let d=J(0,0,0);for(let g=0;g<r;g++)d.add(J(h.getX(u*r+g),h.getY(u*r+g),h.getZ(u*r+g)));d.normalize();for(let g=0;g<r;g++)h.setXYZ(u*r+g,d.x,d.y,d.z)}return c}function co(i){let t=[...i].sort((r,s)=>r[0]-s[0]),e=t.map(r=>r[0]),n=(r,s)=>Li(e,t.map(o=>o[r]??s));return{x0:e[0],x1:e[e.length-1],yc:n(1),up:n(2),dn:n(3),w:n(4),nu:n(5,2.4),nd:n(6,2.4),z:n(7,0)}}function ar(i,t,e,n=1,r=0){let s=Math.cos(e),o=Math.sin(e),a=o>=0?i.nu(t):i.nd(t),l=o>=0?i.up(t):i.dn(t);return J(t+r,i.yc(t)+l*n*Tp(o,2/a),i.z(t)+i.w(t)*n*Tp(s,2/a))}function Cn(i,{along:t=40,around:e=36,cap:n=.03,capFront:r=n,capRear:s=n}={}){t=hs(t,4),e=hs(e/2,6)*2;let o=co(i),a=[],l=hs(6,4),c=(h,u,f)=>{let d=[];for(let g=0;g<e;g++)d.push(ar(o,h,g/e*Ap,u,f));return d};for(let h=0;h<l;h++){let u=h/l*Math.PI/2;a.push(c(o.x0,Math.sin(u),-s*Math.cos(u)))}for(let h=0;h<=t;h++)a.push(c(o.x0+(o.x1-o.x0)*(h/t),1,0));for(let h=l-1;h>=0;h--){let u=h/l*Math.PI/2;a.push(c(o.x1,Math.sin(u),r*Math.cos(u)))}return cn(a,{closed:!0,flip:!1})}function $t(i,t,{segs:e=32,radial:n=10,closed:r=!1,flat:s=1,tension:o=.5}={}){e=hs(e,3),n=hs(n,5);let a=new Ei(i.map(f=>f.isVector3?f:J(...f)),r,"catmullrom",o),l=a.computeFrenetFrames(e,r),c=[],h=Array.isArray(t)?Li(t.map((f,d)=>d/(t.length-1)),t):()=>t,u=(f,d,g)=>{let v=f/e,m=a.getPointAt(v),p=h(v)*d,b=[];for(let S=0;S<n;S++){let w=S/n*Ap;b.push(m.clone().addScaledVector(l.normals[f],Math.cos(w)*p).addScaledVector(l.binormals[f],Math.sin(w)*p*s).addScaledVector(l.tangents[f],g))}return b};if(!r)for(let f of[0,.4,.9])c.push(u(0,Math.sin(f),-h(0)*Math.cos(f)));for(let f=0;f<=e;f++)c.push(u(f,1,0));if(!r)for(let f of[.9,.4,0])c.push(u(e,Math.sin(f),h(1)*Math.cos(f)));return cn(c,{closed:!0,flip:!0})}var Z2={x:[0,0,-Math.PI/2],y:[0,0,0],z:[Math.PI/2,0,0]};function De(i,{axis:t="z",at:e=[0,0,0],segs:n=40,sharp:r=!1}={}){n>12&&(n=hs(n,12));let s=i;r&&(s=i.flatMap((l,c)=>c&&c<i.length-1?[l,l]:[l]));let o=new ua(s.map(([l,c])=>new bt(Math.max(l,1e-5),c)),n),a=Z2[t];return o.rotateX(a[0]),o.rotateZ(a[2]),o.translate(...e),o}function Ue(i,t,{axis:e="z",at:n=[0,0,0],segs:r=20,bevel:s=Math.min(i,t)*.18,r2:o=i}={}){let a=t/2;return De([[0,-a],[i-s,-a],[i-s*.3,-a+s*.3],[i,-a+s],[o,a-s],[o-s*.3,a-s*.3],[o-s,a],[0,a]],{axis:e,at:n,segs:r,sharp:!0})}function ei(i,t,{bevel:e=.002,at:n=[0,0,0],curve:r=10,rot:s=null,bevelSegments:o=2}={}){let a=new Qr(i,{depth:Math.max(1e-4,t-e*2),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:o,curveSegments:r});return a.translate(0,0,-t/2+e),s&&(a.rotateX(s[0]),a.rotateY(s[1]),a.rotateZ(s[2])),a.translate(...n),a}function J2(i,t,e){let n=new An,r=-i/2,s=-t/2;return n.moveTo(r+e,s),n.lineTo(r+i-e,s),n.quadraticCurveTo(r+i,s,r+i,s+e),n.lineTo(r+i,s+t-e),n.quadraticCurveTo(r+i,s+t,r+i-e,s+t),n.lineTo(r+e,s+t),n.quadraticCurveTo(r,s+t,r,s+t-e),n.lineTo(r,s+e),n.quadraticCurveTo(r,s,r+e,s),n}function Zn(i,t,e,{r:n=Math.min(i,t,e)*.22,at:r=[0,0,0],rot:s=null}={}){return ei(J2(i,t,n),e,{bevel:Math.min(n*.8,e*.3),at:r,rot:s,curve:4})}function tn(i,t,e,n,r=20){let s=hs(r,8),o=new ji(1,s,Math.round(s*.7));return o.scale(i,t,e),o.translate(...n),o}function Ia(i,t,e,n,{skew:r=0,round:s=.22}={}){let o=[],l=(d,g)=>new bt(Math.cos(g)*d,Math.sin(g)*d),c=n-e,h=t-i,u=c*s,f=h*s;for(let d=0;d<=7;d++)o.push(l(i,e+u+(c-2*u)*d/7));for(let d=0;d<=7;d++)o.push(l(i+f+(h-2*f)*d/7,n+r*d/7));for(let d=7;d>=0;d--)o.push(l(t,e+r+u+(c-2*u)*d/7));for(let d=7;d>=0;d--)o.push(l(i+f+(h-2*f)*d/7,e+r*d/7));return new Ti(o.reverse())}var or=[-1.05,1.05],us=[.1,1.15];function K2(i,t=0){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++)n[r*2]=(e.getX(r)+t-or[0])/(or[1]-or[0]),n[r*2+1]=(e.getY(r)-us[0])/(us[1]-us[0]);return i.setAttribute("uv",new he(n,2)),i}function xn(i){let t=0,e=0;for(let h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;let n=new Float32Array(t*3),r=new Float32Array(t*3),s=new Float32Array(t*2),o=t>65535?new Uint32Array(e):new Uint16Array(e),a=0,l=0;for(let h of i){let u=h.attributes.position.count;if(n.set(h.attributes.position.array.subarray(0,u*3),a*3),r.set(h.attributes.normal.array.subarray(0,u*3),a*3),h.attributes.uv&&s.set(h.attributes.uv.array.subarray(0,u*2),a*2),h.index)for(let f=0;f<h.index.count;f++)o[l++]=h.index.array[f]+a;else for(let f=0;f<u;f++)o[l++]=a+f;a+=u,h.dispose()}let c=new Re;return c.setAttribute("position",new he(n,3)),c.setAttribute("normal",new he(r,3)),c.setAttribute("uv",new he(s,2)),c.setIndex(new he(o,1)),c}function Mf(i){let t=i.clone();t.scale(1,1,-1);let e=t.index.array;for(let n=0;n<e.length;n+=3){let r=e[n];e[n]=e[n+1],e[n+1]=r}return t}var Pe=class{constructor(){this.lists=new Map}add(t,...e){return this.lists.has(t)||this.lists.set(t,[]),this.lists.get(t).push(...e),this}both(t,e){return this.add(t,Mf(e),e)}build(t,{paintDx:e=0,group:n=new me,shadow:r=!0}={}){for(let[s,o]of this.lists){let a=xn(o);s==="paint"&&K2(a,e);let l=new Xt(a,t[s]);if(!t[s])throw new Error(`unknown material ${s}`);l.castShadow=r&&!t[s].transparent,l.name=s,n.add(l)}return n}};var We={wheel:{r:.228,rim:.152,tyre:.057},tail:[[-.13,.5,.205,.2,.12,3,3],[-.2,.5,.25,.2,.158,2.8,3],[-.35,.5,.264,.17,.182,2.6,3],[-.55,.52,.25,.13,.186,2.5,3],[-.72,.54,.212,.11,.168,2.4,2.8],[-.86,.555,.16,.09,.128,2.3,2.6],[-.95,.565,.105,.07,.08,2.2,2.4]],cowl:[[-.125,.5,.11,.12,.04,2.3,2.4,.122],[-.2,.49,.152,.165,.08,2.3,2.5,.132],[-.34,.482,.166,.178,.106,2.3,2.5,.138],[-.5,.488,.16,.166,.111,2.2,2.5,.137],[-.68,.504,.138,.134,.098,2.2,2.4,.126],[-.82,.525,.108,.094,.072,2.1,2.3,.108],[-.93,.545,.064,.05,.036,2,2.2,.082]],seat:[[-.07,.752,.026,.018,.074,2.8,4],[-.13,.76,.044,.026,.112,3,4],[-.28,.762,.046,.03,.136,3,4],[-.43,.766,.05,.03,.146,3,4],[-.55,.77,.068,.03,.146,3,4],[-.69,.77,.064,.03,.13,2.9,4],[-.8,.764,.044,.026,.098,2.8,4]],shield:{line:[[.29,.262],[.382,.265],[.462,.3],[.508,.385],[.51,.505],[.484,.645],[.446,.785],[.41,.9],[.396,.955]],width:[.196,.204,.21,.219,.226,.226,.214,.176,.085],sweep:[0,.006,.026,.056,.078,.084,.076,.05,.012]},head:"round",nacelle:[[.262,1.026,.04,.036,.052,2.4,2.4],[.32,1.032,.058,.052,.08,2.4,2.4],[.4,1.034,.07,.064,.09,2.3,2.3],[.462,1.03,.078,.076,.082,2.1,2.1]],lampR:.074,crest:!0},fs=(i,{w:t=1,up:e=1,dn:n=1,z:r=1,nu:s,nd:o,dy:a=0,sx:l=1}={})=>i.map(c=>[c[0]<-.4?-.4+(c[0]+.4)*l:c[0],c[1]+a,c[2]*e,c[3]*n,c[4]*t,s??c[5],o??c[6],(c[7]??0)*r]),La={sprint:{...We,tail:fs(We.tail,{nu:3.1,nd:3.4}),cowl:We.cowl.map((i,t)=>[i[0],i[1]+t*.004,i[2]*.97,i[3]*(1-t*.035),i[4],2.7,3,i[7]]),head:"hex",nacelle:We.nacelle.map(i=>[i[0],i[1],i[2],i[3],i[4]*1.04,3.4,3]),swage:!0},primavera:{...We,cowl:fs(We.cowl,{w:1.05,up:1.04,nu:2,nd:2.1}),tail:fs(We.tail,{nu:2.3,nd:2.6})},gts:{...We,wheel:{r:.232,rim:.152,tyre:.062},tail:fs(We.tail,{w:1.12,up:1.04,sx:1.05}),cowl:fs(We.cowl,{w:1.18,up:1.12,dn:1.05,z:1.12,nu:2.5,nd:2.7,sx:1.05}),seat:fs(We.seat,{w:1.08,up:1.08,dy:.01,sx:1.04}),shield:{...We.shield,width:We.shield.width.map(i=>i*1.07)},lampR:.082,nacelle:We.nacelle.map(i=>[i[0],i[1],i[2]*1.08,i[3]*1.08,i[4]*1.1,i[5],i[6]]),gills:!0},v946:{...We,tail:[[-.1,.44,.155,.145,.105,2.6,3],[-.2,.46,.185,.155,.15,2.5,3],[-.38,.485,.175,.14,.176,2.3,2.8],[-.58,.515,.14,.115,.17,2.2,2.6],[-.76,.545,.105,.09,.14,2.1,2.4],[-.9,.57,.072,.064,.098,2,2.3],[-1,.59,.04,.038,.052,2,2.2]],cowl:[[-.12,.445,.08,.1,.034,2.1,2.4,.112],[-.22,.452,.112,.136,.072,2.1,2.4,.124],[-.38,.47,.118,.14,.092,2,2.3,.13],[-.56,.502,.096,.112,.086,2,2.2,.122],[-.74,.538,.066,.076,.062,2,2.1,.104],[-.9,.572,.034,.038,.03,2,2,.074]],seat:[[-.12,.782,.022,.014,.07,2.6,4],[-.18,.788,.034,.02,.108,2.8,4],[-.32,.788,.036,.022,.134,2.8,4],[-.46,.794,.046,.022,.138,2.8,4],[-.56,.802,.052,.02,.112,2.6,4],[-.61,.808,.036,.016,.078,2.6,4]],floating:!0,lampR:.07,nacelle:We.nacelle.map(i=>[i[0],i[1],i[2]*.94,i[3]*.94,i[4]*.92,2,2])},px:{...We,wheel:{r:.216,rim:.128,tyre:.05},tail:fs(We.tail,{nu:4.4,nd:4.2,w:.94}),cowl:[[-.135,.49,.126,.158,.066,4.4,5,.124],[-.2,.488,.14,.17,.092,4.6,5.2,.136],[-.4,.486,.144,.172,.1,4.6,5.2,.142],[-.62,.494,.134,.15,.096,4.2,5,.138],[-.78,.512,.112,.114,.08,3.6,4.2,.124],[-.9,.536,.076,.07,.05,3,3.4,.1]],seat:We.seat.map(i=>[i[0],.766,.05,.03,i[4]*.98,3.8,4.6]),nacelle:We.nacelle.map(i=>[i[0],i[1],i[2]*.98,i[3],i[4]*1.02,3.6,3.2]),lampR:.07,spare:!0,swage:!0}};var Ne=Math.PI*2;function j2(i){let t=new Ei(i.line.map(([s,o])=>J(s,o,0))),e=i.width.map((s,o)=>o/(i.width.length-1)),n=Li(e,i.width),r=Li(e,i.sweep);return(s,o,a=0)=>{let l=t.getPoint(o),c=t.getTangent(o);return J(l.x+c.y*a-r(o)*Math.pow(Math.abs(s),2.3),l.y-c.x*a,n(o)*s)}}function Cp(i,t,e,n,r,s,o,a){let l=[];for(let c=0;c<=a;c++){let h=[];for(let u=0;u<=o;u++)h.push(i(t+(e-t)*u/o,n+(r-n)*c/a,s));l.push(h)}return l}function Pp(i,t){let e=cn(i,{flip:t}),n=i.length,r=i[0].length,s=new Float32Array(n*r*2);for(let o=0;o<n;o++)for(let a=0;a<r;a++)s[(o*r+a)*2]=a/(r-1),s[(o*r+a)*2+1]=o/(n-1);return e.setAttribute("uv",new he(s,2)),e}function dh(i,t,e=0,n=26){let r=co(i),s=[];for(let o=0;o<=n;o++){let a=ar(r,r.x1+(r.x0-r.x1)*(o/n),t);a.z+=e,s.push(a)}return s}function Ip(i,t){let e=La[i],n={},r=new Pe;r.add("paint",Cn(e.tail,{along:46,around:40,cap:.022}));let s=co(e.tail),o=s.x0,a=s.yc(o);r.add("trim",Cn([[o-.012,a+.012,.05,.046,.066,3.2,3.2],[o+.05,a+.012,.056,.052,.074,3.2,3.2]],{along:4,around:28,cap:.004})),r.add("tailLens",Cn([[o-.03,a+.012,.036,.034,.052,3,3],[o,a+.012,.042,.038,.058,3,3]],{along:4,around:28,cap:.012}));let l=[];for(let j=0;j<=10;j++){let z=j/10,U=.052+.018*Math.sin(z*Math.PI);l.push([J(o+.09-z*.135,a-.055-z*.215,U),J(o+.082-z*.135,a-.055-z*.215,0),J(o+.09-z*.135,a-.055-z*.215,-U)])}r.add("plastic",cn(l),cn(l,{flip:!0})),r.add("tailLens",tn(.006,.014,.024,[o-.052,a-.225,0],12));for(let j of[-1,1])r.add("trim",tn(.024,.017,.014,[o+.035,a-.045,j*.1],14)),r.add("amber",tn(.021,.014,.012,[o+.026,a-.045,j*.104],14));n.tail=r.build(t),n.tail.userData.plateAt=[o-.036,a-.148];for(let j of["R","L"]){let z=new Pe,U=Cn(e.cowl,{along:46,around:40,cap:.026}),tt=j==="R"?Ut=>Ut:Mf;z.add("paint",tt(U));let ct=co(e.cowl),ht=dh(e.cowl,.02,.0015).filter(Ut=>Ut.x<-.165&&Ut.x>-.86);if(z.add("trim",tt($t(ht,[.0012,.0042,.0046,.0042,.0012],{segs:44,radial:8}))),e.swage){let Ut=dh(e.cowl,-.62,.001).filter(yt=>yt.x<-.2&&yt.x>-.8);z.add("trim",tt($t(Ut,[.001,.0026,.0026,.001],{segs:40,radial:6})))}if(e.gills&&j==="R")for(let Ut=0;Ut<4;Ut++){let yt=-.225-Ut*.034,Q=ar(ct,yt,.62),I=ar(ct,yt-.01,.16),K=Q.clone().add(I).multiplyScalar(.5);K.z=ar(ct,yt-.005,.38).z+.001,z.add("dark",$t([Q,K,I],[.003,.0078,.003],{segs:12,radial:8,flat:.8}));let rt=J(-.009,0,.0018);z.add("trim",$t([Q.clone().add(rt),K.clone().add(rt),I.clone().add(rt)],[.001,.0026,.001],{segs:12,radial:6}))}let vt=[];for(let Ut=0;Ut<=6;Ut++){let yt=[];for(let Q=0;Q<=14;Q++){let I=j==="R"?-.7+.19*(Q/14):-.51-.19*(Q/14),K=ar(ct,I,.18+.5*(Ut/6),1.004);K.z+=.0014,j==="L"&&(K.z*=-1),yt.push(K)}vt.push(yt)}z.add("badge",Pp(vt,!0)),n[`cowl${j}`]=z.build(t)}let c=new Pe;c.add("seat",Cn(e.seat,{along:50,around:44,cap:.024}));let h=[...dh(e.seat,0,.002),...dh(e.seat,Math.PI,-.002).reverse()];h.forEach(j=>{j.y-=.006}),c.add("piping",$t(h,.0042,{segs:90,radial:7,closed:!0}));let u=co(e.seat),f=j=>Array.from({length:13},(z,U)=>ar(u,j+.012*Math.cos(U/12*Math.PI*2),.08+U/12*(Math.PI-.16),1.004));if(e.floating){c.add("trim",Cn([[-.3,.64,.02,.03,.05,3,3],[-.24,.69,.022,.024,.046,3,3],[-.2,.735,.026,.022,.044,3,3],[-.17,.765,.012,.022,.044,3,3]],{along:20,around:20,cap:.016})),c.add("trim",Cn([[-.56,.78,.01,.01,.06,3,3],[-.17,.768,.012,.012,.05,3,3]],{along:12,around:18,cap:.012}));for(let j of[-1,1])c.add("spring",$t([J(-.33,.665,j*.03),J(-.42,.772,j*.03)],.011,{segs:8,radial:10}))}else{for(let U of[-.17,-.25,-.33,-.41,-.58,-.66])c.add("piping",$t(f(U),.0016,{segs:24,radial:5}));let j=Array.from({length:15},(U,tt)=>ar(u,-.5,-.12+tt/14*(Math.PI+.24),1.012));c.add("seatDark",$t(j,.01,{segs:30,radial:8,flat:.28}));let z=e.seat[e.seat.length-1];c.add("trim",$t([J(-.6,.752,.158),J(-.72,.77,.152),J(z[0]-.045,.8,.105),J(z[0]-.072,.808,0),J(z[0]-.045,.8,-.105),J(-.72,.77,-.152),J(-.6,.752,-.158)],.0085,{segs:60,radial:10}))}n.seat=c.build(t);let d=j2(e.shield),g=new Pe;g.add("paint",cn(Cp(d,-1,1,0,1,0,34,54))),g.add("paint",cn(Cp(d,-.985,.985,0,.995,-.014,34,40),{flip:!0}));let v=[];for(let j=2;j<=40;j++)v.push(d(1,j/40,-.007));for(let j=1;j<10;j++)v.push(d(1-j/5,1,-.007));for(let j=40;j>=2;j--)v.push(d(-1,j/40,-.007));g.add("trim",$t(v,.0095,{segs:190,radial:9}));let m=[],p=Li([0,.25,.7,1],[.01,.032,.046,.054]),b=Li([0,.2,.75,1],[.004,.026,.04,.034]);for(let j=0;j<=36;j++){let z=j/36,U=.4+z*.585,tt=[];for(let ct=0;ct<=18;ct++){let ht=ct/18*Math.PI,vt=d(0,U,-.004+b(z)*Math.pow(Math.sin(ht),.75));vt.z=p(z)*Math.cos(ht),tt.push(vt)}m.push(tt)}g.add("paint",cn(m,{flip:!0}));let S=[];for(let j=0;j<=20;j++)S.push(d(0,.415+j/20*.2,-.004+b((.015+j/20*.2)/.585)+.001));g.add("trim",$t(S,[.001,.0032,.0036,.001],{segs:20,radial:7}));for(let j=0;j<6;j++){let z=.735+j*.026,U=(z-.4)/.585,tt=[];for(let ct=0;ct<=10;ct++){let ht=.55+ct/10*(Math.PI-1.1),vt=d(0,z,-.004+b(U)*Math.pow(Math.sin(ht),.75)+.001);vt.z=p(U)*Math.cos(ht),tt.push(vt)}g.add(j%2?"trim":"dark",$t(tt,.0042,{segs:14,radial:7}))}let w=(j,z)=>Math.max(0,1-Math.pow(Math.abs(j),z)),P=[];for(let j=0;j<=26;j++){let z=j/13-1,U=[];for(let tt=0;tt<=26;tt++){let ct=tt/13-1;U.push(d(ct*.86,.655+z*.215,-.012-.085*Math.pow(w(ct,5)*w(z,5),.6)))}P.push(U)}g.add("plastic",cn(P,{flip:!0}));let E=[];for(let j=0;j<40;j++){let z=j/40*Ne,U=Math.sign(Math.cos(z))*Math.pow(Math.abs(Math.cos(z)),.45),tt=Math.sign(Math.sin(z))*Math.pow(Math.abs(Math.sin(z)),.45);E.push(d(U*.6,.665+tt*.12,-.097))}g.add("dark",$t(E,.0022,{segs:90,radial:5,closed:!0}));let M=d(0,.745,-.099);g.add("trim",Ue(.01,.01,{axis:"x",at:[M.x,M.y,0]}),$t([J(M.x+.01,M.y+.075,0),J(M.x-.024,M.y+.064,0),J(M.x-.03,M.y+.04,0)],.005,{segs:12,radial:8}));for(let j of[-1,1]){let z=d(j*.74,.665,.006),U=tn(.016,.026,.034,[0,0,0],18),tt=tn(.016,.021,.029,[.005,0,0],18);for(let[ct,ht]of[["trim",U],["amber",tt]])ht.rotateY(j*-.42),ht.translate(z.x,z.y,z.z),g.add(ct,ht)}let A=[];for(let j=0;j<=6;j++){let z=[];for(let U=0;U<=14;U++)z.push(d(.93-.7*(U/14),.785+.052*(j/6),.0022));A.push(z)}g.add("sticker",Pp(A,!0)),e.spare&&(g.add("rubber",De([[.185-.06,-.032],[.185-.03,-.04],[.185-.008,-.034],[.185,0],[.185-.008,.034],[.185-.03,.04],[.185-.06,.032]],{axis:"x",at:[.335,.474,0],segs:44})),g.add("trim",De([[0,.012],[.03,.012],[.06,.004],[.1,.01],[.185-.058,.018],[.185-.058,-.018],[.1,-.01],[0,-.012]],{axis:"x",at:[.335,.474,0],segs:40}))),n.shield=g.build(t);let x=new Pe;x.add("paint",Cn([[-.17,.258,.018,.026,.176,6,4],[.05,.254,.018,.028,.196,6,4],[.31,.258,.018,.028,.197,6,4]],{along:18,around:44,cap:.012})),x.add("paint",Cn([[-.18,.28,.11,.02,.078,2.6,3],[-.08,.278,.052,.02,.062,2.6,3],[.18,.276,.044,.02,.058,2.6,3],[.36,.28,.075,.02,.07,2.6,3]],{along:22,around:28,cap:.02}));for(let j of[.088,.114,.14,.166])for(let z of[-1,1])x.add("rubber",Zn(.4,.007,.013,{r:.003,at:[.085,.2735,z*j]}));for(let j of[-1,1])x.add("trim",$t([J(-.175,.262,j*.182),J(-.02,.258,j*.202),J(.16,.257,j*.205),J(.315,.262,j*.204)],.0075,{segs:30,radial:9}));x.add("plastic",Cn([[-.24,.215,.03,.045,.105,4,4],[.05,.212,.03,.045,.125,4,4],[.34,.225,.03,.035,.105,4,4]],{along:10,around:24,cap:.02})),x.add("trim",$t([J(-.02,.205,-.115),J(-.06,.12,-.165),J(-.075,.012,-.215)],[.01,.009,.008],{segs:16,radial:9})),x.add("rubber",Ue(.02,.01,{axis:"y",at:[-.076,.006,-.216]})),x.add("plastic",$t([J(-.14,.17,.12),J(-.26,.12,.13),J(-.3,.115,0),J(-.26,.12,-.13),J(-.14,.17,-.12)],.01,{segs:36,radial:9})),n.floor=x.build(t);let y=new Pe;y.add("paint",Cn(e.nacelle,{along:24,around:44,capFront:.004,capRear:.024})),y.add("paint",$t([J(.378,.925,0),J(.364,.965,0),J(.352,1.005,0)],[.066,.056,.06],{segs:14,radial:26}));for(let j of[-1,1])y.add("paint",$t([J(.356,1.034,j*.05),J(.346,1.034,j*.12),J(.328,1.028,j*.19),J(.312,1.022,j*.238)],[.048,.04,.031,.025],{segs:22,radial:22})),y.add("plastic",Zn(.03,.026,.034,{at:[.306,1.03,j*.226],r:.006}));let T=e.nacelle[e.nacelle.length-1],L=T[0]+.004,D=T[1],B=e.lampR;if(e.head==="hex"){let j=(ct,ht)=>{let vt=new An,Ut=[[-.62,1],[.62,1],[1,.12],[.56,-1],[-.56,-1],[-1,.12]].map(([Q,I])=>new bt(Q*ct,I*ht)),yt=.24;return Ut.forEach((Q,I)=>{let K=Ut[(I+5)%6],rt=Ut[(I+1)%6],xt=Q.clone().lerp(K,yt),pt=Q.clone().lerp(rt,yt);I===0?vt.moveTo(xt.x,xt.y):vt.lineTo(xt.x,xt.y),vt.quadraticCurveTo(Q.x,Q.y,pt.x,pt.y)}),vt.closePath(),vt},z=[0,Math.PI/2,0],U=j(.09,.078);U.holes.push(j(.078,.066)),y.add("trim",ei(U,.03,{bevel:.004,rot:z,at:[L+.004,D,0],curve:8})),y.add("dark",ei(j(.079,.067),.008,{bevel:.001,rot:z,at:[L-.004,D,0],curve:8}));let tt=j(.072,.06);tt.holes.push(j(.065,.053)),y.add("lamp",ei(tt,.006,{bevel:.001,rot:z,at:[L+.006,D,0],curve:8}));for(let[ct,ht]of[[.021,.076],[-.02,.062]]){y.add("reflector",Zn(ht,.03,.012,{rot:z,at:[L+.002,D+ct,0],r:.006}));for(let vt of[-.3,.3])y.add("lamp",tn(.007,.01,.013,[L+.009,D+ct,vt*ht],12))}y.add("glass",ei(j(.077,.065),.006,{bevel:.0026,rot:z,at:[L+.015,D,0],curve:8}))}else y.add("trim",De([[B-.004,-.004],[B+.01,0],[B+.013,.01],[B+.008,.02],[B-.004,.022],[B-.008,.014]],{axis:"x",at:[L,D,0],segs:56})),y.add("reflector",De([[0,-.01],[B*.35,-.006],[B*.7,.004],[B-.003,.018]],{axis:"x",at:[L,D,0],segs:48})),y.add("lamp",tn(.012,.018,.018,[L+.01,D,0],16)),i==="v946"?y.add("lamp",new Qi(B*.8,.0036,8,48).rotateY(Math.PI/2).translate(L+.016,D,0)):y.add("lamp",De([[B*.5,0],[B*.62,.002],[B*.62,.004],[B*.5,.004]],{axis:"x",at:[L+.006,D,0],segs:40})),y.add("glass",De([[0,.034],[B*.4,.032],[B*.75,.026],[B-.005,.018]],{axis:"x",at:[L,D,0],segs:48}));let V=[["trim",De([[.036,-.012],[.05,-.006],[.054,.004],[.052,.012],[.046,.014],[.044,.008]],{axis:"y",segs:48})],["dark",De([[0,.006],[.045,.006]],{axis:"y",segs:32})]],W=new wi(.0445,40);W.rotateX(-Math.PI/2),W.rotateY(-Math.PI/2),W.translate(0,.0085,0),V.push(["dial",W]);for(let[j,z]of V)z.rotateZ(.66),z.translate(.292,1.086,0),y.add(j,z);n.head=y.build(t);let H=new Pe,k=e.wheel.r,lt=Li([0,.25,.55,1],[k+.012,k+.036,k+.048,k+.022]),mt=Li([0,.25,.6,1],[k-.012,k-.052,k-.06,k-.024]),wt=Li([0,.12,.4,.75,1],[.03,.062,.084,.082,.062]),qt=j=>{let z=[];for(let U=0;U<=48;U++){let tt=U/48,ct=.24+tt*2.62,ht=[];for(let vt=0;vt<=26;vt++){let Ut=vt/26*Math.PI,yt=mt(tt)+(lt(tt)-mt(tt))*Math.pow(Math.sin(Ut),2/2.7)+j,Q=(wt(tt)+j)*Math.sign(Math.cos(Ut))*Math.pow(Math.abs(Math.cos(Ut)),2/2.7);ht.push(J(.75+Math.cos(ct)*yt,k+Math.sin(ct)*yt,Q))}z.push(ht)}return z},zt=qt(0);H.add("paint",cn(zt,{flip:!0})),H.add("plastic",cn(qt(-.004)));let Yt=[...zt.map(j=>j[0].clone()),...zt[48].slice(1,26).map(j=>j.clone()),...zt.map(j=>j[26].clone()).reverse(),...zt[0].slice(1,26).map(j=>j.clone()).reverse()];if(H.add("trim",$t(Yt,.0042,{segs:170,radial:7,closed:!0})),e.crest){let j=[];for(let z=0;z<=14;z++){let U=.1+z/14*.34,tt=.24+U*2.62;j.push(J(.75+Math.cos(tt)*(lt(U)+.003),k+Math.sin(tt)*(lt(U)+.003),0))}H.add("trim",$t(j,[.001,.006,.0075,.002],{segs:26,radial:9}))}return n.fender=H.build(t),n}function Sf(i,t){let{r:e,rim:n,tyre:r}=i,s=new Pe,o=[[n-.006,-r*.72],[n+.004,-r*.86],[n+(e-n)*.45,-r*1.02],[e-.018,-r*.94],[e-.006,-r*.62],[e,0],[e-.006,r*.62],[e-.018,r*.94],[n+(e-n)*.45,r*1.02],[n+.004,r*.86],[n-.006,r*.72]];s.add("rubber",De(o,{segs:72}));for(let a=0;a<44;a++)for(let l of[-1,1]){let c=new Tn(.021,.006,r*.56);c.rotateY(l*.42),c.translate(0,e-.0046,l*r*.29),c.rotateX(0),c.rotateZ(a/44*Ne+(l>0?Ne/88:0)),s.add("rubber",c)}for(let a of[-1,1]){let l=n+.01,c=n+(e-n)*.62,h=[[l,a*r*.915],[l+.004,a*(r*.95+.0016)],[(l+c)/2,a*(r*1.02+.0018)],[c-.003,a*(r*1+.0014)],[c,a*r*.975]];s.add("wall",De(a>0?h.slice().reverse():h,{segs:72}))}return s.build(t)}function wf(i,t,e){let{rim:n,tyre:r}=t,s=new Pe,o=[[n,r*.86],[n+.004,r*.8],[n-.004,r*.7],[n-.016,r*.46],[n-.022,0],[n-.016,-r*.46],[n-.004,-r*.7],[n+.004,-r*.8],[n,-r*.86]];s.add("rim",De(o,{segs:64})),s.add("rim",De(o.map(([c,h])=>[c-.003,h]).reverse(),{segs:64})),s.add("rimLip",new Qi(n-.001,.0042,6,48).translate(0,0,r*.83),new Qi(n-.001,.0042,6,48).translate(0,0,-r*.83));let a=new An;a.absarc(0,0,n-.014,0,Ne);let l={silver:5,black:10,rainbow:8}[i];for(let c=0;c<l;c++){let h=c/l*Ne,u=Ne/l;i==="silver"?a.holes.push(Ia(.05,n-.026,h+u*.17,h+u*.83,{round:.2})):i==="black"?a.holes.push(Ia(.058,n-.026,h+u*.16,h+u*.84,{round:.2})):a.holes.push(Ia(.052,n-.024,h+u*.14,h+u*.7,{skew:.42,round:.26}))}s.add("rim",ei(a,.026,{bevel:.004,at:[0,0,.004],curve:30})),s.add("rim",Ue(.036,r*1.7,{segs:28}));for(let c of[-1,1]){s.add("rimLip",Ue(.024,.01,{at:[0,0,c*r*.88],segs:24})),s.add("dark",Ue(.012,.012,{at:[0,0,c*r*.95],segs:6}));for(let h=0;h<5;h++){let u=h/5*Ne+.3;s.add("rimLip",Ue(.0048,.03,{at:[Math.cos(u)*.034,Math.sin(u)*.034,c*.012],segs:6,bevel:8e-4}))}}return s.build(e)}var Lp=.074;function Dp(i,t){let e=new Pe,n=.108,r=new An;if(i==="goldwave")for(let u=0;u<=144;u++){let f=u/144*Ne,d=n+.0042*Math.sin(f*10);u?r.lineTo(Math.cos(f)*d,Math.sin(f)*d):r.moveTo(d,0)}else r.absarc(0,0,n,0,Ne);let s=new Ti;s.absarc(0,0,.068,0,Ne,!0),r.holes.push(s);let o=(h,u,f)=>r.holes.push(new Ti(Array.from({length:10},(d,g)=>new bt(Math.cos(u)*h+Math.cos(-g*Ne/10)*f,Math.sin(u)*h+Math.sin(-g*Ne/10)*f))));if(i==="drilled")for(let h=0;h<36;h++)o(.077+h%3*.0105,h/36*Ne,.0032);else if(i==="goldwave")for(let h=0;h<10;h++)o(.08,h/10*Ne,.0042),o(.093,h/10*Ne+.2,.0036);else for(let h=0;h<12;h++)o(.088,h/12*Ne,.0036);e.add("disc",ei(r,.0055,{bevel:8e-4,curve:26,bevelSegments:1}));let a=new An;a.absarc(0,0,.066,0,Ne);for(let h=0;h<6;h++)a.holes.push(Ia(.032,.056,h/6*Ne+.17,h/6*Ne+.88,{round:.25}));e.add("discInner",ei(a,.009,{bevel:.0016,curve:20,bevelSegments:1}));let l=i==="stock"?6:10;for(let h=0;h<l;h++){let u=h/l*Ne+.1;e.add(i==="stock"?"disc":"discInner",Ue(.0056,.012,{at:[Math.cos(u)*.067,Math.sin(u)*.067,0],segs:12}))}let c=e.build(t);return c.position.z=Lp,c}function Up(i,t){let e=new Pe,n=new An,r=-.44,s=.44,o=.07,a=i?.126:.12,l=12;for(let h=0;h<=l;h++){let u=r+(s-r)*h/l,f=a-.007*Math.pow(Math.abs(h/l-.5)*2,3),d=Math.cos(u)*f,g=Math.sin(u)*f;h?n.lineTo(d,g):n.moveTo(d,g)}for(let h=l;h>=0;h--){let u=r*.86+(s-r)*.86*h/l;n.lineTo(Math.cos(u)*o,Math.sin(u)*o)}n.closePath();for(let h of[-1,1])e.add("caliper",ei(n,.017,{bevel:.0042,at:[0,0,h*.0145],curve:6,bevelSegments:3}));for(let h of i?[-.33,0,.33]:[-.3,.3]){let u=Zn(.014,.022,.036,{r:.003});u.translate(.118,0,0),u.rotateZ(h),e.add("caliper",u)}for(let h of i?[-.23,.23]:[0]){let u=Math.cos(h)*.094,f=Math.sin(h)*.094;e.add("trim",De([[0,.002],[.0105,.002],[.0125,8e-4],[.0135,-.004]].reverse(),{at:[u,f,.0245],segs:24})),e.add("dark",De([[.0082,.0024],[.0092,.0028],[.0102,.0024]].reverse(),{at:[u,f,.0245],segs:24}))}for(let h of[-.4,.4])e.add("trim",Ue(.005,.052,{at:[Math.cos(h)*.112,Math.sin(h)*.112,0],segs:6}));let c=e.build(t);return c.position.z=Lp,c.rotation.z=Math.PI+.42,c}function ph(i,t,e,{r:n=.024,turns:r=7,wire:s=.0046,reservoir:o=!0,resSide:a=1}={}){let l=new Pe,c=J(...i),h=J(...t),u=c.distanceTo(h),f=new me,d=u*.2,g=u*.8,v=r*22,m=[];for(let p=0;p<=v;p++){let b=p/v,S=b*r*Ne;m.push(J(Math.cos(S)*n,d+(g-d)*b,Math.sin(S)*n))}l.add("spring",$t(m,s,{segs:v,radial:7})),l.add("trim",Ue(.0075,u*.94,{axis:"y",at:[0,u/2,0],segs:14})),l.add("reservoir",Ue(n*.62,u*.36,{axis:"y",at:[0,g-u*.12,0],segs:22})),l.add("reservoir",Ue(n*1.24,.008,{axis:"y",at:[0,d-.002,0],segs:26}),Ue(n*1.24,.01,{axis:"y",at:[0,g+.004,0],segs:26}));for(let p of[0,u])l.add("dark",Ue(.013,.026,{axis:"z",at:[0,p,0],segs:18}));if(o){let p=-n*1.95*a;l.add("reservoir",Ue(.0145,u*.42,{axis:"y",at:[p,g-u*.13,.004],segs:22,bevel:.004})),l.add("trim",Ue(.015,.006,{axis:"y",at:[p,g-u*.13,.004],segs:22})),l.add("reservoir",Zn(Math.abs(p),.016,.018,{at:[p/2,u*.9,.002]}))}return l.build(e,{group:f}),f.position.copy(h),f.quaternion.setFromUnitVectors(J(0,1,0),c.clone().sub(h).normalize()),f}function Np(i,t){let e=new Pe;return e.add("metal",$t([J(.392,.93,0),J(.448,.735,0),J(.5,.585,0),J(.58,.518,0)],.022,{segs:14,radial:16})),e.add("metal",$t([J(.576,.525,0),J(.588,.478,.052),J(.602,.41,.103),J(.618,.315,.108),J(.628,.262,.106)],[.022,.022,.018,.016,.015],{segs:30,radial:14})),e.add("metal",Cn([[.618,.25,.018,.018,.012,2.4,2.4,.104],[.69,t+.01,.014,.014,.01,2.4,2.4,.104],[.75+.004,t,.02,.02,.012,2.2,2.2,.104]],{along:14,around:18,cap:.014})),e.add("trim",Ue(.011,.034,{at:[.75,t,.106],segs:6}),Ue(.012,.03,{at:[.62,.25,.106],segs:18})),e.add("dark",$t([J(.655,.235,.098),J(.64,.3,.128),J(.612,.4,.126),J(.586,.49,.05),J(.56,.54,.012)],.0042,{segs:34,radial:7})),e.build(i)}function Fp(i,t){let e=new Pe,n=t;e.add("metal",Cn([[-.76,n-.004,.05,.05,.03,2.6,2.6,-.106],[-.66,n,.078,.076,.04,2.4,2.4,-.11],[-.52,n+.012,.062,.06,.042,2.8,2.8,-.112],[-.38,n+.024,.076,.072,.042,2.6,2.6,-.112],[-.3,n+.03,.05,.05,.034,2.6,2.6,-.106]],{along:34,around:30,cap:.018})),e.add("plastic",De([[0,-.01],[.04,-.01],[.052,-.004],[.056,.004]],{at:[-.38,n+.024,-.15],segs:32}));for(let s=0;s<5;s++)e.add("metal",Ue(.0048,.012,{at:[-.74+s*.1,n-.048+s%2*.004,-.145],segs:6}));for(let s=0;s<7;s++)e.add("metal",Zn(.007,.104,.12,{at:[-.345+s*.016,.29,.02],r:.003}));e.add("plastic",Cn([[-.4,.285,.055,.075,.095,4,4],[-.22,.285,.045,.06,.08,4,4]],{along:6,around:22,cap:.014})),e.add("metal",Ue(.018,.21,{at:[-.66,n,0],segs:18}),Ue(.044,.026,{at:[-.66,n,.064],segs:26}));let r=[];for(let s=0;s<=22;s++){let o=1.75+s/22*1.45,a=[];for(let l=0;l<=10;l++){let c=l/10*Math.PI;a.push(J(-.66+Math.cos(o)*(t+.006+.014*Math.sin(c)),t+Math.sin(o)*(t+.006+.014*Math.sin(c)),.068*Math.cos(c)))}r.push(a)}return e.add("plastic",cn(r,{flip:!0}),cn(r)),e.build(i)}function Pn(i,t,e,n,r=!1){let s=De(i,{axis:"y",segs:t,sharp:r}),o=J(...e),a=J(...n);return s.applyQuaternion(new Fn().setFromUnitVectors(J(0,1,0),a.clone().sub(o).normalize())),s.translate(o.x,o.y,o.z),s}var Op={stock:[-1.005,.312,.178],akrapovic:[-1.052,.392,.19],polini:[-1.06,.42,.186],ti:[-1.08,.408,.19]};function Bp(i,t){let e=new Pe,n=i==="ti"?"ti":i==="polini"?"dark":"trim",r=[J(-.3,.215,.055),J(-.37,.165,.105),J(-.47,.175,.15),J(-.56,.222,.172),J(-.63,.252,.178)];if(e.add(n,$t(r,i==="polini"?[.016,.018,.024,.032]:[.015,.016,.017,.018],{segs:40,radial:16})),e.add("metal",Zn(.022,.1,.01,{at:[-.7,.262,.112],r:.004,rot:[0,0,.2]})),i==="stock"){let s=[-.6,.238,.178],o=[-.985,.306,.178];e.add("plastic",Pn([[0,0],[.034,.004],[.052,.024],[.056,.06],[.056,.3],[.05,.345],[.03,.368],[0,.372]],40,s,o)),e.add("trim",Pn([[.0575,.1],[.0605,.106],[.0605,.27],[.0575,.276]],40,s,o)),e.add("trim",Pn([[.013,.365],[.0145,.372],[.0145,.412],[.011,.412],[.01,.372]],20,s,o))}else if(i==="akrapovic"){let s=[-.61,.246,.18],o=[-1.045,.39,.19];e.add("ti",Pn([[.018,0],[.024,.012],[.05,.066]],6,s,o,!0)),e.add("carbon",Pn([[.05,.066],[.06,.076],[.066,.35],[.064,.358]],6,s,o,!0)),e.add("dark",Pn([[.0645,.352],[.0665,.356],[.06,.432],[.03,.452],[.026,.44],[.024,.4],[0,.4]],6,s,o,!0)),e.add("ti",Pn([[.066,.214],[.069,.216],[.0692,.234],[.066,.236]],6,s,o,!0)),e.add("metal",Zn(.012,.075,.018,{at:[-.812,.392,.176],r:.003,rot:[0,0,-.2]}))}else if(i==="polini"){let s=[-.61,.246,.178],o=[-1.05,.416,.186];e.add("dark",Pn([[.03,0],[.05,.05],[.06,.11],[.056,.17],[.034,.218],[.024,.236]],30,s,o)),e.add("blue",Pn([[.024,.236],[.04,.244],[.0425,.252],[.0425,.42],[.04,.428]],34,s,o)),e.add("trim",Pn([[.0425,.42],[.0445,.424],[.043,.448],[.024,.462],[.022,.452],[.02,.42],[0,.42]],34,s,o)),e.add("trim",Pn([[.0425,.3],[.045,.302],[.045,.316],[.0425,.318]],34,s,o))}else{let s=[-.61,.246,.18],o=[-1.05,.398,.19];e.add("ti",Pn([[.018,0],[.026,.02],[.048,.08],[.056,.1],[.0565,.37],[.052,.384]],44,s,o)),e.add("dark",Pn([[.052,.384],[.048,.396],[.04,.398],[.034,.38],[0,.36]],44,s,o)),e.add("ti",Pn([[.03,.36],[.032,.366],[.032,.49],[.028,.49],[.027,.38]],30,s,o));for(let a of[.112,.352])e.add("trim",Pn([[.0565,a],[.0588,a+.002],[.0588,a+.01],[.0565,a+.012]],44,s,o))}return e.build(t)}function kp(i){let t=new Pe;for(let e of[-1,1]){let n=J(.312,1.022,e*.236),r=J(.292,1.018,e*.362),s=Array.from({length:27},(o,a)=>a%2?.0202:.018);t.add("grip",$t([n.clone().lerp(r,.1),r],s,{segs:52,radial:16})),t.add("trim",$t([n,n.clone().lerp(r,.12)],.0195,{segs:6,radial:18})),t.add("trim",tn(.019,.019,.012,[r.x-.001,r.y,r.z+e*.004],18)),t.add("lever",$t([J(.334,1.014,e*.222),J(.372,1.008,e*.25),J(.378,1.002,e*.305),J(.362,.998,e*.352)],[.0085,.0068,.0058,.005],{segs:30,radial:10,flat:1.5})),t.add("lever",tn(.0095,.0095,.0095,[.361,.998,e*.354],14)),t.add("lever",Ue(.012,.018,{axis:"y",at:[.335,1.014,e*.222],segs:18})),t.add("dark",$t([J(.35,1.008,e*.214),J(.4,.99,e*.15),J(.396,.955,e*.06)],.0036,{segs:20,radial:6}))}return t.build(i)}function zp(i,t){let e=new Pe,n=(r,s,o,a,l)=>{for(let[c,h]of[[i==="hex_ti"?"ti":i==="round_chrome"?"trim":"dark",r],["mirror",s]])h.rotateY(l*a),h.translate(o[0],o[1],l*o[2]),e.add(c,h)};for(let r of[-1,1])if(i==="round_chrome")e.add("trim",$t([J(.338,1.045,r*.165),J(.362,1.12,r*.2),J(.352,1.205,r*.262),J(.338,1.245,r*.29)],.0052,{segs:30,radial:9})),n(De([[0,.03],[.03,.026],[.052,.012],[.06,-.004],[.057,-.01]].reverse(),{axis:"x",segs:40}),De([[.056,-.0085],[0,-.0085]].reverse(),{axis:"x",segs:40}),[.332,1.272,.3],.16,r);else if(i==="horn_black"){e.add("dark",$t([J(.338,1.045,r*.18),J(.356,1.095,r*.225),J(.35,1.125,r*.272)],[.0095,.0075,.007],{segs:22,radial:10,flat:1.4}));let s=()=>{let c=new An;return c.moveTo(-.052,-.022),c.quadraticCurveTo(.02,-.04,.078,-.006),c.quadraticCurveTo(.088,.018,.06,.028),c.quadraticCurveTo(0,.036,-.046,.022),c.quadraticCurveTo(-.062,0,-.052,-.022),c},o=(r>0,-Math.PI/2),a=ei(s(),.018,{bevel:.006,bevelSegments:3}),l=ei(s(),.002,{bevel:0});l.scale(.9,.86,1);for(let c of[a,l])r<0&&c.rotateY(Math.PI),c.rotateY(o);l.translate(-.0105,0,0),n(a,l,[.346,1.142,.318],.14,r)}else i==="bar_end"?(e.add("trim",Ue(.0145,.022,{at:[.289,1.017,r*.376],segs:20})),e.add("trim",$t([J(.288,1.018,r*.378),J(.3,1.052,r*.392),J(.304,1.078,r*.392)],.006,{segs:16,radial:9})),n(De([[0,.016],[.036,.014],[.046,.006],[.047,-.006],[.043,-.008]].reverse(),{axis:"x",segs:40}),De([[.043,-.006],[0,-.006]].reverse(),{axis:"x",segs:40}),[.3,1.118,.392],.1,r)):(e.add("ti",$t([J(.338,1.045,r*.175),J(.36,1.125,r*.225),J(.345,1.19,r*.285)],.0062,{segs:24,radial:6})),n(De([[0,.02],[.044,.016],[.06,.002],[.06,-.008],[.054,-.01]].reverse(),{axis:"x",segs:6,sharp:!0}),De([[.054,-.0085],[0,-.0085]].reverse(),{axis:"x",segs:6}),[.336,1.222,.305],.14,r));return e.build(t)}function Hp(i,t){let e=i?.42:.22,n=new Pe,r=(a,l)=>{let c=(i?.215:.172)*(1-.3*Math.pow(l,3.2)),h=e*l*(1-.1*Math.pow(Math.abs(a),3)*l);return J(.476-l*e*.42+l*l*e*.1-(.095+.02*l)*Math.pow(Math.abs(a),2),1.088+h,c*a)},s=[];for(let a=0;a<=20;a++)s.push(Array.from({length:27},(l,c)=>r(c/13-1,a/20)));n.add(i?"clear":"smoke",cn(s));let o=[];for(let a=0;a<=20;a++)o.push(r(1,a/20));for(let a=1;a<20;a++)o.push(r(1-a/10,1));for(let a=20;a>=0;a--)o.push(r(-1,a/20));for(let a=1;a<20;a++)o.push(r(-1+a/10,0));n.add(i?"trim":"dark",$t(o,.0034,{segs:150,radial:7,closed:!0}));for(let a of[-1,1]){n.add("trim",$t([J(.392,1.075,a*.076),J(.425,1.115,a*.088),r(a*.52,i?.2:.34)],.0052,{segs:14,radial:9}));let l=r(a*.52,i?.2:.34);n.add("trim",Ue(.0095,.01,{axis:"x",at:[l.x+.002,l.y,l.z],segs:18}))}return n.build(t)}function Vp(i){let t=new Pe;for(let e of[-1,1])t.add("trim",$t([J(.452,.3,e*.17),J(.53,.268,e*.212),J(.59,.33,e*.226),J(.578,.43,e*.222),J(.52,.5,e*.208),J(.448,.52,e*.186)],.0095,{segs:50,radial:11})),t.add("trim",$t([J(.575,.33,e*.226),J(.52,.392,e*.216),J(.455,.405,e*.186)],.0072,{segs:20,radial:9})),t.add("trim",$t([J(-.19,.25,e*.165),J(-.205,.3,e*.262),J(-.26,.395,e*.3),J(-.44,.43,e*.304),J(-.6,.415,e*.292),J(-.7,.352,e*.262),J(-.7,.3,e*.17)],.0095,{segs:60,radial:11}));return t.build(i)}function Gp(i){let t=new Pe,e=.812,n=[J(-.8,e,.085),J(-.95,e+.006,.112),J(-1.075,e+.012,.096),J(-1.1,e+.014,0),J(-1.075,e+.012,-.096),J(-.95,e+.006,-.112),J(-.8,e,-.085),J(-.785,e-.002,0)];t.add("trim",$t(n,.008,{segs:80,radial:10,closed:!0}));for(let r of[-.055,-.018,.018,.055])t.add("trim",$t([J(-.79,e,r),J(-.94,e+.007,r),J(-1.092,e+.013,r)],.005,{segs:12,radial:8}));for(let r of[-1,1])t.add("trim",$t([J(-1,e+.008,r*.108),J(-.965,.735,r*.098),J(-.885,.655,r*.082)],.0072,{segs:18,radial:9})),t.add("trim",$t([J(-.81,e,r*.085),J(-.79,.77,r*.082),J(-.775,.735,r*.078)],.0072,{segs:12,radial:9}));return t.build(i)}var vn={x:-1.075,y0:.82,y1:1.56,w:.52,h:.34};function Wp(i){let t=new Pe;return t.add("trim",$t([J(vn.x,vn.y0,.094),J(vn.x,vn.y1,.094)],.0065,{segs:6,radial:12})),t.add("trim",tn(.013,.016,.013,[vn.x,vn.y1+.016,.094],18)),t.add("trim",Ue(.013,.05,{axis:"y",at:[vn.x,vn.y0+.02,.094]})),t.build(i)}function Xp(i){let t=new Pe,e=[-.945,.945,0];t.add("leather",Zn(.25,.232,.36,{at:e,r:.03}));for(let n of[-.014,.034])t.add("leatherDark",Zn(.254,.008,.364,{at:[e[0],e[1]+n,0],r:.003}));for(let n of[-.105,.105]){t.add("leatherDark",Zn(.258,.24,.03,{at:[e[0],e[1],n],r:.032}));for(let r of[-1,1])t.add("brass",Zn(.012,.034,.038,{at:[e[0]+r*.13,e[1]+.02,n],r:.004}))}t.add("leatherDark",$t([J(e[0]-.02,1.062,-.055),J(e[0]-.02,1.094,-.03),J(e[0]-.02,1.094,.03),J(e[0]-.02,1.062,.055)],.0085,{segs:24,radial:9}));for(let n of[-1,1])for(let r of[-1,1])for(let s of[-1,1])t.add("brass",tn(.018,.018,.018,[e[0]+n*.112,e[1]+r*.103,s*.168],10));return t.build(i)}function qp(i){let t=new Pe,e=.828,n=1.01,r=(a,l,c=0)=>{let u=Math.cos(a),f=Math.sin(a),d=(.105+.022*l+c)*Math.sign(u)*Math.pow(Math.abs(u),.4),g=(.135+.026*l+c)*Math.sign(f)*Math.pow(Math.abs(f),.4);return J(-.945+d,e+(n-e)*l,g)},s=[];for(let a=0;a<=30;a++)s.push(Array.from({length:129},(l,c)=>r(c/128*Ne,a/30,.004*Math.sin(c/128*Ne*32+Math.floor(a/2)%2*Math.PI)*(a%2?1:.2))));t.add("wicker",cn(s,{flip:!1}),cn(s,{flip:!0}));for(let a of[0,1])t.add("wicker",$t(Array.from({length:48},(l,c)=>r(c/48*Ne,a)),.0085,{segs:110,radial:8,closed:!0}));t.add("leaf",tn(.105,.05,.135,[-.945,.975,0],20));let o=[[-.94,1.115,.075,.35,.5],[-.9,1.15,-.03,.9,-.1],[-1.01,1.095,-.075,-.3,-.6],[-.985,1.165,.03,-.5,.15],[-.88,1.085,.02,1.2,.2]];for(let[a,l,c,h,u]of o){let f=J(h,1,u).normalize(),d=new Fn().setFromUnitVectors(J(0,1,0),f),g=(v,m)=>{m.applyQuaternion(d),m.translate(a,l,c),t.add(v,m)};g("seed",De([[.022,0],[.02,.006],[.01,.01],[0,.011]],{axis:"y",segs:20}));for(let v=0;v<26;v++){let m=v%2,p=tn(.017,.0022,.0066,[.032+m*.003,.001-m*.003,0],8);p.rotateZ(m?-.1:.16),p.rotateY(v/26*Ne),g("petal",p)}t.add("leaf",$t([J(-.945+(a+.945)*.4,.95,c*.4),J(a,l-.05,c),J(a,l,c)],.0036,{segs:10,radial:6}))}for(let a=0;a<9;a++){let l=a*2.4,c=tn(.04,.003,.018,[.035,0,0],10);c.rotateZ(.45),c.rotateY(l),c.translate(-.945+Math.cos(l)*.05,1.02+a%3*.012,-Math.sin(l)*.07),t.add("leaf",c)}return t.build(i)}var mi=["#e5232b","#ff8a1f","#ffd91a","#12964b","#2050c8","#7a2a94"];function Je(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Xe(i,{srgb:t=!0,repeat:e=null,aniso:n=4}={}){let r=new ea(i);return t&&(r.colorSpace=mn),r.anisotropy=n,e&&(r.wrapS=r.wrapT=Bs,r.repeat.set(...e)),r}function $p(){let i=new Ki(new Uint8Array([255,255,255,255]),1,1);return i.colorSpace=mn,i.needsUpdate=!0,i}var Q2=[[1.1,.64],[.62,.628],[.44,.56],[.3,.4],[.14,.262],[-.02,.236],[-.2,.3],[-.42,.424],[-.66,.56],[-.86,.668],[-1.1,.78]];function Yp(i,t,e=2048){let n=e,r=e/2,[s,o]=Je(n,r),a=h=>(h-or[0])/(or[1]-or[0])*n,l=h=>r-(h-us[0])/(us[1]-us[0])*r,c=n/(or[1]-or[0]);if(t==="fade"){let h=o.createLinearGradient(a(.7),l(.95),a(-.95),l(.35)),u=i.colors;u.forEach((f,d)=>h.addColorStop(d/(u.length-1),f)),o.fillStyle=h,o.fillRect(0,0,n,r)}else o.fillStyle=i.base,o.fillRect(0,0,n,r);if(t==="stripe"){let u=new Ei(Q2.map(([g,v])=>new N(g,v,0))).getSpacedPoints(160),f=i.stripes,d=.132/f.length;o.lineJoin="round",f.forEach((g,v)=>{let m=(v-(f.length-1)/2)*d;o.beginPath(),u.forEach((p,b)=>{let S=u[Math.max(0,b-1)],w=u[Math.min(u.length-1,b+1)],P=w.x-S.x,E=w.y-S.y,M=Math.hypot(P,E)||1,A=a(p.x+E/M*-m),x=l(p.y+P/M*m);b?o.lineTo(A,x):o.moveTo(A,x)}),o.strokeStyle=g,o.lineWidth=d*c*1.03,o.stroke()})}return Xe(s,{aniso:8})}function Zp(){let[i,t]=Je(256,64),e=t.createLinearGradient(0,0,0,64);return[["#d9c9a4",0],["#e0a94a",.24],["#c0568e",.44],["#7a4fd0",.58],["#3a7fe0",.74],["#5cc7dc",.88],["#d8dfe4",1]].forEach(([n,r])=>e.addColorStop(r,n)),t.fillStyle=e,t.fillRect(0,0,256,64),Xe(i)}function Jp(){let[i,t]=Je(64,64);t.fillStyle="#15161a",t.fillRect(0,0,64,64);for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=(n+e)%4<2,s=r?t.createLinearGradient(n*16,0,n*16+16,0):t.createLinearGradient(0,e*16,0,e*16+16);s.addColorStop(0,"#1c1d22"),s.addColorStop(.5,r?"#4a4c55":"#34363d"),s.addColorStop(1,"#1c1d22"),t.fillStyle=s,t.fillRect(n*16,e*16,16,16)}return Xe(i,{repeat:[14,10]})}function mh(i){let[e,n]=Je(256,256),r=256/2;n.fillStyle="#fbf6ea",n.beginPath(),n.arc(r,r,r,0,Math.PI*2),n.fill(),n.fillStyle="#231a2c",n.textAlign="center",n.textBaseline="middle";for(let o=0;o<=24;o++){let a=Math.PI*.75+o/24*Math.PI*1.5,l=o%4===0;n.strokeStyle=o>=20?"#e5232b":"#231a2c",n.lineWidth=l?5:2.5,n.beginPath(),n.moveTo(r+Math.cos(a)*r*(l?.76:.83),r+Math.sin(a)*r*(l?.76:.83)),n.lineTo(r+Math.cos(a)*r*.92,r+Math.sin(a)*r*.92),n.stroke(),l&&(n.font=`600 22px ${i}`,n.fillText(String(o*5),r+Math.cos(a)*r*.56,r+Math.sin(a)*r*.56))}let s=Math.PI*.75;return n.strokeStyle="#e5232b",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(r,r),n.lineTo(r+Math.cos(s)*r*.74,r+Math.sin(s)*r*.74),n.stroke(),n.fillStyle="#231a2c",n.beginPath(),n.arc(r,r,13,0,Math.PI*2),n.fill(),Xe(e)}function Ef(i,t,e){let[n,r]=Je(1024,256);r.clearRect(0,0,1024,256);let s=168;r.font=`${s}px ${e}`;let o=r.measureText(i).width;return o>940&&(s*=940/o),r.font=`${s}px ${e}`,r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#ffffff",r.lineWidth=34,r.strokeText(i,512,134),r.fillStyle=t.ink,r.fillText(i,512,134),Xe(n)}function gh(i){let[t,e]=Je(512,224);return e.font=`176px ${i}`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffffff",e.fillText("Pride",256,120),Xe(t)}function Kp(i){let[t,e]=Je(512,256);e.fillStyle="#fdfdfb",e.beginPath(),e.roundRect?e.roundRect(0,0,512,256,26):e.rect(0,0,512,256),e.fill(),mi.forEach((o,a)=>{e.fillStyle=o,e.fillRect(34+a*74,210,74,18)}),e.strokeStyle="#1b1620",e.lineWidth=9,e.beginPath(),e.roundRect?e.roundRect(13,13,486,230,18):e.rect(13,13,486,230),e.stroke();let n=118,r='"DIN Alternate", "Roboto Condensed", "Arial Narrow", "Helvetica Neue", Arial, sans-serif';e.font=`700 ${n}px ${r}`;let s=e.measureText(i).width;return s>430&&(n*=430/s),e.font=`700 ${n}px ${r}`,e.fillStyle="#1b1620",e.textAlign="center",e.textBaseline="middle",e.fillText(i||"PRIDE-946",256,116),Xe(t)}function jp(){let[i,t]=Je(256,192);return mi.forEach((e,n)=>{t.fillStyle=e,t.fillRect(0,n*32,256,32)}),Xe(i)}function Qp(){let[i,t]=Je(512,256),e=(r,s,o,a,l)=>{t.save(),t.translate(r,s),t.scale(o,a);let c=t.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,`rgba(0,0,0,${l})`),c.addColorStop(.45,`rgba(0,0,0,${l*.52})`),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(-1,-1,2,2),t.restore()},n=r=>256+r/2.8*512;return e(n(0),128,200,84,.42),e(n(-.1),128,130,50,.38),e(n(-.66),128,46,22,.85),e(n(.72),128,42,20,.85),Xe(i)}function xh(){let[i,t]=Je(128,128),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.16,"rgba(255,255,255,0.62)"),e.addColorStop(.42,"rgba(255,255,255,0.16)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Xe(i)}function tm(i){let t=$p(),e=Zp(),n=s=>new be(s),r={paint:new Bn({map:t,roughness:.34,metalness:0,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1,side:Wn}),trim:n({map:t,color:"#eef1f4",metalness:1,roughness:.09,envMapIntensity:1.15}),metal:n({color:"#a3a7ad",metalness:.92,roughness:.42}),rubber:n({color:"#17171a",roughness:.88}),plastic:n({color:"#1d1d21",roughness:.58,side:Me}),dark:n({color:"#141417",roughness:.34,metalness:.3}),seat:n({color:"#8b4e2b",roughness:.56}),seatDark:n({color:"#5b321c",roughness:.5}),piping:n({color:"#f4ead8",roughness:.5}),rim:n({map:t,color:"#cfd4da",metalness:.95,roughness:.24}),rimLip:n({color:"#f1f4f7",metalness:1,roughness:.1}),wall:n({color:"#f7f4ec",roughness:.62}),disc:n({color:"#c9ced4",metalness:1,roughness:.3,side:Me}),discInner:n({color:"#e2ab2e",metalness:.95,roughness:.26,side:Me}),caliper:new Bn({map:t,color:"#d81e28",metalness:.25,roughness:.32,clearcoat:1,clearcoatRoughness:.08}),spring:n({color:"#ffc81e",metalness:.15,roughness:.3}),reservoir:n({color:"#d99a22",metalness:1,roughness:.22}),lever:n({color:"#d2242f",metalness:.9,roughness:.24}),grip:n({color:"#1b1b1f",roughness:.74}),mirror:n({color:"#dfe8f0",metalness:1,roughness:.02,envMapIntensity:1.3}),ti:n({map:e,metalness:1,roughness:.2,envMapIntensity:1.25}),carbon:new Bn({map:Jp(),metalness:.35,roughness:.42,clearcoat:1,clearcoatRoughness:.06}),blue:n({color:"#1f7fd6",metalness:.9,roughness:.24}),reflector:n({color:"#ffffff",metalness:1,roughness:.14,envMapIntensity:1.4}),lamp:new ze({color:"#fff6da"}),glass:new Bn({color:"#ffffff",transparent:!0,opacity:.16,roughness:.02,metalness:0,clearcoat:1,clearcoatRoughness:.02,depthWrite:!1}),tailLens:new Bn({color:"#c3101c",emissive:"#ff1a28",emissiveIntensity:.55,roughness:.18,clearcoat:1,clearcoatRoughness:.05}),amber:new Bn({color:"#ff9414",emissive:"#ff8a00",emissiveIntensity:.22,roughness:.18,clearcoat:1,clearcoatRoughness:.05}),dial:new ze({map:mh(i.ui)}),badge:n({map:gh(i.display),color:"#f2f5f8",metalness:1,roughness:.16,transparent:!0,depthWrite:!1,envMapIntensity:1.3}),sticker:n({map:t,roughness:.4,transparent:!0,depthWrite:!1}),plate:n({map:t,roughness:.42}),smoke:new Bn({color:"#1b2230",transparent:!0,opacity:.62,roughness:.04,clearcoat:1,side:Me,depthWrite:!1}),clear:new Bn({color:"#d9ecf7",transparent:!0,opacity:.24,roughness:.03,clearcoat:1,side:Me,depthWrite:!1}),leather:n({color:"#8d4a26",roughness:.52}),leatherDark:n({color:"#4f2915",roughness:.5}),brass:n({color:"#e0b25a",metalness:1,roughness:.24}),wicker:n({color:"#c08a4a",roughness:.82}),leaf:n({color:"#3f7a38",roughness:.7}),petal:n({color:"#ffc30f",roughness:.6}),seed:n({color:"#4a2a12",roughness:.9})};for(let[s,o]of Object.entries(r))o.name=s;return{M:r,white:t,ti:e}}var em=J(.392,.93,0),tb=J(.392-.58,.93-.518,0).normalize();function vh(i,{high:t=!0}={}){let{M:e,white:n,ti:r}=tm(i),s=new me,o=new me;s.add(o);let a=new me;a.position.copy(em);let l=new me;l.position.copy(em).negate(),a.add(l),o.add(a);let c=new Set(["head","controls","mirrors","windshield","fender","forkShock","wheelF","disc","caliper"]),h={};for(let U of Object.keys(ki)){let tt=new me;tt.userData.part=U,tt.userData.travel=J(...ki[U].explode),tt.userData.pop=0,h[U]=tt,(c.has(U)?l:o).add(tt)}let u=new me,f=new me,d=new me,g=new me;h.wheelF.add(u),h.wheelR.add(f),h.disc.add(d),h.caliper.add(g);let v=new Map;function m(U,tt,ct){let ht=`${U.uuid}/${tt}`,vt=v.get(ht);!vt&&tt!=="none"&&(vt=ct(),v.set(ht,vt),U.add(vt));for(let Ut of U.children)Ut.userData.variant!==void 0&&(Ut.visible=!1);vt&&(vt.userData.variant=tt,vt.visible=!0)}let p={},b=(U,tt)=>{let ct=`${tt}`;return p[ct]||(p[ct]=new me,U.add(p[ct])),p[ct]};h.controls.add(kp(e));let S=Vp(e);h.crashbar.add(S);let w=Gp(e);h.rack.add(w);let P=new Xt(new He(.2,.1),e.plate);P.rotation.y=-Math.PI/2,P.rotation.x=0;let E=new me;E.add(P),E.rotation.z=-.3,h.tail.add(E);let M=new He(vn.w,vn.h,26,8);M.attributes.position.setUsage(nr);let A=jp(),x=new Xt(M,new be({map:A,emissive:"#ffffff",emissiveMap:A,emissiveIntensity:.38,color:"#c4c4c4",side:Me,roughness:.72}));x.position.set(vn.x-vn.w/2-.006,vn.y1-vn.h/2-.02,.094),x.castShadow=!0;let y=M.attributes.position.array.slice(),T=new ze({color:"#ff4d8d"}),L=new me;for(let U of[-1,1]){let tt=new Xt(new Tn(.52,.01,.012),T);tt.position.set(.06,.176,U*.108),L.add(tt)}h.floor.add(L);let D=new Map,B=(U,tt)=>{let ct=`${U.id}/${tt}`;if(!D.has(ct)){if(D.size>5){let[ht,vt]=D.entries().next().value;vt.dispose(),D.delete(ht)}D.set(ct,Yp(U,tt,t?2048:1024))}return D.get(ct)},V=null,W=null,H=null,k=.228;function lt(U,tt,ct){return U.map=ct,tt&&tt.dispose(),ct}function mt(U,tt=1){for(let ct of U)h[ct].userData.pop=Math.max(h[ct].userData.pop,tt)}function wt(U,{animate:tt=!0}={}){let ct=H||{},ht=K=>ct[K]!==U[K],vt=Object.keys(U).filter(ht);if(!vt.length)return vt;let Ut=La[U.model];k=Ut.wheel.r;let yt=`${Ut.wheel.r}/${Ut.wheel.tyre}`,Q=[];if(ht("model")){let K=`body/${U.model}`;v.has(K)||v.set(K,Ip(U.model,e));let rt=v.get(K);for(let[Ot,Tt]of Object.entries(rt))m(b(h[Ot],`body-${Ot}`),U.model,()=>Tt);let[xt,pt]=rt.tail.userData.plateAt;E.position.set(xt-.01,pt,0),u.position.set(.75,k,0),f.position.set(-.66,k,0),d.position.set(.75,k,0),g.position.set(.75,k,0),m(b(u,"tyreF"),yt,()=>Sf(Ut.wheel,e)),m(b(f,"tyreR"),yt,()=>Sf(Ut.wheel,e)),m(b(h.forkShock,"fork"),yt,()=>Np(e,k)),m(b(h.engine,"engine"),yt,()=>Fp(e,k)),Q.push(...Object.keys(h))}if((ht("model")||ht("rim"))&&(m(b(u,"rimF"),`${yt}/${U.rim}`,()=>wf(U.rim,Ut.wheel,e)),m(b(f,"rimR"),`${yt}/${U.rim}`,()=>wf(U.rim,Ut.wheel,e)),e.rim.map=U.rim==="rainbow"?r:n,e.rim.color.set({silver:"#d3d8de",black:"#1c1c21",rainbow:"#ffffff"}[U.rim]),e.rim.roughness=U.rim==="black"?.32:.2,e.rimLip.color.set(U.rim==="black"?"#c9ced5":"#f1f4f7"),ht("model")||Q.push("wheelF","wheelR")),ht("disc")&&(m(b(d,"disc"),U.disc,()=>Dp(U.disc,e)),e.discInner.color.set({stock:"#7d828a",goldwave:"#e2ab2e",drilled:"#2f8fe0"}[U.disc]),Q.push("disc")),ht("caliper")){let K=ne(Fi,U.caliper),rt=U.caliper!=="stock";m(b(g,"caliper"),rt?"radial":"stock",()=>Up(rt,e)),e.caliper.map=K.ti?r:n,e.caliper.color.set({stock:"#a9aeb6",brembo_red:"#d81e28",brembo_gold:"#d9a021",cnc_rainbow:"#ffffff"}[U.caliper]),e.caliper.metalness=K.ti?1:U.caliper==="brembo_gold"?.75:.25,Q.push("caliper")}if(ht("model")||ht("shock")){let K=ne(Oi,U.shock),rt=U.shock!=="stock";m(b(h.forkShock,"shockF"),`${rt}`,()=>ph([.612,.48,.132],[.716,.255,.132],e,{r:.021,reservoir:rt})),m(b(h.engine,"shockL"),`${rt}`,()=>ph([-.8,.5,-.108],[-.7,.245,-.124],e,{reservoir:rt,resSide:-1})),m(b(h.engine,"shockR"),U.model==="gts"?`${rt}`:"none",()=>ph([-.8,.5,.108],[-.7,.245,.112],e,{reservoir:rt,resSide:-1})),e.spring.color.set({stock:"#232327",ohlins:"#ffc51a",rpm:"#e01c5a",ti:"#25c3d8"}[U.shock]),e.reservoir.color.set({stock:"#6f757e",ohlins:"#d99a22",rpm:"#8a35d6",ti:"#a46be8"}[U.shock]),ht("shock")&&K&&Q.push("forkShock")}if(ht("exhaust")&&(m(b(h.exhaust,"exhaust"),U.exhaust,()=>Bp(U.exhaust,e)),Q.push("exhaust")),ht("tire")&&e.wall.color.set({white:"#f8f5ee",black:"#1b1b1e",neon:"#ff3f86"}[U.tire]),ht("mirror")&&(m(b(h.mirrors,"mirror"),U.mirror,()=>zp(U.mirror,e)),Q.push("mirrors")),ht("trim")){let K=ne(Hr,U.trim);e.trim.map=K.ti?r:n,e.trim.color.set({chrome:"#eef1f4",black:"#202026",titanium:"#ffffff",gold:"#eebb52"}[U.trim]),e.trim.roughness=U.trim==="black"?.28:.09}if(ht("grip")){let K=ne(Vr,U.grip);e.lever.color.set({stock:"#c6cbd2",redgold:"#d2242f",purple:"#a65cf0"}[U.grip]||K.lever),e.grip.color.set({stock:"#1b1b1f",redgold:"#c9962a",purple:"#e2508f"}[U.grip]||K.grip),Q.push("controls")}if(ht("windshield")&&(m(b(h.windshield,"screen"),U.windshield,()=>Hp(U.windshield==="tall",e)),Q.push("windshield")),ht("rack")&&(w.visible=U.rack!=="none",m(b(h.rack,"load"),U.rack,()=>{if(U.rack==="case")return Xp(e);if(U.rack==="basket")return qp(e);let K=Wp(e);return K.add(x),K}),Q.push("rack")),ht("crashbar")&&(S.visible=U.crashbar,Q.push("crashbar")),ht("saddle")){e.seat.color.set(U.saddle);let K=new Rt(U.saddle),rt=K.r*.3+K.g*.6+K.b*.1;e.piping.color.set(rt>.45?"#8a5a3a":"#f4ead8"),e.seatDark.color.copy(K).multiplyScalar(.45),H&&Q.push("seat")}let I=ne(Ve,U.livery);if(ht("livery")||ht("graphic")){e.paint.map=B(I,U.graphic);let K=!!I.iridescent;e.paint.iridescence>0!==K&&(e.paint.needsUpdate=!0),e.paint.iridescence=K?1:0,e.paint.iridescenceIOR=1.8,e.paint.iridescenceThicknessRange=[220,520];let rt=new Rt(I.base);e.badge.color.set(rt.r*.3+rt.g*.6+rt.b*.1>.55&&U.graphic!=="fade"?"#5b5f68":"#f4f6f8")}if(ht("finish")||ht("livery")){let K=!!I.iridescent,rt={gloss:[.36,0,1,.03],matte:[.62,0,0,.5],pearl:[.34,.55,1,.05]}[U.finish];e.paint.roughness=K?Math.min(rt[0],.3):rt[0],e.paint.metalness=K&&U.finish!=="matte"?.62:rt[1],e.paint.clearcoat>0!=rt[2]>0&&(e.paint.needsUpdate=!0),e.paint.clearcoat=rt[2],e.paint.clearcoatRoughness=rt[3]}return(ht("sticker")||ht("livery"))&&(W=lt(e.sticker,W,Ef(U.sticker,I,i.display))),ht("plate")&&(V=lt(e.plate,V,Kp(U.plate))),ht("headlight")&&e.lamp.color.set(U.headlight?"#fff6da":"#8f8d92"),ht("underglow")&&(L.visible=U.underglow!=="off",U.underglow!=="off"&&U.underglow!=="rainbow"&&T.color.set(U.underglow)),tt&&H&&mt(Q,ht("model")?.55:1),H={...U},vt}let qt=J(0,0,0);function zt(U,tt){let ct=!1;for(let ht of Object.values(h)){let vt=ht.userData;vt.pop>0&&(vt.pop=Math.max(0,vt.pop-tt*2.4),ct=!0);let Ut=U+vt.pop*vt.pop*(3-2*vt.pop)*.34*(1-U);ht.position.copy(qt.copy(vt.travel).multiplyScalar(Ut))}return ct}let Yt=M.attributes.position,j=M.attributes.normal;function z(U,tt=0){let ct=.034+tt*.018,ht=4.6+tt*9;for(let vt=0;vt<Yt.count;vt++){let Ut=y[vt*3],yt=y[vt*3+1],Q=vn.w/2-Ut,I=Math.min(1,Q/.16),K=Q*13.5-U*ht+yt*2.4,rt=Math.sin(K)*ct*I*(.6+Q),xt=Math.cos(K)*ct*I*(.6+Q)*13.5;Yt.setXYZ(vt,Ut+Q*Q*.05,yt-Q*Q*(.2-tt*.16),rt);let pt=Math.hypot(xt,1);j.setXYZ(vt,xt/pt,0,1/pt)}Yt.needsUpdate=!0,j.needsUpdate=!0}return z(0),{root:s,lean:o,parts:h,M:e,glowMat:T,strips:L,applyState:wt,place:zt,pop:mt,waveFlag:z,hasFlag:()=>!!H&&H.rack==="flag",getWheelRadius:()=>k,spinWheels(U){u.rotation.z=f.rotation.z=d.rotation.z=-U},setSteer(U){a.quaternion.setFromAxisAngle(tb,U)},exhaustTip:()=>Op[H?H.exhaust:"akrapovic"],lampAt:()=>{let U=La[H?H.model:"sprint"].nacelle,tt=U[U.length-1];return[tt[0]+.03,tt[1],0]},refreshFonts(){H&&(W=lt(e.sticker,W,Ef(H.sticker,ne(Ve,H.livery),i.display)),e.badge.map.dispose(),e.badge.map=gh(i.display),e.dial.map.dispose(),e.dial.map=mh(i.ui))}}}function nm(){let i=document.createElement("a");return!!(i.relList&&i.relList.supports&&i.relList.supports("ar"))}var eb=i=>i&&i.isDataTexture;function nb(i){let t={color:i.color?i.color.clone():new Rt("#ffffff"),roughness:i.roughness??.6,metalness:i.metalness??0,map:i.map&&!eb(i.map)?i.map:null,side:i.side};i.isMeshBasicMaterial&&(t.emissive=t.color.clone(),t.map&&t.emissive.set("#000000")),i.emissiveMap?t.color.set("#ffffff"):i.emissive&&i.emissiveIntensity&&(t.emissive=i.emissive.clone().multiplyScalar(i.emissiveIntensity));let e=new be(t);return i.transparent&&(e.transparent=!0,e.opacity=i.opacity),e.side===Me&&(e.side=Wn),e}var ib=i=>i.transparent&&i.map;function rb(i){i.root.updateMatrixWorld(!0);let t=i.lean.matrixWorld.clone().invert(),e=new Map,n=s=>{if(s.visible){if(s.isMesh&&!s.material.isShaderMaterial&&!ib(s.material)){let o=e.get(s.material)||[],a=s.geometry.clone();if(a.applyMatrix4(new fe().multiplyMatrices(t,s.matrixWorld)),s.material.side===Me){let l=a.clone(),c=l.index.array.slice();for(let u=0;u<c.length;u+=3){let f=c[u];c[u]=c[u+1],c[u+1]=f}l.setIndex(new he(c,1));let h=l.attributes.normal;for(let u=0;u<h.array.length;u++)h.array[u]*=-1;o.push(l)}o.push(a),e.set(s.material,o)}for(let o of s.children)n(o)}};for(let s of Object.values(i.parts))n(s);let r=new Ji;for(let[s,o]of e){let a=new Xt(xn(o),nb(s));a.name=s.name||"part",r.add(a)}return r}async function Tf(i,t){let e=Rp(),n;try{Pa(.5),n=vh(t,{high:!1}),n.applyState(i,{animate:!1})}finally{Pa(e)}let r=rb(n),s=await new fh().parseAsync(r,{quickLookCompatible:!0,maxTextureSize:1024});for(let o of[r,n.root])o.traverse(a=>{a.isMesh&&a.geometry.dispose()});return new Blob([s],{type:"model/vnd.usdz+zip"})}var Da=null,yh=null,Ar=!1,Af=new Map;function Rf(i){Ar=!!i,Ar&&bh(.05)}var Cf=()=>Ar;function Ua(){if(typeof window>"u")return null;let i=window.AudioContext||window.webkitAudioContext;return i?(Da||(Da=new i),Da.state==="suspended"&&Da.resume().catch(()=>{}),Da):null}function sm(i){if(yh&&yh.sampleRate===i.sampleRate)return yh;let t=Math.floor(i.sampleRate*1.2),e=i.createBuffer(1,t,i.sampleRate),n=e.getChannelData(0);for(let r=0;r<t;r++)n[r]=Math.random()*2-1;return yh=e,e}function ds(){Ar||Ua()}function Rr(i="tap"){if(!(typeof navigator>"u"||typeof navigator.vibrate!="function"))try{i==="rev"?navigator.vibrate([18,22,32,18,45]):i==="heavy"?navigator.vibrate(24):navigator.vibrate(8)}catch{}}function ps(){if(Ar)return;let i=Ua();if(!i)return;let t=i.currentTime;for(let[e,n,r]of[[1850,.03,.03],[610,.045,.05]]){let s=i.createOscillator(),o=i.createGain();s.type="triangle",s.frequency.setValueAtTime(e,t),s.frequency.exponentialRampToValueAtTime(e*.55,t+r),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n,t+.003),o.gain.exponentialRampToValueAtTime(1e-4,t+r),s.connect(o).connect(i.destination),s.start(t),s.stop(t+r+.01)}}var im=[0,2,4,7,9,12,14,16,19,21];function om(i){if(Ar)return;let t=Ua();if(!t)return;let e=t.currentTime,n=523.25*Math.pow(2,im[i%im.length]/12);for(let[r,s]of[[1,.11],[2,.045],[3.01,.018]]){let o=t.createOscillator(),a=t.createGain();o.frequency.value=n*r,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.006),a.gain.exponentialRampToValueAtTime(1e-4,e+.55/r),o.connect(a).connect(t.destination),o.start(e),o.stop(e+.6)}}var _h={stock:{thump:72,body:190,rasp:.1,decay:34,low:[420,1300],drive:1.2,gain:.62,pops:0},akrapovic:{thump:58,body:148,rasp:.22,decay:26,low:[620,2300],drive:2,gain:.78,pops:1},polini:{thump:84,body:262,rasp:.34,decay:38,low:[900,3600],drive:2.6,gain:.66,pops:2},ti:{thump:70,body:226,rasp:.42,decay:32,low:[1e3,4600],drive:3,gain:.7,pops:5}},sb=13;function ob(i,t){let e=`${t}@${i.sampleRate}`;if(Af.has(e))return Af.get(e);let n=_h[t]||_h.akrapovic,r=i.sampleRate,s=Math.round(r/sb),o=12,a=s*o,l=i.createBuffer(1,a,r),c=l.getChannelData(0),h=7,u=()=>(h=h*16807%2147483647,h/2147483647);for(let d=0;d<o;d++){let g=d*s+Math.round((u()-.5)*s*.035),v=.82+u()*.18,m=Math.round(s*1.7),p=0;for(let b=0;b<m;b++){let S=b/r,w=Math.exp(-S*n.decay)*Math.min(1,b/(r*.0012));p+=(u()*2-1-p)*.45;let P=Math.sin(rm*n.thump*S*(1+.5*Math.exp(-S*60)))*.72+Math.sin(rm*n.body*S)*.34*Math.exp(-S*22)+p*n.rasp*2.4*Math.exp(-S*46),E=((g+b)%a+a)%a;c[E]+=P*w*v}}let f=0;for(let d=0;d<a;d++)f=Math.max(f,Math.abs(c[d]));for(let d=0;d<a;d++)c[d]*=.9/f;return Af.set(e,l),l}var rm=Math.PI*2;function ab(i){let t=new Float32Array(1024);for(let e=0;e<1024;e++){let n=e/511.5-1;t[e]=Math.tanh(n*i)/Math.tanh(i)}return t}function am(i,t,e){let n=_h[t]||_h.akrapovic,r=i.createBufferSource();r.buffer=ob(i,t),r.loop=!0;let s=i.createWaveShaper();s.curve=ab(n.drive);let o=i.createBiquadFilter();o.type="peaking",o.frequency.value=n.body*1.4,o.Q.value=1.1,o.gain.value=5;let a=i.createBiquadFilter();a.type="peaking",a.frequency.value=880,a.Q.value=.7,a.gain.value=8;let l=i.createBiquadFilter();l.type="highpass",l.frequency.value=38;let c=i.createBiquadFilter();c.type="lowpass",c.frequency.value=n.low[0],c.Q.value=.8;let h=i.createGain();return h.gain.value=0,r.connect(s).connect(o).connect(a).connect(l).connect(c).connect(h).connect(e),{p:n,src:r,lp:c,gain:h}}function lb(i,t,e,n){let r=i.createBufferSource();r.buffer=sm(i);let s=i.createBiquadFilter();s.type="bandpass",s.frequency.value=180+Math.random()*420,s.Q.value=.9;let o=i.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(n,e+.003),o.gain.exponentialRampToValueAtTime(1e-4,e+.07+Math.random()*.05),r.connect(s).connect(o).connect(t),r.start(e,Math.random()*.8,.14)}function cb(i,t,e,n){let r=am(i,e,t),{p:s}=r,o=r.src.playbackRate,a=n+.42,l=n+1.75;o.setValueAtTime(1,n),o.exponentialRampToValueAtTime(4.6,a),o.linearRampToValueAtTime(4.9,a+.1),o.exponentialRampToValueAtTime(1.15,l-.25),r.lp.frequency.setValueAtTime(s.low[0],n),r.lp.frequency.exponentialRampToValueAtTime(s.low[1],a),r.lp.frequency.exponentialRampToValueAtTime(s.low[0],l-.2),r.gain.gain.setValueAtTime(1e-4,n),r.gain.gain.linearRampToValueAtTime(.42*s.gain,n+.05),r.gain.gain.linearRampToValueAtTime(.62*s.gain,a),r.gain.gain.linearRampToValueAtTime(.34*s.gain,l-.35),r.gain.gain.linearRampToValueAtTime(1e-4,l),r.src.start(n),r.src.stop(l+.05);for(let c=0;c<s.pops;c++)lb(i,t,a+.22+c*(.09+Math.random()*.07),.42-c*.05);return l}function Pf(i="akrapovic"){if(Rr("rev"),Ar)return;let t=Ua();t&&cb(t,t.destination,i,t.currentTime+.01)}var uo=null;function lm(i){if(Ar)return;let t=Ua();if(!t)return;bh(.05);let e=am(t,i,t.destination),n=t.createBufferSource();n.buffer=sm(t),n.loop=!0;let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=500,r.Q.value=.5;let s=t.createGain();s.gain.value=0,n.connect(r).connect(s).connect(t.destination),e.src.start(),n.start(),e.gain.gain.setTargetAtTime(.26*e.p.gain,t.currentTime,.12),uo={ctx:t,v:e,wind:n,wf:r,wg:s}}function cm(i,t,e){if(!uo)return;let{ctx:n,v:r,wf:s,wg:o}=uo,a=n.currentTime;r.src.playbackRate.setTargetAtTime(.75+i*4.1,a,.05),r.lp.frequency.setTargetAtTime(r.p.low[0]+(r.p.low[1]-r.p.low[0])*(i*.55+t*.35),a,.07),r.gain.gain.setTargetAtTime((.24+t*.16+i*.08)*r.p.gain,a,.08),s.frequency.setTargetAtTime(380+e*900,a,.2),o.gain.setTargetAtTime(e*e*.1,a,.2)}function bh(i=.35){if(!uo)return;let{ctx:t,v:e,wind:n,wg:r}=uo;uo=null;let s=t.currentTime;e.gain.gain.setTargetAtTime(0,s,i/3),r.gain.setTargetAtTime(0,s,i/3),e.src.stop(s+i+.1),n.stop(s+i+.1)}var{PARTS:If,findById:hb}=il,Cr=i=>document.getElementById(i);function ub(i,t){let e=If[i];if(!e.list)return"";let n=hb(il[e.list],t[e.key]);return n.short||n.label}function hm(i){let t=Cr("callouts"),e=Cr("callLines"),n=new Map,r={};function s(a){let l=n.get(a);if(!l){let c=document.createElement("button");c.type="button",c.className="callout",c.innerHTML="<b></b><span></span>",c.addEventListener("click",()=>i(a)),t.append(c);let h=document.createElementNS("http://www.w3.org/2000/svg","polyline"),u=document.createElementNS("http://www.w3.org/2000/svg","circle");u.setAttribute("r","3.5"),e.append(h,u),l={el:c,line:h,dot:u,w:0,h:0},n.set(a,l)}return l}return{setState(a){r={};for(let l of Object.keys(If))r[l]=ub(l,a);for(let[l,c]of n)o(l,c)},update(a,l){if(!a){t.style.display=e.style.display="none";return}t.style.display=e.style.display="",t.style.opacity=e.style.opacity=String(l.k);let c=l.w<700,h=c?a.filter(v=>!["disc","shield"].includes(v.id)):a;for(let[v,m]of n){let p=h.some(b=>b.id===v);m.el.style.display=m.line.style.display=m.dot.style.display=p?"":"none"}let u=h.reduce((v,m)=>v+m.x,0)/h.length,f={L:[],R:[]};for(let v of[...h].sort((m,p)=>m.x-p.x))(v.x<u?f.L:f.R).push(v);let d=c?122:158,g=l.h-(c?40:60);for(let v of["L","R"]){let m=f[v].sort((P,E)=>P.y-E.y);for(let P of m){let E=s(P.id);E.w||o(P.id,E),P.n=E}let p=c?8:12,b=d;for(let P of m)P.ty=Math.max(b,P.y-P.n.h/2),b=P.ty+P.n.h+p;let S=g;for(let P of[...m].reverse())P.ty=Math.min(P.ty,S-P.n.h),S=P.ty-p;let w=c?8:Math.max(36,l.w*.13);for(let P of m){let{el:E,line:M,dot:A,w:x,h:y}=P.n,T=v==="L"?w:l.w-w-x;E.style.transform=`translate(${T.toFixed(1)}px, ${P.ty.toFixed(1)}px)`;let L=v==="L"?T+x:T,D=P.ty+y/2,B=v==="L"?Math.min(L+14,P.x):Math.max(L-14,P.x);M.setAttribute("points",`${L},${D} ${B},${D} ${P.x.toFixed(1)},${P.y.toFixed(1)}`),A.setAttribute("cx",P.x.toFixed(1)),A.setAttribute("cy",P.y.toFixed(1))}}}};function o(a,l){l.el.firstChild.textContent=If[a].label,l.el.lastChild.textContent=r[a]||"",l.el.style.display="";let c=l.el.getBoundingClientRect();l.w=c.width,l.h=c.height}}function um(){let t=Cr("spTicks"),e="";for(let u=0;u<=140;u+=5){let f=(u/140*270-225)*(Math.PI/180),d=u%20===0,g=p=>`${(100+Math.cos(f)*p).toFixed(1)}" y#="${(100+Math.sin(f)*p).toFixed(1)}`,[v,m]=[g(d?70:76),g(84)];e+=`<line class="${d?"major":""}${u>=110?" hot":""}" x1="${v.replace("y#","y1")}" x2="${m.replace("y#","y2")}"/>`,d&&u>0&&u<140&&(e+=`<text x="${(100+Math.cos(f)*55).toFixed(1)}" y="${(100+Math.sin(f)*55).toFixed(1)}">${u}</text>`)}t.innerHTML=e;let n=Cr("spNeedle"),r=Cr("rideSpeed"),s=Cr("rideDist"),o=Cr("rideHearts"),a=document.querySelector(".ride-score"),l=Cr("rideTip"),c="",h="";return{reset(u){o.textContent="0",l.textContent=u,l.classList.remove("gone")},hideTip(){l.classList.add("gone")},heart(u){o.textContent=String(u),a.classList.remove("bump"),a.offsetWidth,a.classList.add("bump")},update(u){let f=String(Math.round(u.speed));f!==c&&(c=f,r.textContent=f),n.style.transform=`rotate(${Math.min(140,u.speed)/140*270-135}deg)`;let d=Lf(u.dist);d!==h&&(h=d,s.textContent=d)}}}var Lf=i=>i<1e3?`${Math.floor(i/10)*10} m`:`${(i/1e3).toFixed(2)} km`;var Oe=(i,t=20,e=1.9)=>`<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,fm='<path d="M11 5 6.5 9H3v6h3.5L11 19z"/>',dm=Oe(`${fm}<path d="M15.3 8.7a4.7 4.7 0 0 1 0 6.6"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>`),pm=Oe(`${fm}<path d="m22 9.5-5 5m0-5 5 5"/>`),yw=Oe('<path d="M3 21V9.5L12 4l9 5.5V21"/><path d="M7 21v-8h10v8M7 17h10"/>'),_w=Oe('<path d="M21 18.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V9a1.5 1.5 0 0 1 1.5-1.5H8L9.8 5h4.4L16 7.5h3.5A1.5 1.5 0 0 1 21 9z"/><circle cx="12" cy="13.3" r="3.6"/>'),bw=Oe('<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.6v2.6M20.5 14v0M20.5 17.4v3.1h-3.4M14 20.5v0"/>'),Mw=Oe('<circle cx="6" cy="17" r="3"/><circle cx="18.2" cy="17" r="3"/><path d="M9 17h4.6l1.8-9.5M12.6 5.2h3l3 8.9M3.2 12.2c1.6-1.7 5.4-1.9 7.6.3"/>'),Sw=Oe('<path d="M12 9.2 16 11.5 12 13.8 8 11.5z"/><path d="M12 2.5v3.2m0 0L10.4 4m1.6 1.7L13.6 4M12 21.5v-4m0 0-1.6 1.7m1.6-1.7 1.6 1.7M3.4 16.2l3.2-1.8M20.6 16.2l-3.2-1.8M3.4 7.2l3.2 1.8M20.6 7.2l-3.2 1.8"/>'),ww=Oe('<path d="M4.2 17.5a8.7 8.7 0 1 1 15.6 0"/><path d="m12 13.5 4-4.6"/><circle cx="12" cy="13.5" r="1.4" fill="currentColor" stroke="none"/>'),Ew=Oe('<path d="M16 3.5h4.5V8M4 20 20.3 3.7M20.5 16v4.5H16M15 15l5.4 5.4M4 4l5 5"/>'),Tw=Oe('<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="12" r="3.2"/>'),Aw=Oe('<rect x="3" y="6" width="12.5" height="12" rx="2"/><path d="m15.5 10.6 5.5-3v8.8l-5.5-3z"/>'),Rw=Oe('<path d="m12 3.5 7.4 4.2v8.6L12 20.5l-7.4-4.2V7.7z"/><path d="M4.8 7.8 12 12l7.2-4.2M12 12v8.3"/>'),Cw=Oe('<path d="M18 6 6 18M6 6l12 12"/>',18,2.2),Pw=Oe('<path d="m5 12.5 4.6 4.6L19.5 7"/>',14,3),Iw=Oe('<path d="M12 15V3.5m0 0L8 7.3m4-3.8 4 3.8"/><path d="M5 11.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7.5"/>'),Lw=Oe('<path d="M12 3.5V15m0 0 4-3.8M12 15l-4-3.8"/><path d="M4.5 18.5v0A1.9 1.9 0 0 0 6.4 20.4h11.2a1.9 1.9 0 0 0 1.9-1.9"/>'),Dw=Oe('<path d="M10 13.6a4.6 4.6 0 0 0 7 .5l2.6-2.6a4.6 4.6 0 0 0-6.5-6.5l-1.5 1.5"/><path d="M14 10.4a4.6 4.6 0 0 0-7-.5l-2.6 2.6a4.6 4.6 0 0 0 6.5 6.5l1.5-1.5"/>'),Uw=Oe('<path d="M3.5 12a8.5 8.5 0 1 0 2.7-6.2"/><path d="M3.5 3.8v4.6h4.6"/>'),Nw=Oe('<path d="M6 3.5h12v17l-6-4.2-6 4.2z"/>'),mm=Oe('<path d="M4 6.5h16M9.5 6.5V4h5v2.5M6.3 6.5l.9 14h9.6l.9-14M10 10.5v6M14 10.5v6"/>',18),Fw=Oe('<path d="M20.5 12a8.5 3.6 0 1 1-3.4-2.9"/><path d="m20.6 6.2-3.2 3 3.6 1.6"/>'),Ow=Oe('<path d="m14.5 5-7 7 7 7"/>',28,2.6),Bw=Oe('<path d="m9.5 5 7 7-7 7"/>',28,2.6);var fb={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function fo(i){return String(i).replace(/[&<>"']/g,t=>fb[t])}function gm(i){return i.length?i.map(t=>`<div class="bd-row"><span>${t.category}　${t.label}</span><strong>+${yi(t.price)}</strong></div>`).join(""):'<div class="bd-empty">目前是原廠配置，沒有加價項目。</div>'}function xm(i){let t=42/i.stripes.length,e=i.stripes.map((n,r)=>`${n} ${(29+r*t).toFixed(1)}% ${(29+(r+1)*t).toFixed(1)}%`).join(",");return`linear-gradient(118deg,${i.base} 29%,${e},${i.base} 71%)`}var po=function(i,t){let r=i,s=Na[t],o=null,a=0,l=null,c=[],h={},u=function(M,A){a=r*4+17,o=(function(x){let y=new Array(x);for(let T=0;T<x;T+=1){y[T]=new Array(x);for(let L=0;L<x;L+=1)y[T][L]=null}return y})(a),f(0,0),f(a-7,0),f(0,a-7),v(),g(),p(M,A),r>=7&&m(M),l==null&&(l=w(r,s,c)),b(l,A)},f=function(M,A){for(let x=-1;x<=7;x+=1)if(!(M+x<=-1||a<=M+x))for(let y=-1;y<=7;y+=1)A+y<=-1||a<=A+y||(0<=x&&x<=6&&(y==0||y==6)||0<=y&&y<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=y&&y<=4?o[M+x][A+y]=!0:o[M+x][A+y]=!1)},d=function(){let M=0,A=0;for(let x=0;x<8;x+=1){u(!0,x);let y=Ir.getLostPoint(h);(x==0||M>y)&&(M=y,A=x)}return A},g=function(){for(let M=8;M<a-8;M+=1)o[M][6]==null&&(o[M][6]=M%2==0);for(let M=8;M<a-8;M+=1)o[6][M]==null&&(o[6][M]=M%2==0)},v=function(){let M=Ir.getPatternPosition(r);for(let A=0;A<M.length;A+=1)for(let x=0;x<M.length;x+=1){let y=M[A],T=M[x];if(o[y][T]==null)for(let L=-2;L<=2;L+=1)for(let D=-2;D<=2;D+=1)L==-2||L==2||D==-2||D==2||L==0&&D==0?o[y+L][T+D]=!0:o[y+L][T+D]=!1}},m=function(M){let A=Ir.getBCHTypeNumber(r);for(let x=0;x<18;x+=1){let y=!M&&(A>>x&1)==1;o[Math.floor(x/3)][x%3+a-8-3]=y}for(let x=0;x<18;x+=1){let y=!M&&(A>>x&1)==1;o[x%3+a-8-3][Math.floor(x/3)]=y}},p=function(M,A){let x=s<<3|A,y=Ir.getBCHTypeInfo(x);for(let T=0;T<15;T+=1){let L=!M&&(y>>T&1)==1;T<6?o[T][8]=L:T<8?o[T+1][8]=L:o[a-15+T][8]=L}for(let T=0;T<15;T+=1){let L=!M&&(y>>T&1)==1;T<8?o[8][a-T-1]=L:T<9?o[8][15-T-1+1]=L:o[8][15-T-1]=L}o[a-8][8]=!M},b=function(M,A){let x=-1,y=a-1,T=7,L=0,D=Ir.getMaskFunction(A);for(let B=a-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let V=0;V<2;V+=1)if(o[y][B-V]==null){let W=!1;L<M.length&&(W=(M[L]>>>T&1)==1),D(y,B-V)&&(W=!W),o[y][B-V]=W,T-=1,T==-1&&(L+=1,T=7)}if(y+=x,y<0||a<=y){y-=x,x=-x;break}}},S=function(M,A){let x=0,y=0,T=0,L=new Array(A.length),D=new Array(A.length);for(let H=0;H<A.length;H+=1){let k=A[H].dataCount,lt=A[H].totalCount-k;y=Math.max(y,k),T=Math.max(T,lt),L[H]=new Array(k);for(let zt=0;zt<L[H].length;zt+=1)L[H][zt]=255&M.getBuffer()[zt+x];x+=k;let mt=Ir.getErrorCorrectPolynomial(lt),qt=Fa(L[H],mt.getLength()-1).mod(mt);D[H]=new Array(mt.getLength()-1);for(let zt=0;zt<D[H].length;zt+=1){let Yt=zt+qt.getLength()-D[H].length;D[H][zt]=Yt>=0?qt.getAt(Yt):0}}let B=0;for(let H=0;H<A.length;H+=1)B+=A[H].totalCount;let V=new Array(B),W=0;for(let H=0;H<y;H+=1)for(let k=0;k<A.length;k+=1)H<L[k].length&&(V[W]=L[k][H],W+=1);for(let H=0;H<T;H+=1)for(let k=0;k<A.length;k+=1)H<D[k].length&&(V[W]=D[k][H],W+=1);return V},w=function(M,A,x){let y=vm.getRSBlocks(M,A),T=ym();for(let D=0;D<x.length;D+=1){let B=x[D];T.put(B.getMode(),4),T.put(B.getLength(),Ir.getLengthInBits(B.getMode(),M)),B.write(T)}let L=0;for(let D=0;D<y.length;D+=1)L+=y[D].dataCount;if(T.getLengthInBits()>L*8)throw"code length overflow. ("+T.getLengthInBits()+">"+L*8+")";for(T.getLengthInBits()+4<=L*8&&T.put(0,4);T.getLengthInBits()%8!=0;)T.putBit(!1);for(;!(T.getLengthInBits()>=L*8||(T.put(236,8),T.getLengthInBits()>=L*8));)T.put(17,8);return S(T,y)};h.addData=function(M,A){A=A||"Byte";let x=null;switch(A){case"Numeric":x=db(M);break;case"Alphanumeric":x=pb(M);break;case"Byte":x=mb(M);break;case"Kanji":x=gb(M);break;default:throw"mode:"+A}c.push(x),l=null},h.isDark=function(M,A){if(M<0||a<=M||A<0||a<=A)throw M+","+A;return o[M][A]},h.getModuleCount=function(){return a},h.make=function(){if(r<1){let M=1;for(;M<40;M++){let A=vm.getRSBlocks(M,s),x=ym();for(let T=0;T<c.length;T++){let L=c[T];x.put(L.getMode(),4),x.put(L.getLength(),Ir.getLengthInBits(L.getMode(),M)),L.write(x)}let y=0;for(let T=0;T<A.length;T++)y+=A[T].dataCount;if(x.getLengthInBits()<=y*8)break}r=M}u(!1,d())},h.createTableTag=function(M,A){M=M||2,A=typeof A>"u"?M*4:A;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+A+"px;",x+='">',x+="<tbody>";for(let y=0;y<h.getModuleCount();y+=1){x+="<tr>";for(let T=0;T<h.getModuleCount();T+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+M+"px;",x+=" height: "+M+"px;",x+=" background-color: ",x+=h.isDark(y,T)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(M,A,x,y){let T={};typeof arguments[0]=="object"&&(T=arguments[0],M=T.cellSize,A=T.margin,x=T.alt,y=T.title),M=M||2,A=typeof A>"u"?M*4:A,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,y=typeof y=="string"?{text:y}:y||{},y.text=y.text||null,y.id=y.text?y.id||"qrcode-title":null;let L=h.getModuleCount()*M+A*2,D,B,V,W,H="",k;for(k="l"+M+",0 0,"+M+" -"+M+",0 0,-"+M+"z ",H+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',H+=T.scalable?"":' width="'+L+'px" height="'+L+'px"',H+=' viewBox="0 0 '+L+" "+L+'" ',H+=' preserveAspectRatio="xMinYMin meet"',H+=y.text||x.text?' role="img" aria-labelledby="'+P([y.id,x.id].join(" ").trim())+'"':"",H+=">",H+=y.text?'<title id="'+P(y.id)+'">'+P(y.text)+"</title>":"",H+=x.text?'<description id="'+P(x.id)+'">'+P(x.text)+"</description>":"",H+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',H+='<path d="',V=0;V<h.getModuleCount();V+=1)for(W=V*M+A,D=0;D<h.getModuleCount();D+=1)h.isDark(V,D)&&(B=D*M+A,H+="M"+B+","+W+k);return H+='" stroke="transparent" fill="black"/>',H+="</svg>",H},h.createDataURL=function(M,A){M=M||2,A=typeof A>"u"?M*4:A;let x=h.getModuleCount()*M+A*2,y=A,T=x-A;return _b(x,x,function(L,D){if(y<=L&&L<T&&y<=D&&D<T){let B=Math.floor((L-y)/M),V=Math.floor((D-y)/M);return h.isDark(V,B)?0:1}else return 1})},h.createImgTag=function(M,A,x){M=M||2,A=typeof A>"u"?M*4:A;let y=h.getModuleCount()*M+A*2,T="";return T+="<img",T+=' src="',T+=h.createDataURL(M,A),T+='"',T+=' width="',T+=y,T+='"',T+=' height="',T+=y,T+='"',x&&(T+=' alt="',T+=P(x),T+='"'),T+="/>",T};let P=function(M){let A="";for(let x=0;x<M.length;x+=1){let y=M.charAt(x);switch(y){case"<":A+="&lt;";break;case">":A+="&gt;";break;case"&":A+="&amp;";break;case'"':A+="&quot;";break;default:A+=y;break}}return A},E=function(M){M=typeof M>"u"?2:M;let x=h.getModuleCount()*1+M*2,y=M,T=x-M,L,D,B,V,W,H={"██":"█","█ ":"▀"," █":"▄","  ":" "},k={"██":"▀","█ ":"▀"," █":" ","  ":" "},lt="";for(L=0;L<x;L+=2){for(B=Math.floor((L-y)/1),V=Math.floor((L+1-y)/1),D=0;D<x;D+=1)W="█",y<=D&&D<T&&y<=L&&L<T&&h.isDark(B,Math.floor((D-y)/1))&&(W=" "),y<=D&&D<T&&y<=L+1&&L+1<T&&h.isDark(V,Math.floor((D-y)/1))?W+=" ":W+="█",lt+=M<1&&L+1>=T?k[W]:H[W];lt+=`
`}return x%2&&M>0?lt.substring(0,lt.length-x-1)+Array(x+1).join("▀"):lt.substring(0,lt.length-1)};return h.createASCII=function(M,A){if(M=M||1,M<2)return E(A);M-=1,A=typeof A>"u"?M*2:A;let x=h.getModuleCount()*M+A*2,y=A,T=x-A,L,D,B,V,W=Array(M+1).join("██"),H=Array(M+1).join("  "),k="",lt="";for(L=0;L<x;L+=1){for(B=Math.floor((L-y)/M),lt="",D=0;D<x;D+=1)V=1,y<=D&&D<T&&y<=L&&L<T&&h.isDark(B,Math.floor((D-y)/M))&&(V=0),lt+=V?W:H;for(B=0;B<M;B+=1)k+=lt+`
`}return k.substring(0,k.length-1)},h.renderTo2dContext=function(M,A){A=A||2;let x=h.getModuleCount();for(let y=0;y<x;y++)for(let T=0;T<x;T++)M.fillStyle=h.isDark(y,T)?"black":"white",M.fillRect(T*A,y*A,A,A)},h};po.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};po.createStringToBytes=function(i,t){let e=(function(){let r=vb(i),s=function(){let l=r.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=r.read();if(l==-1)break;let c=s(),h=s(),u=s(),f=String.fromCharCode(l<<8|c),d=h<<8|u;a[f]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(r){let s=[];for(let o=0;o<r.length;o+=1){let a=r.charCodeAt(o);if(a<128)s.push(a);else{let l=e[r.charAt(o)];typeof l=="number"?(l&255)==l?s.push(l):(s.push(l>>>8),s.push(l&255)):s.push(n)}}return s}};var yn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Na={L:1,M:0,Q:3,H:2},Pr={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ir=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,r={},s=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return r.getBCHTypeInfo=function(o){let a=o<<10;for(;s(a)-s(t)>=0;)a^=t<<s(a)-s(t);return(o<<10|a)^n},r.getBCHTypeNumber=function(o){let a=o<<12;for(;s(a)-s(e)>=0;)a^=e<<s(a)-s(e);return o<<12|a},r.getPatternPosition=function(o){return i[o-1]},r.getMaskFunction=function(o){switch(o){case Pr.PATTERN000:return function(a,l){return(a+l)%2==0};case Pr.PATTERN001:return function(a,l){return a%2==0};case Pr.PATTERN010:return function(a,l){return l%3==0};case Pr.PATTERN011:return function(a,l){return(a+l)%3==0};case Pr.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Pr.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Pr.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Pr.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},r.getErrorCorrectPolynomial=function(o){let a=Fa([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Fa([1,Lr.gexp(l)],0));return a},r.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case yn.MODE_NUMBER:return 10;case yn.MODE_ALPHA_NUM:return 9;case yn.MODE_8BIT_BYTE:return 8;case yn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case yn.MODE_NUMBER:return 12;case yn.MODE_ALPHA_NUM:return 11;case yn.MODE_8BIT_BYTE:return 16;case yn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case yn.MODE_NUMBER:return 14;case yn.MODE_ALPHA_NUM:return 13;case yn.MODE_8BIT_BYTE:return 16;case yn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},r.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1){let d=0,g=o.isDark(u,f);for(let v=-1;v<=1;v+=1)if(!(u+v<0||a<=u+v))for(let m=-1;m<=1;m+=1)f+m<0||a<=f+m||v==0&&m==0||g==o.isDark(u+v,f+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let f=0;f<a-1;f+=1){let d=0;o.isDark(u,f)&&(d+=1),o.isDark(u+1,f)&&(d+=1),o.isDark(u,f+1)&&(d+=1),o.isDark(u+1,f+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(u,f)&&!o.isDark(u,f+1)&&o.isDark(u,f+2)&&o.isDark(u,f+3)&&o.isDark(u,f+4)&&!o.isDark(u,f+5)&&o.isDark(u,f+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let f=0;f<a-6;f+=1)o.isDark(f,u)&&!o.isDark(f+1,u)&&o.isDark(f+2,u)&&o.isDark(f+3,u)&&o.isDark(f+4,u)&&!o.isDark(f+5,u)&&o.isDark(f+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let f=0;f<a;f+=1)o.isDark(f,u)&&(c+=1);let h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},r})(),Lr=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Fa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let r=0;for(;r<i.length&&i[r]==0;)r+=1;let s=new Array(i.length-r+t);for(let o=0;o<i.length-r;o+=1)s[o]=i[o+r];return s})(),n={};return n.getAt=function(r){return e[r]},n.getLength=function(){return e.length},n.multiply=function(r){let s=new Array(n.getLength()+r.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<r.getLength();a+=1)s[o+a]^=Lr.gexp(Lr.glog(n.getAt(o))+Lr.glog(r.getAt(a)));return Fa(s,0)},n.mod=function(r){if(n.getLength()-r.getLength()<0)return n;let s=Lr.glog(n.getAt(0))-Lr.glog(r.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<r.getLength();a+=1)o[a]^=Lr.gexp(Lr.glog(r.getAt(a))+s);return Fa(o,0).mod(r)},n},vm=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(r,s){let o={};return o.totalCount=r,o.dataCount=s,o},e={},n=function(r,s){switch(s){case Na.L:return i[(r-1)*4+0];case Na.M:return i[(r-1)*4+1];case Na.Q:return i[(r-1)*4+2];case Na.H:return i[(r-1)*4+3];default:return}};return e.getRSBlocks=function(r,s){let o=n(r,s);if(typeof o>"u")throw"bad rs block @ typeNumber:"+r+"/errorCorrectionLevel:"+s;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let h=o[c*3+0],u=o[c*3+1],f=o[c*3+2];for(let d=0;d<h;d+=1)l.push(t(u,f))}return l},e})(),ym=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let r=Math.floor(n/8);return(i[r]>>>7-n%8&1)==1},e.put=function(n,r){for(let s=0;s<r;s+=1)e.putBit((n>>>r-s-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let r=Math.floor(t/8);i.length<=r&&i.push(0),n&&(i[r]|=128>>>t%8),t+=1},e},db=function(i){let t=yn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(r(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(r(a.substring(l,l+1)),4):a.length-l==2&&o.put(r(a.substring(l,l+2)),7))};let r=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+s(o.charAt(l));return a},s=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},pb=function(i){let t=yn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(s){return e.length},n.write=function(s){let o=e,a=0;for(;a+1<o.length;)s.put(r(o.charAt(a))*45+r(o.charAt(a+1)),11),a+=2;a<o.length&&s.put(r(o.charAt(a)),6)};let r=function(s){if("0"<=s&&s<="9")return s.charCodeAt(0)-48;if("A"<=s&&s<="Z")return s.charCodeAt(0)-65+10;switch(s){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+s}};return n},mb=function(i){let t=yn.MODE_8BIT_BYTE,e=i,n=po.stringToBytes(i),r={};return r.getMode=function(){return t},r.getLength=function(s){return n.length},r.write=function(s){for(let o=0;o<n.length;o+=1)s.put(n[o],8)},r},gb=function(i){let t=yn.MODE_KANJI,e=i,n=po.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("友",38726);let r=n(i),s={};return s.getMode=function(){return t},s.getLength=function(o){return~~(r.length/2)},s.write=function(o){let a=r,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},s},_m=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,r){n=n||0,r=r||e.length;for(let s=0;s<r;s+=1)t.writeByte(e[s+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},xb=function(){let i=0,t=0,e=0,n="",r={},s=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return r.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)s(i>>>t-6),t-=6},r.flush=function(){if(t>0&&(s(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},r.toString=function(){return n},r},vb=function(i){let t=i,e=0,n=0,r=0,s={};s.read=function(){for(;r<8;){if(e>=t.length){if(r==0)return-1;throw"unexpected end of file./"+r}let l=t.charAt(e);if(e+=1,l=="=")return r=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),r+=6}let a=n>>>r-8&255;return r-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return s},yb=function(i,t){let e=i,n=t,r=new Array(i*t),s={};s.setPixel=function(c,h,u){r[h*e+c]=u},s.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,u=a(h);c.writeByte(h);let f=0;for(;u.length-f>255;)c.writeByte(255),c.writeBytes(u,f,255),f+=255;c.writeByte(u.length-f),c.writeBytes(u,f,u.length-f),c.writeByte(0),c.writeString(";")};let o=function(c){let h=c,u=0,f=0,d={};return d.write=function(g,v){if(g>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(g<<u|f)),v-=8-u,g>>>=8-u,f=0,u=0;f=g<<u|f,u=u+v},d.flush=function(){u>0&&h.writeByte(f)},d},a=function(c){let h=1<<c,u=(1<<c)+1,f=c+1,d=l();for(let b=0;b<h;b+=1)d.add(String.fromCharCode(b));d.add(String.fromCharCode(h)),d.add(String.fromCharCode(u));let g=_m(),v=o(g);v.write(h,f);let m=0,p=String.fromCharCode(r[m]);for(m+=1;m<r.length;){let b=String.fromCharCode(r[m]);m+=1,d.contains(p+b)?p=p+b:(v.write(d.indexOf(p),f),d.size()<4095&&(d.size()==1<<f&&(f+=1),d.add(p+b)),p=b)}return v.write(d.indexOf(p),f),v.write(u,f),v.flush(),g.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(f){if(u.contains(f))throw"dup key:"+f;c[f]=h,h+=1},u.size=function(){return h},u.indexOf=function(f){return c[f]},u.contains=function(f){return typeof c[f]<"u"},u};return s},_b=function(i,t,e){let n=yb(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let r=_m();n.write(r);let s=xb(),o=r.toByteArray();for(let a=0;a<o.length;a+=1)s.writeByte(o[a]);return s.flush(),"data:image/gif;base64,"+s},bm=po,Vw=po.stringToBytes;function Mm(i){let t=bm(0,"M");return t.addData(i),t.make(),t}function Sm(i){let t=Mm(i),e=t.getModuleCount(),n="";for(let r=0;r<e;r++)for(let s=0;s<e;s++)t.isDark(r,s)&&(n+=`M${s} ${r}h1v1h-1z`);return`<svg viewBox="0 0 ${e} ${e}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><path fill="#1b1620" d="${n}"/></svg>`}function wm(i,t,e,n,r){let s=Mm(t),o=s.getModuleCount(),a=Math.floor(r/(o+8)),l=Math.round((r-a*o)/2);i.fillStyle="#ffffff",i.fillRect(e,n,r,r),i.fillStyle="#1b1620";for(let c=0;c<o;c++)for(let h=0;h<o;h++)s.isDark(c,h)&&i.fillRect(e+l+h*a,n+l+c*a,a,a)}var Df=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),bb=(i,t,e)=>{let n=Df(i),r=Df(t);return"#"+n.map((s,o)=>Math.round(s+(r[o]-s)*e).toString(16).padStart(2,"0")).join("")},Mh=(i,t)=>`rgba(${Df(i).join(", ")}, ${t})`,Mb={ximen:{stage:"#1a1038",ink:"#ffe9f6",paper:"#21153f",card:"#2f2056",cta:"#ff4f9f",ctaInk:"#25062a",over:"#ffffff",scrim:"rgba(14, 8, 34, 0.86)"},crosswalk:{stage:"#dcecf8",ink:"#16264f",paper:"#f3f8fc",card:"#ffffff",cta:"#16264f",ctaInk:"#ffffff",over:"#16264f",scrim:"rgba(236, 245, 252, 0.86)"},sunset:{stage:"#3b1c4a",ink:"#ffeede",paper:"#42204f",card:"#573064",cta:"#ffb46b",ctaInk:"#3a1230",over:"#4a1440",scrim:"rgba(255, 190, 150, 0.0)"}};function Uf(i){let t=ne(Ve,i.livery),e=!!ne(Mo,i.showroom).light;return{...Mb[i.showroom]||{stage:t.stage,ink:t.ink,paper:bb(t.stage,"#ffffff",.8),card:"#ffffff",cta:t.ink,ctaInk:"#ffffff"},light:e}}function Nf(i){let t=Uf(i),e=document.body.style;e.setProperty("--stage",t.stage),e.setProperty("--ink",t.ink),e.setProperty("--paper",t.paper),e.setProperty("--card",t.card),e.setProperty("--cta",t.cta),e.setProperty("--cta-ink",t.ctaInk),e.setProperty("--over",t.over||t.ink),e.setProperty("--scrim",t.scrim||"transparent"),e.setProperty("--studio",ne(Ve,i.livery).stage),e.setProperty("--soft",Mh(t.ink,t.light?.74:.78)),e.setProperty("--line",Mh(t.ink,t.light?.18:.24)),e.setProperty("--tint",Mh(t.ink,t.light?.08:.12)),e.setProperty("--float",t.light?"rgba(255, 255, 255, 0.84)":Mh(t.card,.9)),document.body.classList.toggle("light-stage",t.light);let n=document.getElementById("themeColorMeta");return n&&(n.content=t.stage),t}var Sh='-apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Microsoft JhengHei", sans-serif',Ff="Shrikhand, Georgia, serif";async function Em(i,t,e){let o=document.createElement("canvas");o.width=1080,o.height=1350;let a=o.getContext("2d"),l=Uf(t),c=ne(Hn,t.model),h=ne(Ve,t.livery);a.drawImage(i.captureFrame(1080,948,{view:"hero"}),0,0),a.fillStyle=l.light?l.ink:"#ffffff",a.textBaseline="alphabetic";let u=128;a.font=`${u}px ${Ff}`;let f=a.measureText(c.short).width;f>940&&(u*=940/f),a.font=`${u}px ${Ff}`,a.fillText(c.short,52,142),a.fillStyle=l.paper,a.fillRect(0,948,1080,402);let d=1080/h.stripes.length;h.stripes.forEach((p,b)=>{a.fillStyle=p,a.fillRect(Math.floor(b*d),948,Math.ceil(d)+1,16)}),[["塗裝",`${h.short}${ne(ys,t.graphic).short}`],["卡鉗",ne(Fi,t.caliper).short],["避震",ne(Oi,t.shock).short],["排氣管",ne(Bi,t.exhaust).short],["輪框",ne(kr,t.rim).short],["後照鏡",ne(zr,t.mirror).short]].forEach(([p,b],S)=>{let w=56+S%2*356,P=1024+Math.floor(S/2)*78;a.fillStyle=l.ink,a.globalAlpha=.72,a.font=`500 23px ${Sh}`,a.fillText(p,w,P),a.globalAlpha=1,a.font=`800 31px ${Sh}`,a.fillText(b,w,P+38)}),a.font=`62px ${Ff}`,a.fillText(yi(dr(t).total),54,1292),a.globalAlpha=.78,a.font=`500 21px ${Sh}`,a.fillText(Vh,56,1326),a.globalAlpha=1;let v=250;return wm(a,e,1080-v-52,1002,v),a.textAlign="center",a.font=`700 24px ${Sh}`,a.fillStyle=l.ink,a.fillText("掃描打開這台車",1080-v/2-52,1002+v+38),a.textAlign="left",{blob:await new Promise(p=>o.toBlob(p,"image/png")),width:1080,height:1350}}var Tm=i=>`VespaPride3D_${i.replace(/\s+/g,"_")}.png`;async function Am(i,t,e){let n=new File([i],Tm(t),{type:"image/png"});return navigator.canShare&&navigator.canShare({files:[n]})?(await navigator.share({title:"Vespa Pride 3D",text:`我改的車，車牌 ${t}。打開來看：${e}`,files:[n]}),!0):!1}function Of(i,t){let e=URL.createObjectURL(i),n=document.createElement("a");n.download=Tm(t),n.href=e,n.click(),setTimeout(()=>URL.revokeObjectURL(e),4e3)}function Rm(i,t,e={}){let n=e.onHeightChange||(()=>{}),r=window.matchMedia(yo),s=e.initialDetent||"half",o=0,a=!1,l=null,c=0,h=0,u=0,f=0,d=0,g=!1,v=()=>r.matches;function m(){let A=window.visualViewport?window.visualViewport.height:window.innerHeight,x=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-b"))||0,y=Math.round(88+x),T=Math.round(Math.min(Math.max(A*.45,320),A*.56)),L=Math.round(Math.min(A*.82,A-76));return{collapsed:y,half:T,expanded:L}}function p(A,x){let y=x!=="animated";if(v()){i.style.height="",i.classList.remove("dragging"),document.body.classList.remove("sheet-dragging"),o=0,n(0,"instant");return}o=Math.round(A),i.classList.toggle("dragging",y),document.body.classList.toggle("sheet-dragging",x==="drag"),i.style.height=`${o}px`,n(o,x)}function b(A,x=!0){if(s=A,i.dataset.detent=A,document.body.classList.toggle("sheet-expanded",A==="expanded"&&!v()),v()){p(0,"instant");return}let y=m();p(y[A]??y.half,x?"animated":"instant")}function S(){return s}function w(A){if(!v()&&!(A.button&&A.button!==0)){a=!0,g=!1,c=A.clientY,u=A.clientY,f=performance.now(),d=0,l=m(),h=o||l[s];try{t.setPointerCapture(A.pointerId)}catch{}}}function P(A){if(!a||v())return;let x=A.clientY-c;if(Math.abs(x)>5&&(g=!0),!g)return;A.cancelable&&A.preventDefault();let y=performance.now(),T=Math.max(1,y-f);d=(A.clientY-u)/T,u=A.clientY,f=y;let L=l,D=Math.max(L.collapsed-16,Math.min(L.expanded+18,h-x));Math.round(D)!==o&&p(D,"drag")}function E(){if(!a||(a=!1,v()))return;if(!g){b({collapsed:"half",half:"expanded",expanded:"collapsed"}[s]||"half",!0);return}if(d<-.55){b(s==="collapsed"?"half":"expanded",!0);return}if(d>.55){b(s==="expanded"?"half":"collapsed",!0);return}let A=Object.entries(l||m());A.sort((x,y)=>Math.abs(x[1]-o)-Math.abs(y[1]-o)),b(A[0][0],!0)}t.addEventListener("pointerdown",w),window.addEventListener("pointermove",P,{passive:!1}),window.addEventListener("pointerup",E),window.addEventListener("pointercancel",E);let M=()=>b(s,!1);return window.addEventListener("resize",M),b(s,!1),{setDetent:b,getDetent:S,getHeight:()=>o,refresh:()=>b(s,!1),dispose(){t.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",E),window.removeEventListener("pointercancel",E),window.removeEventListener("resize",M)}}}var Cm="vespa_pride_current_v2",Bf="vespa_pride_garage_v2",Pm="vespa_pride_prefs_v2",Im=12;function kf(i,t){try{let e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function wh(i,t){try{return localStorage.setItem(i,JSON.stringify(t)),!0}catch{return!1}}function Lm(){let i=kf(Cm,null);return i?fr(i):{..._e}}function zf(i){wh(Cm,fr(i))}function Eh(){let i=kf(Bf,[]);return Array.isArray(i)?i.filter(t=>t&&t.id&&t.state).slice(0,Im).map(t=>({id:String(t.id),name:String(t.name||"未命名改裝車").slice(0,24),savedAt:Number(t.savedAt)||Date.now(),thumb:typeof t.thumb=="string"&&t.thumb.startsWith("data:image/")?t.thumb:"",state:fr(t.state)})):[]}function Hf(i){let t=Eh(),e={id:"g_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),name:String(i.name||"我的愛車").trim().slice(0,24)||"我的愛車",savedAt:Date.now(),thumb:typeof i.thumb=="string"?i.thumb:"",state:fr(i.state)},n=[e,...t].slice(0,Im);return wh(Bf,n),{list:n,item:e}}function Dm(i){let t=Eh().filter(e=>e.id!==i);return wh(Bf,t),t}function Vf(){let i=kf(Pm,{});return{muted:!!(i!=null&&i.muted),autoSpin:(i==null?void 0:i.autoSpin)!==!1,installDismissed:!!(i!=null&&i.installDismissed),hintSeen:!!(i!=null&&i.hintSeen),visits:Number(i==null?void 0:i.visits)||0}}function mo(i){let t={...Vf(),...i};return wh(Pm,t),t}var go=160;function Um(i){let t=xh(),e=new Float32Array(go*3),n=new Float32Array(go*3),r=new Float32Array(go*2),s=new Float32Array(go*3),o=new Float32Array(go),a=new Re;a.setAttribute("position",new he(e,3).setUsage(nr)),a.setAttribute("color",new he(n,3).setUsage(nr)),a.setAttribute("dat",new he(r,2).setUsage(nr));let l=new ke({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{uH:{value:800}},vertexShader:"attribute vec3 color; attribute vec2 dat; uniform float uH; varying vec3 vC; varying float vA; void main(){ vC=color; vA=dat.y; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=dat.x*uH*projectionMatrix[1][1]*.5/-m.z; }",fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(r>1.) discard;
        float rim=smoothstep(.55,1.,r)*smoothstep(1.,.94,r);
        float spec=smoothstep(.22,.0,length(p-vec2(-.36,-.40)));
        gl_FragColor=vec4(mix(vC,vec3(1.),spec*.9),vA*(.34+rim*.62+spec*.6));
        #include <colorspace_fragment>
      }`}),c=new Kr(a,l);c.frustumCulled=!1,c.renderOrder=5,c.visible=!1,c.onBeforeRender=M=>{l.uniforms.uH.value=M.getRenderTarget()?M.getRenderTarget().height:M.domElement.height},i.add(c);let h=0,u=new Rt,f=new ke({transparent:!0,depthWrite:!1,side:Me,toneMapped:!1,uniforms:{uCol:{value:new Rt("#fb923c")},uA:{value:0},uT:{value:0}},vertexShader:"uniform float uT; varying float vK; varying vec3 vN,vV; void main(){ vK=uv.y; vec3 p=position; float w=sin(uT*90.+p.y*30.)*.012*vK; p.x+=w; p.z+=w*.6; vec4 m=modelViewMatrix*vec4(p,1.); vN=normalMatrix*normal; vV=-m.xyz; gl_Position=projectionMatrix*m; }",fragmentShader:`uniform vec3 uCol; uniform float uA; varying float vK; varying vec3 vN,vV; void main(){ float f=abs(dot(normalize(vN),normalize(vV))); vec3 c=mix(vec3(1.,.97,.86),uCol,smoothstep(.05,.55,vK)); gl_FragColor=vec4(c,uA*pow(1.-vK,1.2)*smoothstep(0.,.55,f)); 
#include <colorspace_fragment>
}`}),d=new br(.004,.034,.42,20,8,!0).translate(0,.21,0),g=new Xt(d,f);g.rotation.z=Math.PI/2-.3,g.visible=!1,g.renderOrder=6,i.add(g);let v=new ke({transparent:!0,depthWrite:!1,side:Me,blending:Ci,toneMapped:!1,uniforms:{uK:{value:.2},uCol:{value:new Rt("#ffe9b0")}},vertexShader:"varying float vK; varying vec3 vN,vV; void main(){ vK=1.-uv.y; vec4 m=modelViewMatrix*vec4(position,1.); vN=normalMatrix*normal; vV=-m.xyz; gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float uK; uniform vec3 uCol; varying float vK; varying vec3 vN,vV; void main(){ float f=pow(abs(dot(normalize(vN),normalize(vV))),1.6); float a=pow(1.-vK,2.1)*f*uK; gl_FragColor=vec4(uCol*a,1.); }"}),m=new Xt(new br(.05,.92,3.4,40,1,!0).translate(0,-1.7,0),v);m.rotation.z=Math.PI/2-.05,m.renderOrder=4,i.add(m);let p=()=>new $s({map:t,blending:Ci,depthWrite:!1,transparent:!0,toneMapped:!1}),b=new Ys(p());b.material.color.set("#ffe6a8"),b.scale.setScalar(.55),b.renderOrder=4;let S=new Ys(p());S.material.color.set("#ff2436"),S.scale.setScalar(.42),S.position.set(-1.02,.58,0),S.renderOrder=4,i.add(b,S);let w=new ze({map:t,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),P=new Xt(new He(2.3,1.25).rotateX(-Math.PI/2),w);P.position.set(.03,.005,0),P.renderOrder=2,i.add(P);let E=0;return{pool:P,poolMat:w,beam:m,beamMat:v,lampGlow:b,tailGlow:S,flame:g,bubbles:c,burst(M,A,x,y){for(let T=0;T<M;T++){let L=o.findIndex(D=>D<=0);if(L<0)break;e.set([A[0]-.03-Math.random()*.05,A[1]+(Math.random()-.5)*.05,A[2]+(Math.random()-.5)*.05],L*3),s.set([-.7-Math.random()*1.7,.25+Math.random()*.95,(Math.random()-.5)*.7],L*3),u.set(mi[T%6]),n.set([u.r,u.g,u.b],L*3),r[L*2]=.045+Math.random()*.095,o[L]=.75+Math.random()*.5,h++}a.attributes.color.needsUpdate=!0,g.position.set(...A),f.uniforms.uCol.value.set(x),E=y,c.visible=h>0},update(M,A){if(h>0){h=0;for(let x=0;x<go;x++){if(o[x]<=0){r[x*2+1]=0;continue}o[x]-=M*.55;let y=Math.exp(-1.7*M);s[x*3]*=y,s[x*3+2]*=y,s[x*3+1]=s[x*3+1]*y+.34*M;for(let T=0;T<3;T++)e[x*3+T]+=s[x*3+T]*M;r[x*2+1]=Math.max(0,Math.min(1,o[x]*2.2)),o[x]>0&&h++}a.attributes.position.needsUpdate=!0,a.attributes.dat.needsUpdate=!0,c.visible=h>0}if(E>0){g.visible=!0;let x=.75+Math.random()*.5;return g.scale.set(1+E*.5,x*(.5+E*.8),1+E*.5),f.uniforms.uA.value=Math.min(1,E*1.4),f.uniforms.uT.value=A,E=Math.max(0,E-2.1*M),E===0&&(g.visible=!1),!0}return h>0}}}var Nm={studio:{dome:[["#ffffff",.42],["#d9d4dc",.5],["#8f8890",.34]],banks:[["#ffffff",7.5,9,4.2,20,74,9,0],["#ffffff",6.2,1.5,7.5,62,22,9,6],["#fff6ee",4.2,4.6,5.2,-58,28,9,0],["#ffffff",5,8,.7,180,34,9,0],["#141018",1,5.5,9,105,8,8.4,0],["#141018",1,4.5,9,14,-2,8.4,0]]},ximen:{dome:[["#1a1440",.5],["#4a2a78",.62],["#150c22",.5]],banks:[["#eaf0ff",5.4,7,2.4,10,72,9,0],["#ff3d9a",9,1.1,8,-58,20,9,8],["#27d6ff",8.4,1.1,8,66,20,9,-8],["#ffb03a",6.4,3.2,1,150,26,9,0],["#a45cff",6.6,3.6,1,205,30,9,0],["#ffe9c8",3,3,2,25,16,9,0]]},crosswalk:{dome:[["#5fa9f2",.95],["#e6f1fb",1.05],["#6d6a70",.5]],banks:[["#fffaf0",15,2.6,2.6,48,54,9,0],["#ffffff",2.6,8,2.6,-70,24,9,0],["#ffffff",2.4,7,2,160,28,9,0],["#2c2a33",1,6,3,100,2,8.4,0],["#2c2a33",1,6,3,-20,0,8.4,0]]},sunset:{dome:[["#3b3a86",.62],["#ff9d6b",1.1],["#3a2038",.46]],banks:[["#ffd08a",16,2.6,2,205,9,9,0],["#ff7d5a",4.2,12,1.6,200,5,9.2,0],["#ffd9c0",3.4,5,3.4,40,48,9,0],["#b78cff",2.6,5,4,-60,28,9,0]]}};function Sb(){let t=new Uint8Array(65536),e=r=>{let s=Math.min(r,1-r)/.16,o=Math.min(1,Math.max(0,s));return o*o*(3-2*o)};for(let r=0;r<128;r++)for(let s=0;s<128;s++){let o=(r*128+s)*4;t[o]=t[o+1]=t[o+2]=255,t[o+3]=255*e((s+.5)/128)*e((r+.5)/128)}let n=new Ki(t,128,128);return n.magFilter=n.minFilter=wn,n.needsUpdate=!0,n}function Fm(i,t="studio",e=null){let n=Nm[t]||Nm.studio,r=new ao(i),s=new Ji,o=[],a=new ji(20,24,24),[l,c,h]=n.dome.map(([p,b])=>new Rt(p).multiplyScalar(b));e&&(c.lerp(new Rt(e).multiplyScalar(.62),.72),h.lerp(new Rt(e).multiplyScalar(.46),.8));let u=a.attributes.position,f=new Float32Array(u.count*3),d=new Rt;for(let p=0;p<u.count;p++){let b=u.getY(p)/20;b>=0?d.lerpColors(c,l,Math.pow(b,.6)):d.lerpColors(c,h,Math.pow(-b,.35)),f.set([d.r,d.g,d.b],p*3)}a.setAttribute("color",new he(f,3));let g=new ze({vertexColors:!0,side:$e});s.add(new Xt(a,g)),o.push(a,g);let v=Sb();o.push(v),n.banks.forEach(([p,b,S,w,P,E,M,A],x)=>{let y=new He(S,w),T=new ze({color:new Rt(p).multiplyScalar(b),map:v,transparent:!0,side:Me,depthWrite:!1}),L=new Xt(y,T),D=rs.degToRad(P),B=rs.degToRad(E);L.position.set(Math.sin(D)*Math.cos(B)*M,Math.sin(B)*M,Math.cos(D)*Math.cos(B)*M),L.lookAt(0,.4,0),L.rotateZ(rs.degToRad(A)),L.renderOrder=b<=1?1:2+x,s.add(L),o.push(y,T)});let m=r.fromScene(s,.015);for(let p of o)p.dispose();return r.dispose(),{envRT:m,texture:m.texture}}var Dr=(i,t,e)=>Math.max(t,Math.min(e,i)),Th=class{constructor(t,e,n={}){this.camera=t,this.el=e,this.minDistance=n.minDistance??1.25,this.maxDistance=n.maxDistance??9.5,this.minPolar=n.minPolar??.14,this.maxPolar=n.maxPolar??Math.PI/2-.04,this.rotateSpeed=n.rotateSpeed??.0072,this.panSpeed=n.panSpeed??.0022,this.damping=n.damping??9.5,this.onInteractStart=n.onInteractStart||(()=>{}),this.onDoubleTap=n.onDoubleTap||(()=>{}),this.onTap=n.onTap||(()=>{}),this.enabled=!0,this.tapTimer=0,this.pressAt=0,this.pressMoved=0,this.onChange=n.onChange||(()=>{}),this.target=new N(0,.66,0),this.targetGoal=this.target.clone(),this.spherical=new es,this.sphericalGoal=new es;let r=t.position.clone().sub(this.target);this.spherical.setFromVector3(r),this.sphericalGoal.copy(this.spherical),this.flying=!1,this.atRest=!1,this.pointers=new Map,this.lastPinchDist=0,this.lastMid={x:0,y:0},this.lastTapTime=0,this.lastTapPos={x:0,y:0},this.dragging=!1,this._rightVec=new N,this._upVec=new N,this._offset=new N,this._onPointerDown=this._handlePointerDown.bind(this),this._onPointerMove=this._handlePointerMove.bind(this),this._onPointerUp=this._handlePointerUp.bind(this),this._onWheel=this._handleWheel.bind(this),this._onContextMenu=s=>s.preventDefault(),this.el.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove,{passive:!1}),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("pointercancel",this._onPointerUp),this.el.addEventListener("wheel",this._onWheel,{passive:!1}),this.el.addEventListener("contextmenu",this._onContextMenu)}_interruptFlight(){this.flying&&(this.flying=!1)}_handlePointerDown(t){if(!(t.button===1||!this.enabled)){this._interruptFlight(),this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY,button:t.button});try{this.el.setPointerCapture(t.pointerId)}catch{}if(this.pointers.size===1){let e=performance.now(),n=t.clientX-this.lastTapPos.x,r=t.clientY-this.lastTapPos.y;e-this.lastTapTime<290&&Math.hypot(n,r)<28&&t.button===0?(this.lastTapTime=0,this.pressMoved=99,clearTimeout(this.tapTimer),this.onDoubleTap()):(this.lastTapTime=e,this.lastTapPos={x:t.clientX,y:t.clientY},this.pressAt=e,this.pressMoved=0),this.dragging=!0,this.onInteractStart()}else if(this.pointers.size===2){this.pressMoved=99;let[e,n]=Array.from(this.pointers.values());this.lastPinchDist=Math.hypot(n.x-e.x,n.y-e.y),this.lastMid={x:(e.x+n.x)/2,y:(e.y+n.y)/2},this.onInteractStart()}this.onChange()}}_panBy(t,e){let n=this.sphericalGoal.radius*this.panSpeed;this.camera.matrix.extractBasis(this._rightVec,this._upVec,this._offset),this.targetGoal.addScaledVector(this._rightVec,-t*n),this.targetGoal.addScaledVector(this._upVec,e*n),this.targetGoal.x=Dr(this.targetGoal.x,-1.6,1.6),this.targetGoal.y=Dr(this.targetGoal.y,.12,1.65),this.targetGoal.z=Dr(this.targetGoal.z,-1.6,1.6)}_handlePointerMove(t){let e=this.pointers.get(t.pointerId);if(!e)return;t.cancelable&&t.preventDefault();let n=t.clientX-e.x,r=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,this.pressMoved+=Math.abs(n)+Math.abs(r),this.pointers.size===1)if(e.button===2||t.shiftKey)this._panBy(n,r);else{let o=t.pointerType==="touch"?1.15:1;this.sphericalGoal.theta-=n*this.rotateSpeed*o,this.sphericalGoal.phi=Dr(this.sphericalGoal.phi-r*this.rotateSpeed*o,this.minPolar,this.maxPolar)}else if(this.pointers.size>=2){let[s,o]=Array.from(this.pointers.values()),a=Math.hypot(o.x-s.x,o.y-s.y),l={x:(s.x+o.x)/2,y:(s.y+o.y)/2};if(this.lastPinchDist>4){let c=this.lastPinchDist/Math.max(4,a);this.sphericalGoal.radius=Dr(this.sphericalGoal.radius*c,this.minDistance,this.maxDistance)}this._panBy(l.x-this.lastMid.x,l.y-this.lastMid.y),this.lastPinchDist=a,this.lastMid=l}this.onChange()}_handlePointerUp(t){if(this.pointers.delete(t.pointerId)){if(this.pointers.size<2&&(this.lastPinchDist=0),this.pointers.size===0&&(this.dragging=!1),t.type==="pointerup"&&this.pressMoved<9&&performance.now()-this.pressAt<350){let{clientX:e,clientY:n}=t;clearTimeout(this.tapTimer),this.tapTimer=setTimeout(()=>this.onTap(e,n),230)}this.onChange()}}_handleWheel(t){if(t.cancelable&&t.preventDefault(),!this.enabled)return;this._interruptFlight();let e=Math.exp(t.deltaY*.0012);this.sphericalGoal.radius=Dr(this.sphericalGoal.radius*e,this.minDistance,this.maxDistance),this.onChange()}flyTo(t,e,n=!1){let r=new N(e[0],e[1],e[2]),o=new N(t[0],t[1],t[2]).sub(r),a=new es().setFromVector3(o);a.radius=Dr(a.radius,this.minDistance,this.maxDistance),a.phi=Dr(a.phi,this.minPolar,this.maxPolar);let l=a.theta-this.spherical.theta;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;a.theta=this.spherical.theta+l,this.targetGoal.copy(r),this.sphericalGoal.copy(a),this.flying=!n,this.atRest=!1,n&&(this.target.copy(r),this.spherical.copy(a),this._apply()),this.onChange()}goalOffset(){return this._offset.setFromSpherical(this.sphericalGoal),[this._offset.x,this._offset.y,this._offset.z]}targetToVector(t){return t.copy(this.target)}syncFromCamera(){this.camera.getWorldDirection(this._offset);let t=Math.max(1,this.camera.position.length()*.8);this.target.copy(this.camera.position).addScaledVector(this._offset,t),this.targetGoal.copy(this.target),this.spherical.setFromVector3(this._offset.multiplyScalar(-t)),this.sphericalGoal.copy(this.spherical),this.atRest=!1}_apply(){this._offset.setFromSpherical(this.spherical),this.camera.position.copy(this.target).add(this._offset),this.camera.lookAt(this.target)}update(t){let e=this.spherical,n=this.sphericalGoal,r=n.radius-e.radius,s=n.phi-e.phi,o=n.theta-e.theta;if(this.target.distanceToSquared(this.targetGoal)<1e-8&&Math.abs(r)<1e-4&&Math.abs(s)<1e-4&&Math.abs(o)<1e-4)return this.atRest?!1:(this.target.copy(this.targetGoal),e.radius=n.radius,e.phi=n.phi,e.theta=n.theta,this.flying=!1,this.atRest=!0,this._apply(),!0);this.atRest=!1;let l=1-Math.exp(-this.damping*t);return this.target.lerp(this.targetGoal,l),e.radius+=r*l,e.phi+=s*l,e.theta+=o*l,this.flying&&this.target.distanceToSquared(this.targetGoal)<1e-4&&Math.abs(e.radius-n.radius)<.005&&Math.abs(e.phi-n.phi)<.003&&Math.abs(e.theta-n.theta)<.003&&(this.flying=!1),this._apply(),!0}dispose(){this.el.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("pointercancel",this._onPointerUp),this.el.removeEventListener("wheel",this._onWheel),this.el.removeEventListener("contextmenu",this._onContextMenu)}};function Om(i={}){let t=Math.max(1,i.levelCount??4),e=i.slowMs??22,n=i.sampleFrames??45,r=i.confirmWindows??2,s=i.warmupFrames??20,o=i.resumeFrames??4,a=i.spikeMs??120,l=i.minGain??.12,c=i.onChange||(()=>{}),h=0,u="steady",f=s,d=0,g=0,v=0,m=0;function p(w){f=w,d=0,g=0}function b(w,P){h=w,p(s),c(h,P)}function S(w){if(u==="locked"||!(w>0)||w>a)return h;if(f>0)return f--,h;if(d+=w,g++,g<n)return h;let P=d/g;if(p(0),u==="probing"){if(!(P<=m*(1-l)))return u="locked",b(h-1,"revert"),h;u="steady",v=r}if(P>e){if(v++,v<r)return h;if(h>=t-1)return u="locked",h;m=P,u="probing",v=0,b(h+1,"slow")}else v=0;return h}return{sample:S,interrupt(){f<o&&(f=o)},reset(){p(s),v=0,u==="probing"&&(u="steady")},getLevel:()=>h,getPhase:()=>u}}var wb=Math.PI*2,Oa=14,Bm=13,Gf=3.1;function Eb(){let i=new An;i.moveTo(0,-.3),i.bezierCurveTo(-.46,.02,-.34,.36,-.14,.34),i.bezierCurveTo(-.05,.33,0,.26,0,.2),i.bezierCurveTo(0,.26,.05,.33,.14,.34),i.bezierCurveTo(.34,.36,.46,.02,0,-.3);let t=new Qr(i,{depth:.1,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:4,curveSegments:14});return t.translate(0,0,-.05),t.rotateY(Math.PI/2),t}function Tb(i){let t={sprint:98,primavera:95,gts:122,v946:96,px:88}[i.model]??95,e={stock:0,akrapovic:4,polini:6,ti:8}[i.exhaust]??0;return{top:t+e,pull:1+e/30}}function km(i){let t=new ta(Eb(),new Bn({roughness:.25,clearcoat:1,clearcoatRoughness:.05}),Oa);t.instanceMatrix.setUsage(nr),t.frustumCulled=!1,t.visible=!1,t.castShadow=!1;let e=new Rt;for(let d=0;d<Oa;d++)t.setColorAt(d,e.set(mi[d%6]));i.add(t);let n={on:!1,speed:0,throttle:0,steer:0,z:0,lean:0,dist:0,hearts:0,rpm:.12},r=[],s=0,o={top:95,pull:1},a=new fe,l=new Fn,c=new N,h=new N,u=new On,f=d=>Math.sin(d*.055)*1.75+Math.sin(d*.021+1.3)*.7;return{st:n,start(d){Object.assign(n,{on:!0,speed:0,throttle:0,steer:0,z:0,lean:0,dist:0,hearts:0,rpm:.12}),o=Tb(d),r.length=0,s=26;for(let g=0;g<Oa;g++)r.push({at:s,z:f(s),got:0}),s+=Bm;t.visible=!0},stop(){n.on=!1,t.visible=!1},top:()=>o.top,update(d,g){let v=o.top*n.throttle,m=n.throttle>0?.62*o.pull:.85;n.speed+=(v-n.speed)*(1-Math.exp(-m*d)),n.speed<.05&&!n.throttle&&(n.speed=0);let p=n.speed/3.6;n.dist+=p*d;let b=Math.min(1,n.speed/24),S=n.steer*.42*b;n.lean+=(S-n.lean)*(1-Math.exp(-6*d)),n.z=Math.max(-Gf,Math.min(Gf,n.z+n.lean*d*(4+p*.42))),Math.abs(n.z)===Gf&&(n.lean*=Math.exp(-8*d));let w=.12+(n.throttle?.3:0)*n.throttle+.58*(n.speed/o.top);n.rpm+=(w-n.rpm)*(1-Math.exp(-7*d));let P=0;for(let E=0;E<Oa;E++){let M=r[E],A=M.at-n.dist;!M.got&&A<.9&&A>-.9&&Math.abs(M.z-n.z)<.62&&(M.got=.001,n.hearts++,P++),M.got&&(M.got+=d*3.2),A<-7&&(M.at=s,M.z=f(s),M.got=0,s+=Bm);let x=M.got?Math.max(0,1-M.got):1;c.set(A+(M.got,0),.62+Math.sin(g*2.6+E)*.06+M.got*1.2,M.z),l.setFromEuler(u.set(0,g*1.7+E/Oa*wb,0)),h.setScalar(Math.max(1e-4,(M.got?.75+M.got:.75)*x)),t.setMatrixAt(E,a.compose(c,l,h))}return t.instanceMatrix.needsUpdate=!0,P}}}function zm(i,t){let e=new jn(256,256,{type:er,generateMipmaps:!0,minFilter:Pi,samples:0}),n=new qe,r={uRefl:{value:e.texture},uReflM:{value:new fe}},s=new fe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o=new N,a=new N,l=new N,c=[];return{uniforms:r,setSize(h,u){let f=Math.max(16,Math.round(h)),d=Math.max(16,Math.round(u));(e.width!==f||e.height!==d)&&e.setSize(f,d)},render(h,u){h.updateMatrixWorld(),o.setFromMatrixPosition(h.matrixWorld),h.getWorldDirection(a),l.set(0,1,0).applyQuaternion(h.quaternion),n.position.set(o.x,-o.y,o.z),n.up.set(l.x,-l.y,l.z),n.lookAt(o.x+a.x,-(o.y+a.y),o.z+a.z),n.updateMatrixWorld(),n.projectionMatrix.copy(h.projectionMatrix),n.projectionMatrixInverse.copy(h.projectionMatrixInverse),r.uReflM.value.multiplyMatrices(s,n.projectionMatrix).multiply(n.matrixWorldInverse),c.length=0;for(let g of u)g.visible&&(g.visible=!1,c.push(g));let f=i.getRenderTarget(),d=i.getScissorTest();i.setScissorTest(!1),i.setRenderTarget(e),i.clear(),i.render(t,n),i.setRenderTarget(f),i.setScissorTest(d);for(let g of c)g.visible=!0},dispose(){e.dispose()}}}var Ab=`
float vnHash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(vnHash(i),vnHash(i+vec2(1,0)),f.x),mix(vnHash(i+vec2(0,1)),vnHash(i+vec2(1,1)),f.x),f.y); }`;function Hm(i){return new ke({uniforms:{...i.uniforms,uColor:{value:new Rt("#ffffff")},uK:{value:.2}},toneMapped:!1,vertexShader:`uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;
      void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vR=uReflM*w; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uRefl; uniform vec3 uColor; uniform float uK; varying vec4 vR; varying vec3 vW;
      void main(){
        vec2 uv=vR.xy/vR.w; float d=length(vW.xz);
        vec3 r=vec3(0.); vec2 px=1.5/vec2(textureSize(uRefl,0));
        r+=textureLod(uRefl,uv,1.2).rgb*.4;
        r+=textureLod(uRefl,uv+px*vec2(2,1),1.6).rgb*.15; r+=textureLod(uRefl,uv-px*vec2(2,1),1.6).rgb*.15;
        r+=textureLod(uRefl,uv+px*vec2(-1,2),1.6).rgb*.15; r+=textureLod(uRefl,uv-px*vec2(-1,2),1.6).rgb*.15;
        float k=uK*smoothstep(3.6,.3,d);
        gl_FragColor=vec4(mix(uColor,min(r,vec3(1.)),k),1.);
        #include <colorspace_fragment>
      }`})}function Wf(i,t,{k:e=.5,puddles:n=.6,scale:r=1.1}={}){let s={uWetK:{value:e},uPuddle:{value:n},uWetShift:{value:0}};return i.userData.wet=s,i.onBeforeCompile=o=>{Object.assign(o.uniforms,t.uniforms,s),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uReflM; varying vec4 vR; varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 w=modelMatrix*vec4(transformed,1.); vWp=w.xyz; vR=uReflM*w; }`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uRefl; uniform float uWetK, uPuddle, uWetShift; varying vec4 vR; varying vec3 vWp;${Ab}`).replace("#include <tonemapping_fragment>",`{
        vec2 q=vec2(vWp.x+uWetShift,vWp.z);
        float n=vnoise(q*${r.toFixed(2)})*.65+vnoise(q*${(r*2.7).toFixed(2)})*.35;
        float pud=smoothstep(.42,.60,n);
        float grain=vnoise(q*46.)-.5;
        vec2 uv=vR.xy/vR.w+vec2(grain*.012,grain*.020)*(1.-pud*.9);
        float lod=mix(2.6,.5,pud);
        vec3 r=textureLod(uRefl,uv,lod).rgb*.5+textureLod(uRefl,uv+vec2(0.,.006),lod+.6).rgb*.25+textureLod(uRefl,uv-vec2(0.,.006),lod+.6).rgb*.25;
        vec3 V=normalize(cameraPosition-vWp); float fr=pow(1.-clamp(V.y,0.,1.),2.2);
        float amt=uWetK*mix(1.-uPuddle,1.,pud)*mix(.45,1.,fr)*smoothstep(26.,6.,length(vWp.xz));
        gl_FragColor.rgb=mix(gl_FragColor.rgb*mix(1.,.62,pud*uPuddle),r,amt);
      }
      #include <tonemapping_fragment>`)},i}var Ba=Math.PI*2,Di=i=>{let t=i;return()=>(t=t*16807%2147483647,(t-1)/2147483646)};function Rb(){let i=new ke({side:$e,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uTop:{value:new Rt},uMid:{value:new Rt},uLow:{value:new Rt},uSun:{value:new N(0,.1,-1)},uSunCol:{value:new Rt},uSunK:{value:0},uCloud:{value:0},uCloudCol:{value:new Rt},uShift:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); gl_Position=(projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.)).xyww; }",fragmentShader:`uniform vec3 uTop,uMid,uLow,uSun,uSunCol,uCloudCol; uniform float uSunK,uCloud,uShift; varying vec3 vD;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        vec3 d=normalize(vD); float y=d.y;
        vec3 c=y>0.?mix(uLow,mix(uMid,uTop,smoothstep(.12,.75,y)),smoothstep(0.,.20,y)):uLow;
        float s=dot(d,normalize(uSun));
        c+=uSunCol*uSunK*(pow(max(s,0.),18.)*.30+pow(max(s,0.),160.)*.45);
        if(uCloud>0.&&y>.015){
          vec2 q=vec2(atan(d.x,-d.z)*2.6+uShift,y*11.);
          float k=n(q*1.3)*.55+n(q*2.9+7.)*.3+n(q*6.1)*.15;
          float m=smoothstep(.50,.72,k)*smoothstep(.015,.10,y)*smoothstep(.72,.30,y);
          c=mix(c,uCloudCol,m*uCloud);
        }
        c=mix(c,uSunCol*1.0,smoothstep(.99840,.99880,s)*step(.001,uSunK));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),t=new Xt(new ji(50,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}var Xf=1280,Vm=1024,qf=[["彩虹咖啡","#e5232b","#fff6df"],["唱片行","#ffd91a","#2a1546"],["冰果室","#12a07a","#ffffff"],["照相館","#fdf6ea","#c2187a"],["刺青","#1b1330","#ff4fa3"],["古著","#2454d6","#ffe14a"],["滷味","#ff7a1a","#2a0f08"],["愛情電影","#c2187a","#ffffff"],["書店","#fff1c9","#1c5a48"],["理髮廳","#ffffff","#1d3fb0"]],Cb=[["PRIDE","#26104a",null],["西門町","#fff3d6","#d11f52"],["OPEN","#0f0a1e","#38e0ff"],["相愛","#e5232b","#ffffff"],["LOVE","#ffd1e3","#8a1290"]];function Gm(i){let[t,e]=Je(Xf,Vm);e.fillStyle="#000",e.fillRect(0,0,Xf,Vm),e.textAlign="center",e.textBaseline="middle",qf.forEach(([s,o,a],l)=>{let c=l*128;e.fillStyle=o,e.fillRect(c,0,128,512),e.strokeStyle=a,e.lineWidth=5,e.strokeRect(c+11,11,106,490),e.fillStyle=a;let h=452/s.length,u=Math.min(92,h*.88);e.font=`900 ${u}px ${i.ui}`,[...s].forEach((f,d)=>e.fillText(f,c+64,34+h*(d+.5)))}),Cb.forEach(([s,o,a],l)=>{let c=l*256;if(e.fillStyle=o,e.fillRect(c,512,256,256),!a){mi.forEach((u,f)=>{e.strokeStyle=u,e.lineWidth=13,e.beginPath(),e.arc(c+128,688,116-f*14,Math.PI,0),e.stroke()}),e.fillStyle="#ffffff",e.font=`66px ${i.display}`,e.fillText("Pride",c+128,724);return}e.strokeStyle=a,e.lineWidth=7,e.strokeRect(c+16,528,224,224),e.fillStyle=a;let h=/^[A-Z]+$/.test(s);e.font=h?`${s.length>4?60:68}px ${i.display}`:`900 ${s.length>2?68:96}px ${i.ui}`,e.fillText(h?s[0]+s.slice(1).toLowerCase():s,c+128,644)});let n=Di(77),r=e.createLinearGradient(0,768,0,1024);r.addColorStop(0,"#ffffff"),r.addColorStop(1,"#f0f0f0"),e.fillStyle=r,e.fillRect(0,768,Xf,256);for(let s=0;s<4;s++)for(let o=0;o<20;o++){let a=o*64,l=768+s*64;e.fillStyle=`rgb(${90+n()*40},${105+n()*40},${125+n()*40})`,e.fillRect(a+13,l+13,38,36),e.fillStyle="rgba(255,255,255,.35)",e.fillRect(a+30,l+13,3,36),e.fillStyle="rgba(0,0,0,.14)",e.fillRect(a+9,l+50,46,5)}return Xe(t,{aniso:4})}function Pb(){let[i,t]=Je(640,128),e=Di(191);t.fillStyle="#000",t.fillRect(0,0,640,128);let n=["#ffd58a","#ffedc4","#8fd6ff","#ff9ecb","#ffc46b"];for(let r=0;r<4;r++)for(let s=0;s<20;s++)e()<.52||(t.globalAlpha=.35+e()*.65,t.fillStyle=n[Math.floor(e()*n.length)],t.fillRect(s*32+6.5,r*32+6.5,19,18));return Xe(i)}function Ur(i,t,e,n,{repeatX:r=1,faces:s="xz",edge:o=null}={}){let a=new Tn(i,t,e),l=a.attributes.uv,[c,h,u,f]=n;for(let d=0;d<6;d++){let g=d<2,v=d===2||d===3;for(let m=0;m<4;m++){let p=d*4+m,b=l.getX(p),S=l.getY(p);(v||s==="z"&&g||s==="x"&&!g)&&(b=o?o[0]:.02,S=o?o[1]:.02),l.setXY(p,c+(u-c)*b*r,1-(f+(h-f)*S))}}return a}var ka=i=>i<10?[i*.1,0,(i+1)*.1,.5]:[(i-10)*.2,.5,(i-9)*.2,.75];function gi(i,t){let e=new Rt(t),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([e.r,e.g,e.b],s*3);return i.setAttribute("color",new he(r,3)),i}function ms(i){let t=[];for(let s of i)t.push(s.attributes.color.array.slice());let e=xn(i),n=new Float32Array(e.attributes.position.count*3),r=0;for(let s of t)n.set(s,r),r+=s.length;return e.setAttribute("color",new he(n,3)),e}var Ah=["#f6cfa8","#f3b7a6","#cfe3d8","#f7e7c4","#c9d8ee","#e9c6d6","#ffffff","#d9d2c4"];function Xm(i,t,e,{high:n=!0}={}){let r=zm(i,t),s=Rb();t.add(s),t.fog=new Ko("#ffffff",10,40),t.background=new Rt("#ffffff");let o={hemi:new ma("#ffffff","#888888",.4),key:new eo("#ffffff",2),fill:new eo("#ffffff",.4),a:new to("#ff3d9a",0,9,1.6),b:new to("#27d6ff",0,9,1.6)},{key:a}=o;a.castShadow=!0,a.shadow.mapSize.set(n?2048:1024,n?2048:1024),a.shadow.camera.near=1,a.shadow.camera.far=18,Object.assign(a.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9}),a.shadow.bias=-4e-4,a.shadow.normalBias=.012,a.shadow.radius=5,t.add(a.target),t.add(...Object.values(o));let l=Gm(e),c=Pb(),h=xh(),u=new ze({map:l,color:"#ffffff"});u.color.setScalar(1.05);let f=new be({color:"#2b2450",roughness:.9,emissive:"#ffffff",emissiveMap:c,emissiveIntensity:.42,vertexColors:!0}),d=new be({map:l,roughness:.92,vertexColors:!0}),g=new me,v=new Xt(new wi(30,64).rotateX(-Math.PI/2),Hm(r)),m=new me,p=new ze({vertexColors:!0,toneMapped:!1,fog:!1,side:Me}),b=new Xt(new Re,p);b.position.z=-2.3,m.position.x=-.19,m.add(b),g.add(v,m);function S(Y){let R=Y.stripes,_=1.74,q=(_-.84)/R.length,et=R.map((X,st)=>gi(new js(_-q*(st+1),_-q*st,96,1,0,Math.PI),X));b.geometry.dispose(),b.geometry=ms(et)}let w=new fa({color:"#2a1040",opacity:.26,fog:!1}),P=new Xt(new He(8,8).rotateX(-Math.PI/2),w);P.position.y=.0015,P.receiveShadow=!0;let E=new ze({map:Qp(),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1,color:"#000000"}),M=new Xt(new He(2.8,1.4).rotateX(-Math.PI/2),E);M.position.y=.003,M.renderOrder=1,t.add(P);let A=new me,[x,y]=Je(512,512),T=Di(31);y.fillStyle="#8a8a8e",y.fillRect(0,0,512,512);for(let Y=0;Y<15e3;Y++){let R=90+T()*110;y.fillStyle=`rgba(${R},${R},${R+4},.55)`,y.fillRect(T()*512,T()*512,1+T()*1.8,1+T()*1.8)}let L=Xe(x,{repeat:[14,14],aniso:8}),D=Wf(new be({map:L,color:"#3b3650",roughness:.62,metalness:0}),r,{k:.72,puddles:.62}),B=new Xt(new wi(26,48).rotateX(-Math.PI/2),D);B.receiveShadow=!0,A.add(B);let V=null;{let Y=Di(9),R=[],_=[],O=[],q=32;for(let X=0;X<q;X++){let st=X/q*Ba+(Y()-.5)*.1,ut=5.4+Y()*5,St=2.9+Y()*.7,Mt=11+Y()*1.8,ot=Math.floor(Y()*14)/20,ft=Ur(St,ut,2,[ot,0,ot+.25,Math.min(1,Math.round(ut/1.6)/4)],{edge:[0,0]});gi(ft,["#3a2f66","#2c2852","#43306a","#2a2a5a"][X%4]),ft.rotateY(-st-Math.PI/2),ft.translate(Math.cos(st)*Mt,ut/2,Math.sin(st)*Mt),_.push(ft);let Dt=X%10,Bt=2.7+Y()*1.2,Pt=Bt/4,Vt=8.6+Y()*1.3,F=st+.1,It=Ur(Pt,Bt,.16,ka(Dt),{faces:"z",edge:[.05,.02]});It.rotateY(-F+Math.PI/2+Math.PI+(Y()-.5)*.5);let Ct=.9+Y()*1.5;if(It.translate(Math.cos(F)*Vt,Ct+Bt/2-.6,Math.sin(F)*Vt),R.push(It),O.push([Math.cos(F)*Vt*.93,Ct+Bt/2-.6,Math.sin(F)*Vt*.93,Dt===4?"#ff4fa3":qf[Dt][1],Bt*1.35]),X%3===0){let Et=Ur(1.6,1.6,.14,ka(10+X/3%5),{faces:"z",edge:[.03,.03]}),gt=st-.13;Et.rotateY(-gt+Math.PI/2+Math.PI),Et.translate(Math.cos(gt)*9,1.7+Y()*.5,Math.sin(gt)*9),R.push(Et),O.push([Math.cos(gt)*8.3,1.9,Math.sin(gt)*8.3,["#b06cff","#ffd9a0","#38e0ff","#ff4040","#ff9ec8"][X/3%5],2.6])}}let et=[];for(let X=0;X<5;X++){let st=X/5*Math.PI+.3,ut=J(Math.cos(st)*9,4.9,Math.sin(st)*9),St=J(-Math.cos(st)*9,4.7,-Math.sin(st)*9),Mt=[];for(let ot=0;ot<=18;ot++){let ft=ot/18,Dt=ut.clone().lerp(St,ft);Dt.y-=Math.sin(ft*Math.PI)*1,Mt.push(Dt),ot%2&&O.push([Dt.x,Dt.y-.05,Dt.z,mi[(ot>>1)%6],.42])}et.push($t(Mt,.008,{segs:24,radial:4}))}A.add(new Xt(ms(_),f),new Xt(xn(R),u),new Xt(xn(et),new ze({color:"#0d0a18"}))),V=Wm(O,h),A.add(V)}let W=new me,H=(()=>{let[R,_]=Je(2048,2048),O=Di(5);_.fillStyle="#6b6a70",_.fillRect(0,0,2048,2048);for(let X=0;X<52e3;X++){let st=78+O()*74;_.fillStyle=`rgba(${st},${st},${st+5},.6)`,_.fillRect(O()*2048,O()*2048,1+O()*2.2,1+O()*2.2)}let q=2048/9,et=(X,st,ut,St,Mt)=>{_.fillStyle=Mt,_.fillRect(2048/2+X*q,2048/2+ut*q,st*q,(St-ut)*q);for(let ot=0;ot<900;ot++)_.fillStyle="rgba(90,88,96,.30)",_.fillRect(2048/2+(X+O()*st)*q,2048/2+(ut+O()*(St-ut))*q,1+O()*3,1+O()*3)};return mi.forEach((X,st)=>et(-2.05+st*.7,.54,-2.1,2.1,X)),et(-2.55,.12,-4.4,4.4,"#f4f2ec"),et(2.42,.12,-4.4,4.4,"#f4f2ec"),Xe(R,{aniso:8})})(),k=new Xt(new He(9,9).rotateX(-Math.PI/2),new be({map:H,roughness:.92}));k.position.y=6e-4,k.receiveShadow=!0;let lt=new Xt(new wi(40,48).rotateX(-Math.PI/2),new be({map:Xe(x,{repeat:[16,16]}),color:"#a9a7ad",roughness:.95}));lt.position.y=-.004,W.add(k,lt);{let Y=Di(21),R=[],_=[],O=[],q=30;for(let st=0;st<q;st++){let ut=st/q*Ba,St=4.2+Math.floor(Y()*4)*1.5,Mt=13+Y()*2.2,ot=Math.floor(Y()*14)/20,ft=Ur(3,St,3,[ot,.75,ot+.25,.75+.25*Math.min(1,St/6.4)],{edge:[.01,.99]});if(gi(ft,Ah[Math.floor(Y()*Ah.length)]),ft.rotateY(-ut-Math.PI/2),ft.translate(Math.cos(ut)*Mt,St/2,Math.sin(ut)*Mt),R.push(ft),st%2===0){let Dt=Ur(.7,2.8,.18,ka(st/2%10),{faces:"z",edge:[.05,.02]});Dt.rotateY(-ut+Math.PI/2+Math.PI+.4),Dt.translate(Math.cos(ut+.09)*10.8,3.2+Y(),Math.sin(ut+.09)*10.8),_.push(Dt)}else{let Dt=Math.cos(ut+.05)*9.6,Bt=Math.sin(ut+.05)*9.6,Pt=$t([J(Dt,0,Bt),J(Dt+.05,1.7,Bt)],.07,{segs:4,radial:7});O.push(gi(Pt,"#7a5a44"));for(let Vt=0;Vt<4;Vt++)O.push(gi(tn(.62+Y()*.2,.55,.62+Y()*.2,[Dt+(Y()-.5)*.7,2+Y()*.7,Bt+(Y()-.5)*.7],12),["#4f8f4a","#5fa356","#3f7d43"][Vt%3]))}}let et=gi(new Qi(8.7,.11,6,80).rotateX(Math.PI/2),"#d9d6cf"),X=gi(new js(8.7,16,80).rotateX(-Math.PI/2).translate(0,.09,0),"#cfc6bb");W.add(new Xt(ms(R),d),new Xt(xn(_),new da({map:l})),new Xt(ms([...O,et,X]),new be({vertexColors:!0,roughness:.95})))}let mt=new me,wt=new ke({uniforms:{uT:{value:0},uNear:{value:new Rt("#3d3f86")},uFar:{value:new Rt("#ff9b6e")},uSunCol:{value:new Rt("#ffd9a0")},uSun:{value:new N(0,.08,-1)}},toneMapped:!1,fog:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float uT; uniform vec3 uNear,uFar,uSunCol,uSun; varying vec3 vW;
      float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        vec3 V=normalize(cameraPosition-vW); float dist=length(vW-cameraPosition);
        vec2 q=vW.xz; float e=.06*min(1.,14./dist)+.012;
        float a=n(q*vec2(1.1,2.6)+uT*.35)+.6*n(q*vec2(2.7,5.9)-uT*.5);
        float b=n(q*vec2(1.1,2.6)+vec2(.2,0)+uT*.35)+.6*n(q*vec2(2.7,5.9)+vec2(.2,0)-uT*.5);
        float c=n(q*vec2(1.1,2.6)+vec2(0,.2)+uT*.35)+.6*n(q*vec2(2.7,5.9)+vec2(0,.2)-uT*.5);
        vec3 N=normalize(vec3((a-b)*e*9.,1.,(a-c)*e*9.));
        float fr=pow(1.-max(dot(N,V),0.),3.);
        vec3 col=mix(uNear,uFar,clamp(fr*1.05,0.,1.));
        vec3 H=normalize(V+normalize(uSun));
        float sp=pow(max(dot(N,H),0.),240.)*3.2+pow(max(dot(N,H),0.),40.)*.32;
        col+=uSunCol*sp;
        col=mix(col,uFar,smoothstep(18.,46.,dist)*.75);
        gl_FragColor=vec4(min(col,vec3(1.)),1.);
        #include <colorspace_fragment>
      }`}),qt=new Xt(new wi(48,48).rotateX(-Math.PI/2),wt);qt.position.y=-.42;let zt=(()=>{let[Y,R]=Je(1024,1024),_=Di(12);for(let O=0;O<26;O++){let q=O*1024/26,et=.82+_()*.3;R.fillStyle=`rgb(${168*et},${118*et},${92*et})`,R.fillRect(0,q,1024,1024/26);for(let st=0;st<26;st++){R.strokeStyle=`rgba(60,28,30,${.06+_()*.12})`,R.lineWidth=1+_();let ut=q+_()*39;R.beginPath(),R.moveTo(0,ut),R.bezierCurveTo(340,ut+_()*5,680,ut-_()*5,1024,ut+_()*3),R.stroke()}R.fillStyle="rgba(28,10,22,.85)",R.fillRect(0,q-1.5,1024,3.5);let X=_()*1024;R.fillRect(X,q,3,39),R.fillStyle="rgba(30,14,20,.7)";for(let st of[-9,10])for(let ut of[9,29])R.beginPath(),R.arc(X+st,q+ut,2.2,0,Ba),R.fill()}return Xe(Y,{aniso:8})})(),Yt=new be({map:zt,roughness:.62}),j=new Xt(new br(3.1,3.05,.16,72),[new be({color:"#5a3442",roughness:.8}),Yt,Yt]);j.position.y=-.08,j.receiveShadow=!0,mt.add(qt,j);let z=new ze({color:"#5d3b74",toneMapped:!1,fog:!1});{let Y=[],R=[],O=St=>{let Mt=(ot,ft,Dt)=>Dt*Math.exp(-Math.pow((St-ot)/ft,2));return .35+Mt(-2.35,.3,2.3)+Mt(-2.05,.16,1.7)+Mt(-2.62,.2,1.5)+Mt(-1.8,.12,.8)+Mt(.6,.6,1.2)+Mt(1.2,.3,.9)+.1*Math.sin(St*23)+.06*Math.sin(St*51)};for(let St=0;St<=160;St++){let Mt=-Math.PI+St/160*Ba,ot=Math.min(1,Math.abs(Mt+1.94)/.26);if(Y.push(Math.cos(Mt)*44,-.6,Math.sin(Mt)*44,Math.cos(Mt)*44,-.42+Math.max(0,O(Mt))*.62*ot,Math.sin(Mt)*44),St){let ft=St*2;R.push(ft-2,ft,ft-1,ft-1,ft,ft+1)}}let q=new Re;q.setAttribute("position",new ve(Y,3)),q.setIndex(R),z.side=Me,mt.add(new Xt(q,z));let et=[];for(let St=0;St<9;St++){let Mt=-Math.PI*.98+St/8*Math.PI*.96,ot=Math.cos(Mt)*2.92,ft=Math.sin(Mt)*2.92;et.push($t([J(ot,-.5,ft),J(ot,.52,ft)],.045,{segs:3,radial:10}))}let X=[];for(let St=0;St<8;St++){let Mt=-Math.PI*.98+St/8*Math.PI*.96,ot=-Math.PI*.98+(St+1)/8*Math.PI*.96,ft=[];for(let Dt=0;Dt<=8;Dt++){let Bt=Dt/8,Pt=Math.cos(Mt)*(1-Bt)+Math.cos(ot)*Bt,Vt=Math.sin(Mt)*(1-Bt)+Math.sin(ot)*Bt;ft.push(J(Pt*2.92,.46-Math.sin(Bt*Math.PI)*.13,Vt*2.92))}X.push($t(ft,.014,{segs:12,radial:6}))}let st=new Xt(xn(et),new be({color:"#6b4250",roughness:.8})),ut=new Xt(xn(X),new be({color:"#ead7bd",roughness:.9}));st.castShadow=!1,mt.add(st,ut)}let U={studio:g,ximen:A,crosswalk:W,sunset:mt};for(let Y of Object.values(U))Y.visible=!1,t.add(Y);let tt=null,ct=72;function ht(){let Y=new me,R=(()=>{let[pe,ie]=Je(1024,1024),Be=Di(3);ie.fillStyle="#77757c",ie.fillRect(0,0,1024,1024);for(let en=0;en<24e3;en++){let un=88+Be()*64;ie.fillStyle=`rgba(${un},${un},${un+5},.55)`,ie.fillRect(Be()*1024,Be()*1024,1+Be()*2,1+Be()*2)}return ie.fillStyle="#f6f3ea",ie.fillRect(0,60,1024,14),ie.fillRect(0,950,1024,14),ie.fillStyle="#ffd23a",ie.fillRect(0,340,480,13),ie.fillStyle="#f6f3ea",ie.fillRect(0,668,480,13),pe})(),_=Xe(R,{repeat:[14,1],aniso:8}),O=Wf(new be({map:_,color:"#ffffff",roughness:.8}),r,{k:0,puddles:.6,scale:.7}),q=new Xt(new He(126,9).rotateX(-Math.PI/2),O);q.position.set(35,0,0),q.receiveShadow=!0,Y.add(q);let et=new me;Y.add(et);let X=(()=>{let[pe,ie]=Je(512,512);return ie.fillStyle="#f6f3ea",ie.font=`900 380px ${e.ui}`,ie.textAlign="center",ie.textBaseline="middle",ie.translate(256,256),ie.rotate(Math.PI/2),ie.fillText("慢",0,10),Xe(pe,{aniso:8})})(),st=ms(mi.flatMap((pe,ie)=>[0,1].map(Be=>gi(new He(.62,7.4).rotateX(-Math.PI/2).translate(18+ie*.86+Be*ct,.004,0),pe))));et.add(new Xt(st,new be({vertexColors:!0,roughness:.8})));let ut=xn([0,1].flatMap(pe=>[6,44].map(ie=>new He(3.4,1.7).rotateX(-Math.PI/2).translate(ie+pe*ct,.0035,1.45))));et.add(new Xt(ut,new be({map:X,transparent:!0,roughness:.8,depthWrite:!1})));let St=[],Mt=[],ot=[],ft=[],Dt=[],Bt=[],Pt=Di(404);for(let pe of[-1,1]){let ie=0,Be=0;for(;ie<ct-2;){let en=Math.min(3+Math.floor(Pt()*3),ct-ie),un=4.5+Math.floor(Pt()*5)*1.5,vs=Ah[Math.floor(Pt()*Ah.length)],In=Math.floor(Pt()*12)/20,Ln=Math.floor(Pt()*10),fn=10+Math.floor(Pt()*5),ii=2.8+Pt()*1.6;for(let bn of[0,1]){let vi=Ur(en-.08,un,4,[In,.75,In+.05*Math.round(en*1.4),.75+.25*Math.min(1,un/7)],{edge:[.01,.99]});gi(vi,vs),vi.translate(ie+en/2+bn*ct,un/2,pe*9.4),St.push(vi);let Or=Ur(.16,2.6,.72,ka(Ln),{faces:"x",edge:[.05,.02]});Or.translate(ie+.6+bn*ct,ii+.8,pe*6.85),Mt.push(Or),ot.push([ie+.6+bn*ct,ii+.8,pe*6.2,Ln===4?"#ff4fa3":qf[Ln][1],3.4]);let ri=Ur(1.7,1.2,.12,ka(fn),{faces:"z",edge:[.03,.03]});if(ri.translate(ie+en*.62+bn*ct,2.25,pe*7.32),Mt.push(ri),Be%2===0){let nn=ie+en-.3+bn*ct;Dt.push($t([J(nn,0,pe*5.3),J(nn,3.7,pe*5.3),J(nn,4.1,pe*4.8),J(nn,4.12,pe*4.2)],.045,{segs:14,radial:7})),ot.push([nn,4.05,pe*4.2,"#ffe2ac",1.7]),Bt.push(...vt(nn,pe*5.6,3.4+Pt()))}else{let nn=ie+en-.6+bn*ct;ft.push(gi($t([J(nn,0,pe*5.6),J(nn,1.6,pe*5.6)],.07,{segs:3,radial:6}),"#7a5a44"));for(let si=0;si<3;si++)ft.push(gi(tn(.62,.56,.62,[nn+(si-1)*.35,2+si%2*.45,pe*5.6],10),["#4f8f4a","#5fa356","#3f7d43"][si]))}}ie+=en,Be++}}let Vt=new me,F=new Xt(ms(St),d),It=new Xt(xn(Mt),u),Ct=new Xt(xn(Dt),new be({color:"#3a3440",roughness:.5,metalness:.4})),Et=new Xt(ms(ft),new be({vertexColors:!0,roughness:.95})),gt=Wm(ot,h);Vt.add(F,It,Ct,Et,gt);let dt=[-1,1].map(pe=>new Tn(ct*2,.14,3).translate(ct,.07,pe*6)),Ht=new Xt(xn(dt),new be({color:"#cbc3ba",roughness:.95}));Ht.position.x=-30,Vt.add(Ht),et.add(Vt);let Qt=new me,we=new Xt(xn(Bt),new be({color:"#3a2348",roughness:.9})),de=[];for(let pe=0;pe<ct*2;pe+=2)for(let ie of[-1,1])de.push(new Tn(.08,.7,.08).translate(pe,.35,ie*4.9));for(let pe of[-1,1])for(let ie of[.42,.68])de.push(new Tn(ct*2,.06,.05).translate(ct,ie,pe*4.9));let _n=new Xt(xn(de),new be({color:"#f3dcd0",roughness:.6}));_n.position.x=-30,Qt.add(we,_n),et.add(Qt);let Ce=new Xt(new He(150,150).rotateX(-Math.PI/2),wt);Ce.position.y=-.42,Y.add(Ce);let ur=new Xt(new He(140,140).rotateX(-Math.PI/2),new be({color:"#b9b3ae",roughness:1}));return ur.position.y=-.03,Y.add(ur),tt={world:Y,road:q,roadMat:O,roadTex:_,scroll:et,city:Vt,shore:Qt,sea2:Ce,far:ur,cityWall:F,cityGlows:gt,greenMesh:Et,walk:Ht},Y.visible=!1,t.add(Y),tt}function vt(Y,R,_){let O=[$t([J(Y,0,R),J(Y+.12,_*.5,R),J(Y+.34,_,R)],[.09,.07,.05],{segs:10,radial:7})];for(let q=0;q<8;q++){let et=q/8*Ba,X=Math.cos(et),st=Math.sin(et);O.push($t([J(Y+.34,_,R),J(Y+.34+X*.6,_+.24,R+st*.6),J(Y+.34+X*1.25,_-.28,R+st*1.25)],[.02,.13,.01],{segs:9,radial:5,flat:.25}))}return O}let Ut={studio:{sky:null,fog:[30,60],exposure:1.1,hemi:["#ffffff","#d8c4cc",.62],key:["#fffaf3",2.6,[2.6,6.2,3.4]],fill:["#ffffff",.35,[-4,2,3]],a:0,b:0,shadow:.24,contact:.62,mirror:!0},ximen:{sky:["#0d0a26","#1d1440","#3a1f5e"],fog:[9,26],exposure:1.12,fogCol:"#1c1238",hemi:["#8f7be0","#1a1030",.55],key:["#e8eaff",1.7,[2.2,6.4,3]],fill:["#ff9ad0",.5,[4,1.4,4]],a:16,b:14,shadow:.55,contact:.95,mirror:!0},crosswalk:{sky:["#2f86e0","#7fbef2","#dff0fb"],fog:[16,42],exposure:1.04,fogCol:"#dcecf8",cloud:.92,cloudCol:"#ffffff",hemi:["#d6ebff","#9a948c",.75],key:["#fff4dc",3.4,[3.6,6.4,3.2]],fill:["#cfe6ff",.4,[-4,3,2]],a:0,b:0,shadow:.4,contact:.7,mirror:!1},sunset:{sky:["#4a4a9e","#d9699a","#ffab72"],fog:[18,60],exposure:1.08,fogCol:"#ffab72",cloud:.55,cloudCol:"#ffd0a8",sun:[[-.46,.06,-.885],"#fff0cc",1],hemi:["#ffb7a0","#5a3560",.75],key:["#ffd6b0",2.3,[2.6,5.4,4.2]],fill:["#ff9a6a",1.5,[-1,1.4,-5]],a:0,b:0,shadow:.42,contact:.85,mirror:!1}},yt="studio",Q=n,I=!1,K=Ve[0],rt=[v,P,M,B];function xt(){let Y=Ut[yt];for(let[st,ut]of Object.entries(U))ut.visible=st===yt&&!I;let R=new Rt(K.stage);t.background.copy(R),v.material.uniforms.uColor.value.copy(R),v.material.uniforms.uK.value=Q?.2:0,D.userData.wet.uWetK.value=Q?.72:0,D.roughness=Q?.62:.34;let _=R.clone().multiplyScalar(.3).lerp(new Rt(K.ink),.35),O=yt==="studio"&&!I;w.color.copy(O?_:new Rt("#05030a")),w.opacity=O?.3:Y.shadow,E.color.copy(O?_.clone().multiplyScalar(.6):new Rt("#000000")),E.opacity=Y.contact,P.visible=O;let q=Y.sky||[K.stage,K.stage,"#fff6f2"];s.visible=!O;let et=s.material.uniforms;et.uTop.value.set(q[0]),et.uMid.value.set(q[1]),et.uLow.value.set(q[2]),et.uCloud.value=Y.cloud??(Y.sky?0:.8),et.uCloudCol.value.set(Y.cloudCol??"#ffffff");let X=Y.sun;et.uSunK.value=X?X[2]:0,X&&(et.uSun.value.set(...I?[1,.075,-.32]:X[0]),et.uSunCol.value.set(X[1])),wt.uniforms.uSun.value.copy(et.uSun.value).normalize(),t.fog.color.set(Y.fogCol??"#fff6f2"),Y.sky||t.fog.color.lerp(R,.35),[t.fog.near,t.fog.far]=I?Y.sky?[22,66]:[22,60]:Y.fog,i.toneMappingExposure=Y.exposure,o.hemi.color.set(Y.hemi[0]),o.hemi.groundColor.set(O?K.stage:Y.hemi[1]),o.hemi.intensity=Y.hemi[2];for(let st of["key","fill"])o[st].color.set(Y[st][0]),o[st].intensity=Y[st][1],o[st].position.set(...Y[st][2]);if(o.a.intensity=Y.a,o.a.position.set(1.4,1.5,2.6),o.b.intensity=Y.b,o.b.position.set(-2.6,1.6,1.2),I){let st=tt||ht();st.world.visible=!0;let ut=yt==="ximen",St=yt==="sunset";st.city.visible=!St,st.shore.visible=St,st.sea2.visible=St,st.far.visible=!St,st.cityGlows.visible=ut,st.cityWall.material=ut?Ot():d,st.greenMesh.visible=!ut,st.walk.material.color.set(ut?"#4a4166":"#cbc3ba"),st.far.material.color.set(ut?"#1a1430":"#c9c2bc"),st.roadMat.color.set(ut?"#4c4664":St?"#f2c4b8":"#ffffff"),st.roadMat.roughness=ut?.55:.85,st.roadMat.userData.wet.uWetK.value=ut&&Q?.6:0,u.color.setScalar(ut?1.1:.92)}else tt&&(tt.world.visible=!1),u.color.setScalar(1.05)}let pt=null;function Ot(){return pt||(pt=new be({color:"#5a4b8a",roughness:.9,emissive:"#ffffff",emissiveMap:Tt(),emissiveIntensity:.75,vertexColors:!0})),pt}function Tt(){let[Y,R]=Je(1280,1024);R.fillStyle="#000",R.fillRect(0,0,1280,1024);let _=Di(191),O=["#ffd58a","#ffedc4","#8fd6ff","#ff9ecb","#ffc46b"];for(let q=0;q<4;q++)for(let et=0;et<20;et++)_()<.5||(R.globalAlpha=.3+_()*.7,R.fillStyle=O[Math.floor(_()*O.length)],R.fillRect(et*64+13,768+q*64+13,38,36));return Xe(Y)}return{contact:M,lights:o,mirror:r,looks:Ut,set(Y,R){let _=ne(Ve,R);(_!==K||!b.geometry.attributes.position)&&S(_),K=_,yt=Y,xt()},setMirror(Y){n&&Y!==Q&&(Q=Y,xt())},setRiding(Y){I=Y,xt()},scrollTo(Y){tt&&(tt.scroll.position.x=-(Y%ct)-20,tt.roadTex.offset.x=Y/9%1,tt.roadMat.userData.wet.uWetShift.value=Y%500,s.material.uniforms.uShift.value=Y*.0012)},setAxis(Y){m.position.x=Y},needsMirror:()=>Q&&(yt==="ximen"||yt==="studio"&&!I),isAnimated:()=>yt==="sunset",renderMirror(Y){r.render(Y,tt?[...rt,tt.road]:rt)},update(Y,R){g.visible&&(m.rotation.y=Math.atan2(Y.position.x-m.position.x,Y.position.z)),wt.uniforms.uT.value=R},refreshFonts(){let Y=Gm(e);l.image=Y.image,l.needsUpdate=!0}}}function Wm(i,t){let e=i.length,n=new Float32Array(e*3),r=new Float32Array(e*3),s=new Float32Array(e),o=new Rt;i.forEach(([h,u,f,d,g],v)=>{n.set([h,u,f],v*3),o.set(d),r.set([o.r,o.g,o.b],v*3),s[v]=g});let a=new Re;a.setAttribute("position",new he(n,3)),a.setAttribute("color",new he(r,3)),a.setAttribute("size",new he(s,1));let l=new ke({uniforms:{uMap:{value:t},uH:{value:800},uK:{value:.2}},transparent:!0,depthWrite:!1,blending:Ci,toneMapped:!1,vertexShader:"attribute vec3 color; attribute float size; uniform float uH; varying vec3 vC; void main(){ vC=color; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(1024.,size*uH*projectionMatrix[1][1]*.5/-m.z); }",fragmentShader:`uniform sampler2D uMap; uniform float uK; varying vec3 vC; void main(){ float a=texture2D(uMap,gl_PointCoord).a; gl_FragColor=vec4(vC*a*uK,1.);
#include <colorspace_fragment>
}`}),c=new Kr(a,l);return c.frustumCulled=!1,c.onBeforeRender=h=>{l.uniforms.uH.value=h.getRenderTarget()?h.getRenderTarget().height:h.domElement.height},c}var Rh=i=>Math.min(1,Math.max(0,i)),qm=i=>1-Math.pow(1-Rh(i),5),xo=i=>{let t=Rh(i);return t*t*t*(t*(t*6-15)+10)},$m=[1,.82,.67,.55],Ib=.75,Lb=1e3/30,Ym=340,Zm=26,Db=2.6,Ub=58,gs={hero:[2.72,1.92],heroFlag:[2.98,2],front:[1.35,1.25],brake:[.86,.72],rear:[1.5,1.35],cockpit:[1.05,.9],top:[2.45,1.3],part:[1.45,1.15],explode:[3.45,2.4],explodeNarrow:[3.45,2.5]},Jm=[{from:[[2.9,.42,2.3],[.3,.55,0]],to:[[3.5,.7,.9],[.32,.62,0]],s:5.2},{from:[[1.55,.34,.95],[.78,.26,.05]],to:[[1.1,.48,1.25],[.66,.34,.05]],s:4.6},{from:[[-.1,.92,2.2],[-.42,.55,0]],to:[[-1.35,.72,1.95],[-.62,.48,0]],s:5},{from:[[-2.1,1.75,-1.5],[-.2,.75,0]],to:[[-2.7,1.15,.2],[-.2,.7,0]],s:5},{from:[[-.95,1.5,.35],[.35,1.02,0]],to:[[-.45,1.36,-.15],[.4,1.02,0]],s:4.4},{from:[[.6,2.9,3],[-.05,.5,0]],to:[[2.42,1.36,3.62],[-.19,.68,0]],s:5.6}];function Km(i,t={}){let e=i.parentElement,n={interact:t.onUserInteract||(()=>{}),firstFrame:t.onFirstFrame||(()=>{}),pick:t.onPickPart||(()=>{}),labels:t.onLabels||(()=>{}),ride:t.onRideTick||(()=>{}),heart:t.onHeart||(()=>{})},r=t.fonts||{display:"Georgia, serif",ui:"sans-serif"},s=!!t.reduceMotion,o=navigator.hardwareConcurrency||6,a=navigator.deviceMemory||8,l=t.tier,c=l?l==="low":o<=4||a<=4,h=c?1.5:2,u=window.matchMedia(yo);Pa(c?.62:u.matches&&window.innerWidth>900?1:.8);let f=0,d=Z=>Math.max(Ib,Math.min(window.devicePixelRatio||1,h)*$m[Z]),g=e.clientWidth||390,v=Math.max(1,e.clientHeight||600),m=new oh({canvas:i,antialias:!0,powerPreference:"high-performance"});m.setPixelRatio(d(f)),m.setSize(g,v,!1),m.toneMapping=xc,m.shadowMap.enabled=!0,m.shadowMap.type=lc,m.shadowMap.autoUpdate=!1,m.shadowMap.needsUpdate=!0;let p=new Ji,b=new qe(30,g/v,.08,140);b.position.set(2.55,1.3,3.55);let S=Xm(m,p,r,{high:!c}),w=vh(r,{high:!c}),P=w.root;p.add(P);let E=Um(w.lean);P.add(S.contact),P.add(E.pool);let M=km(p),A="hero",x=!0,y=null,T=0,L=null,D=!0,B=!0,V=0,W=0,H=null,k=t.intro&&!s?0:null,lt=null,mt="",wt=new Th(b,i,{minDistance:.75,maxDistance:8.2,onInteractStart:()=>{y=null,k=null,H&&Pt(),n.interact()},onTap:(Z,at)=>ht(Z,at),onDoubleTap:()=>st("hero",!1),onChange:()=>C()});function qt(Z){let at=ne(Ve,Z.livery),At=Z.showroom==="studio"?`studio/${at.id}`:Z.showroom;if(At===mt)return;mt=At;let _t=Fm(m,Z.showroom,Z.showroom==="studio"?at.stage:null);lt&&lt.envRT.dispose(),lt=_t,p.environment=_t.texture}let zt={studio:{beam:0,lamp:.13,tail:.1,pool:.42,add:!1},ximen:{beam:.42,lamp:.95,tail:.6,pool:.85,add:!0},crosswalk:{beam:0,lamp:.13,tail:.08,pool:.26,add:!1},sunset:{beam:.2,lamp:.65,tail:.4,pool:.55,add:!0}};function Yt(Z){let at=zt[Z.showroom],At=Z.headlight;E.beam.visible=At&&at.beam>0,E.beamMat.uniforms.uK.value=at.beam,E.lampGlow.visible=At,E.lampGlow.material.opacity=at.lamp,E.tailGlow.visible=At,E.tailGlow.material.opacity=at.tail;let _t=w.lampAt();E.lampGlow.position.set(_t[0]+.02,_t[1],0),E.beam.position.set(_t[0],_t[1],0),E.pool.visible=Z.underglow!=="off",E.poolMat.opacity=at.pool;let Jt=at.add?Ci:$i;E.poolMat.blending!==Jt&&(E.poolMat.blending=Jt,E.poolMat.needsUpdate=!0),Z.underglow!=="off"&&Z.underglow!=="rainbow"&&E.poolMat.color.set(Z.underglow)}function j(Z,at={}){let At=!L,_t=w.applyState(Z,{animate:!At&&!s&&at.animate!==!1});if(!_t.length)return;let Jt=(...Kt)=>Kt.some(ue=>_t.includes(ue));Jt("showroom","livery")&&(S.set(Z.showroom,Z.livery),qt(Z),z(Z.showroom)),Jt("showroom","headlight","underglow","model")&&Yt(Z),L={...Z},D=!0,G()}function z(Z){wt.maxDistance=W>0?{ximen:8,crosswalk:9.2}[Z]||12:8.2}let U=new xa,tt=new bt;function ct(Z,at){let At=i.getBoundingClientRect();tt.set((Z-At.left)/At.width*2-1,-((at-At.top)/At.height)*2+1),U.setFromCamera(tt,b);let _t=U.intersectObjects(Object.values(w.parts),!0);for(let Jt of _t){let Kt=Jt.object,ue=!0,rn=null;for(;Kt;){if(Kt.visible||(ue=!1),Kt.userData.part){rn=Kt.userData.part;break}Kt=Kt.parent}if(ue&&rn)return rn}return null}function ht(Z,at){if(M.st.on)return;let At=ct(Z,at);At&&(s||w.pop([At],.62),n.pick(At),G())}let vt=0,Ut=0,yt=0,Q=0,I=!1,K=0,rt=!1,xt=()=>!u.matches;function pt(){let Z=g/v;return Z>=1.1?30:Z>=.75?35:43}let Ot=pt(),Tt=0;function Y(){b.aspect=g/v,b.fov=Ot+Tt,yt>0&&xt()?b.setViewOffset(g,v,0,Math.round((yt-Ub)*.5),g,v):!xt()&&!M.st.on?b.setViewOffset(g,v,0,-Math.round(v*.035),g,v):b.clearViewOffset(),b.updateProjectionMatrix();let Z=xt()?Math.floor(K-Zm):0;Z>16&&Z<v?(m.setScissor(0,Z,g,v-Z),m.setScissorTest(!0),rt=!0):rt&&(m.setScissorTest(!1),rt=!1)}function R(){let Z=d(f);Math.abs(Z-m.getPixelRatio())>.001&&m.setPixelRatio(Z),m.setSize(g,v,!1),S.mirror.setSize(Math.min(1024,g*Z*.5),Math.min(1024,v*Z*.5)),Ot=pt(),Y()}function _(){let Z=e.clientWidth||390,at=Math.max(1,e.clientHeight||600),At=d(f);if(Z===g&&at===v&&Math.abs(At-m.getPixelRatio())<.001)return;let _t=Z/at>1!=g/v>1;g=Z,v=at,R(),_t&&!M.st.on&&st(A,!0),In.reset(),fn&&it()}function O(Z,at="instant"){let At=Math.max(0,Number(Z)||0);if(at==="animated"&&fn&&At!==yt)Ut=yt,vt=At,Q=performance.now(),I=!0,K=Math.min(K,At);else if(at==="drag")vt=yt=At,I=!1,K=Math.min(K,At);else{if(!I&&At===yt&&At===K)return;vt=yt=K=At,I=!1}Y(),at!=="drag"&&!M.st.on&&!H&&st(A,!fn,{keepAngle:fn}),G()}function q(Z,at,At,_t=v,Jt=g,Kt=vt){let ue=Math.hypot(Z[0]-at[0],Z[1]-at[1],Z[2]-at[2]),rn=Math.tan(rs.degToRad(Ot)/2),sn=xt()&&Jt===g?Math.max(.3,(_t-Kt-176)/_t):.86,zn=Math.max(At[0]/(2*rn*(Jt/_t)),At[1]/(2*rn*sn)),ye=Math.max(.86,zn/ue);return at.map((on,Dn)=>on+(Z[Dn]-on)*ye)}function et(){let Z=((P.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;P.rotation.y=Z,y=0}function X(){let Z=L&&L.rack!=="flag"?.13:0,at=So[0];return S.setAxis(at.look[0]+Z),{...at,pos:[at.pos[0]+Z,at.pos[1],at.pos[2]],look:[at.look[0]+Z,at.look[1],at.look[2]]}}function st(Z,at=!1,{keepAngle:At=!1}={}){let _t=So.find(ue=>ue.id===Z),Jt=gs[Z];if(!_t&&Z.startsWith("part:")){let ue=ki[Z.slice(5)];ue.view?(_t={...ue.view,alignBike:!0},Jt=gs.part):_t=So.find(rn=>rn.id===ue.cam)}_t||(Z="hero"),Z==="hero"&&(_t=X()),A=Z,Jt=Jt||gs[_t.id]||gs.part,Z==="hero"&&L&&L.rack==="flag"&&(Jt=gs.heroFlag),W>0&&(Jt=xt()?gs.explodeNarrow:gs.explode),_t.alignBike?et():At||(y=null);let Kt=_t.pos;if(At){let ue=wt.goalOffset();Kt=_t.look.map((zn,ye)=>zn+ue[ye]);let rn=Math.hypot(...ue),sn=Math.hypot(..._t.pos.map((zn,ye)=>zn-_t.look[ye]));Kt=_t.look.map((zn,ye)=>zn+ue[ye]/rn*sn)}wt.flyTo(q(Kt,_t.look,Jt),_t.look,at),G()}function ut(Z){x=!!Z,C()}function St(){let Z=L?L.exhaust:"stock";E.burst(Z==="ti"?46:Z==="stock"?22:36,w.exhaustTip(),ne(Bi,Z).flame,Z==="stock"?.3:1),T=1,C()}function Mt(Z){W=Z?xt()?.72:1:0,L&&z(L.showroom),k=null,Z&&et(),s&&(V=W),st("hero",s),Z&&et(),Z||n.labels(null),G()}let ot=["mirrors","windshield","controls","seat","rack","cowlR","exhaust","forkShock","wheelF","disc","caliper","shield"],ft=new N;function Dt(){if(V<.3||W===0)return;let Z=[];for(let at of ot){if(at==="windshield"&&L.windshield==="none")continue;let At=w.parts[at];ft.set(...ki[at].anchor),At.localToWorld(ft),ft.project(b),Z.push({id:at,x:(ft.x*.5+.5)*g,y:(-ft.y*.5+.5)*v})}n.labels(Z,{w:g,h:v,inset:yt,k:Rh((V-.3)/.35)})}function Bt(){H={i:0,t:0},et(),C()}function Pt(){H&&(H=null,wt.syncFromCamera(),C())}let Vt=new N,F=new N,It=new N;function Ct(Z){H.t+=Z;let at=Jm[H.i%Jm.length];if(H.t>at.s)return H.i++,H.t=0,Ct(0);let At=xo(H.t/at.s)*.5+H.t/at.s*.5,_t=g/v<.8?1.32:1;return It.set(...at.from[1]).lerp(F.set(...at.to[1]),At),Vt.set(...at.from[0]).lerp(F.set(...at.to[0]),At).sub(It).multiplyScalar(_t).add(It),b.position.copy(Vt),b.lookAt(It),!0}let Et=new N,gt=new N,dt=0;function Ht(){L&&(k=null,H=null,W=0,V=0,y=null,P.rotation.y=0,wt.enabled=!1,M.start(L),S.setRiding(!0),dt=0,Y(),Et.copy(b.position),wt.targetToVector(gt),D=!0,G())}function Qt(){M.st.on&&(M.stop(),S.setRiding(!1),P.position.set(0,0,0),w.lean.rotation.x=0,w.setSteer(0),Tt=0,Y(),wt.enabled=!0,st("hero",!0),D=!0,G())}let we=new N,de=new N;function _n(Z){let at=M.st,At=M.update(Z,Ce),_t=g/v<.8;P.position.z=at.z,P.rotation.y=-at.lean*.22,w.lean.rotation.x=at.lean,w.lean.position.y=Math.sin(Ce*38)*.0016*Math.min(1,at.speed/40),w.setSteer(at.lean*.42),ur+=at.speed/3.6/w.getWheelRadius()*Z,S.scrollTo(at.dist);let Jt=at.speed/M.top();we.set((_t?-4.5:-3.35)-Jt*.5,(_t?2.05:1.55)-Jt*.25,at.z*.72+(_t?.75:1.35)),de.set(_t?1.7:1.15,_t?.62:.8,at.z*.86),dt=Math.min(1,dt+Z/1.4);let Kt=dt<1?1-Math.pow(1-xo(dt),Z*60/8):1-Math.exp(-6*Z);Et.lerp(we,Kt),gt.lerp(de,Kt),b.position.copy(Et),Jt>.55&&!s&&(b.position.y+=Math.sin(Ce*47)*.003*Jt),b.lookAt(gt),b.rotateZ(-at.lean*.1);let ue=Jt*11;Math.abs(ue-Tt)>.02&&(Tt=ue,Y()),At&&n.heart(at.hearts),n.ride(at,M.top()),D=!0}let Ce=0,ur=0,pe=0,ie=0,Be=new Rt;function en(){w.hasFlag()&&w.waveFlag(Ce,M.st.on?Math.min(1,M.st.speed/70):0),L&&L.underglow==="rainbow"&&(Be.setHSL(Ce*.1%1,.95,.56),w.glowMat.color.copy(Be),E.poolMat.color.copy(Be)),w.spinWheels(ur);let Z=M.st.on?0:V;E.lampGlow.material.opacity=zt[L?L.showroom:"studio"].lamp*(1-Z),E.beam.visible=!!(L&&L.headlight&&zt[L.showroom].beam>0&&Z<.05),E.tailGlow.visible=!!(L&&L.headlight&&Z<.05)}function un(){en();let Z=S.looks[L?L.showroom:"studio"].fog;if(!M.st.on){let at=Math.max(0,b.position.length()-4.6);p.fog.near=Z[0]+at,p.fog.far=Z[1]+at}S.update(b,Ce),D&&(m.shadowMap.needsUpdate=!0,D=!1),S.needsMirror()&&S.renderMirror(b),rt&&(m.setScissorTest(!1),m.setClearColor(p.background,1),m.clear(!0,!1,!1),m.setScissorTest(!0)),m.render(p,b),Dt(),pe++,B=!1}function vs(Z=960,at=620,{view:At="current"}={}){let _t=m.getPixelRatio(),Jt={p:b.position.clone(),q:b.quaternion.clone(),r:P.rotation.y,f:Ot,b:Tt,e:V};if(m.setScissorTest(!1),Ot=30,b.clearViewOffset(),b.fov=30,b.aspect=Z/at,At==="hero"){P.rotation.y=0,V=0,w.place(0,0);let ue=X();b.position.set(...q(ue.pos,ue.look,L&&L.rack==="flag"?[2.95,2.1]:[2.42,1.85],at,Z,0)),b.lookAt(...ue.look),at>600&&b.setViewOffset(Z,at,0,-Math.round(at*.045),Z,at),m.shadowMap.needsUpdate=!0}b.updateProjectionMatrix(),b.updateMatrixWorld(),m.setPixelRatio(1),m.setSize(Z,at,!1),S.mirror.setSize(Z/2,at/2),en(),S.update(b,Ce),S.needsMirror()&&S.renderMirror(b),m.render(p,b);let Kt=document.createElement("canvas");return Kt.width=Z,Kt.height=at,Kt.getContext("2d").drawImage(i,0,0,Z,at),b.position.copy(Jt.p),b.quaternion.copy(Jt.q),P.rotation.y=Jt.r,V=Jt.e,Tt=Jt.b,w.place(xo(V),0),m.setPixelRatio(_t),rt=!1,R(),D=!0,fn&&un(),Kt}let In=Om({levelCount:$m.length,onChange:Z=>{f=Z,S.setMirror(Z<2),R(),B=!0}}),Ln=0,fn=!1,ii=!1,bn=!1,vi=!1,Or=!1,ri=0,nn=0,si=!1,$a=()=>fn&&!ii&&!bn&&!vi&&!document.hidden;function C(){!Ln&&$a()&&(Ln=requestAnimationFrame(Lt))}function G(){B=!0,C()}function nt(){Ln&&cancelAnimationFrame(Ln),Ln=0,ri=0,si=!1,In.interrupt()}function it(){!fn||bn||vi||(un(),nn=performance.now())}function $(Z){Ce+=Z;let at=!1;if(M.st.on?(_n(Z),at=!0):y!==null?(P.rotation.y+=(y-P.rotation.y)*(1-Math.exp(-8*Z)),Math.abs(P.rotation.y-y)<.004&&(P.rotation.y=y,y=null),D=!0,at=!0):x&&!wt.dragging&&!H&&W===0&&k===null&&(P.rotation.y+=.22*Z,D=!0,at=!0),k!==null){k+=Z/Db;let At=qm(k);V=1-xo(Math.min(1,k*1.25)),P.rotation.y=-1.5*(1-At),D=!0,at=!0,k>=1&&(k=null,V=0,P.rotation.y=0)}else if(V!==W){let At=W-V;V=Math.abs(At)<.002?W:V+Math.sign(At)*Math.min(Math.abs(At),Z/1.05),D=!0,at=!0}if(w.place(xo(V),Z)&&(D=!0,at=!0),T>0&&(M.st.on||(w.lean.position.y=Math.sin(Ce*62)*.0055*T),T=Math.max(0,T-1*Z),D=!0,at=!0,T===0&&(w.lean.position.y=0)),E.update(Z,Ce)&&(at=!0),I){let At=performance.now()-Q;yt=Ut+(vt-Ut)*qm(At/Ym),At>=Ym+60&&(yt=K=vt,I=!1),Y(),at=!0}return H?(Ct(Z),at=!0):!M.st.on&&wt.update(Z)&&(at=!0),at}function Lt(Z){Ln=0;let at=ri?Z-ri:1e3/60;ri=Z;let At=$(Math.min(at/1e3,.05)),_t=w.hasFlag()||L&&L.underglow==="rainbow"||S.isAnimated(),Jt=_t&&Z-nn>=Lb-2;B||At||Jt?(un(),nn=Z):ie++,At&&si?In.sample(at):In.interrupt(),si=At,At||_t?C():ri=0}function Nt(){$a()&&(ri=0,G())}function Gt(Z){let at=!!Z;at!==ii&&(ii=at,ii?nt():Nt())}let kt=()=>{document.hidden?nt():Nt()};document.addEventListener("visibilitychange",kt);let jt=Z=>{Z.preventDefault(),bn=!0,nt()},te=()=>{bn=!1,mt="",L&&qt(L),D=!0,rt=!1,R(),In.reset(),Nt()};i.addEventListener("webglcontextlost",jt),i.addEventListener("webglcontextrestored",te);let Zt=new ResizeObserver(()=>_());Zt.observe(e),R(),t.initialState&&j(t.initialState),st("hero",!0),k!==null&&(V=1,P.rotation.y=-1.5),w.place(xo(V),0);function ce(){fn||vi||(fn=!0,bn||(un(),nn=performance.now(),Or||(Or=!0,n.firstFrame())),Nt())}let ge=setTimeout(ce,4e3);return m.compileAsync(p,b).catch(Z=>console.warn("Shader precompile failed, falling back to on-demand compile:",Z)).then(()=>{clearTimeout(ge),ge=0,ce()}),{applyState:j,setCameraPreset:st,setBottomInset:O,setAutoSpin:ut,setSuspended:Gt,setExploded:Mt,startDirector:Bt,stopDirector:Pt,startRide:Ht,stopRide:Qt,setThrottle:Z=>{M.st.throttle=Rh(Z),C()},setSteer:Z=>{M.st.steer=Math.max(-1,Math.min(1,Z)),C()},triggerRev:St,captureFrame:vs,resize:_,refreshFonts(){w.refreshFonts(),S.refreshFonts(),G()},getScooter:()=>w,debug:{freeze(){nt(),ii=!0},step(Z,at=1){for(let At=0;At<at;At++)$(Z/at);un()},setRotation(Z){y=null,k=null,P.rotation.y=Z,D=!0},setCamera(Z,at){wt.flyTo(Z,at,!0)},partAt:ct},getPerf:()=>({tier:c?"low":"high",pixelRatio:m.getPixelRatio(),resLevel:f,governor:In.getPhase(),drawCalls:m.info.render.calls,triangles:m.info.render.triangles,programs:m.info.programs?m.info.programs.length:0,geometries:m.info.memory.geometries,textures:m.info.memory.textures,framesRendered:pe,framesSkipped:ie,scissor:rt?Math.floor(K-Zm):0,running:Ln!==0}),dispose(){vi=!0,nt(),ge&&clearTimeout(ge),document.removeEventListener("visibilitychange",kt),i.removeEventListener("webglcontextlost",jt),i.removeEventListener("webglcontextrestored",te),Zt.disconnect(),wt.dispose(),S.mirror.dispose(),lt&&lt.envRT.dispose(),m.dispose()}}}var Wt=i=>document.getElementById(i),lg=(()=>{try{return window.self!==window.top}catch{return!0}})(),Nb=()=>window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0,Fb=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Uh=new URLSearchParams(window.location.search),Ob=nl(window.location.hash),xi=Vf(),re=Ob||Lm(),ni=Eh(),Wa="model",Jn="hero",hn=null,Nr=xi.autoSpin,Zf=null;Rf(xi.muted);var vo=0,jm=0,za=null,xs=null,Xa="",Ih=0,cg=0,Bb=Wt("canvas3d"),kb=document.querySelector(".quick-dock"),kh=window.matchMedia("(prefers-reduced-motion: reduce)"),Va={cams:[...document.querySelectorAll("[data-cam]")],tabs:[...document.querySelectorAll(".tab-btn")],panes:[...document.querySelectorAll(".tab-pane")],sets:[...document.querySelectorAll("[data-set]")],toggles:[...document.querySelectorAll("[data-toggle]")].map(i=>({row:i,key:i.dataset.toggle}))},Fr=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function Ni(i,t=null){let e=Wt("toast");Fr(Wt("toastText"),i),Zf=t,Wt("toastAction").hidden=!t,e.classList.add("show"),clearTimeout(jm),jm=setTimeout(()=>e.classList.remove("show"),t?5200:2300)}function hg(){clearTimeout(vo),vo=setTimeout(()=>{vo=0,zf(re)},220)}function Qm(){vo&&(clearTimeout(vo),vo=0,zf(re))}function zb(){return{...Object.fromEntries(["applyState","setCameraPreset","setBottomInset","setAutoSpin","setSuspended","setExploded","startDirector","stopDirector","startRide","stopRide","setThrottle","setSteer","triggerRev","resize","refreshFonts","dispose"].map(t=>[t,()=>{}])),isFallback:!0,getPerf:()=>null,captureFrame(t=960,e=620){let n=document.createElement("canvas");n.width=t,n.height=e;let r=n.getContext("2d");return r.fillStyle=getComputedStyle(document.body).getPropertyValue("--stage")||"#f5b8cf",r.fillRect(0,0,t,e),n}}}function Hb(){document.body.classList.add("stage-ready");let i=Wt("stageLoader");i&&setTimeout(()=>i.remove(),450),!xi.hintSeen&&!hn&&setTimeout(()=>{!hn&&!xi.hintSeen&&(Wt("tapHint").hidden=!1)},3200)}function Jf(){xi.hintSeen||(xi.hintSeen=!0,mo({hintSeen:!0}),Wt("tapHint").hidden=!0)}Nf(re);var ug=hm(i=>gg(i)),Nh=um(),Vb=Uh.has("action"),Kf={dist:0,hearts:0},Qf={display:"Shrikhand, Georgia, serif",ui:getComputedStyle(document.body).fontFamily},Ie;try{Ie=Km(Bb,{initialState:re,reduceMotion:kh.matches,intro:!Vb&&!Uh.has("still"),tier:Uh.get("tier")||void 0,fonts:Qf,onFirstFrame:Hb,onUserInteract:()=>{ds(),pg(),hn==="show"&&lr(null,{keepCamera:!0}),Jn!=="free"&&(Jn="free",qa(),ed())},onPickPart:i=>gg(i),onLabels:(i,t)=>ug.update(i,t),onHeart:i=>{Nh.heart(i),om(i-1),Rr("tap")},onRideTick:(i,t)=>{Kf.dist=i.dist,Kf.hearts=i.hearts,Nh.update(i),cm(i.rpm,i.throttle,i.speed/t)}})}catch(i){console.error("3D stage unavailable:",i),Ie=zb(),document.body.classList.add("stage-failed");let t=Wt("stageLoaderText");t&&(t.textContent="這台裝置無法顯示 3D，但還是可以改配置和分享連結。")}document.fonts&&!document.fonts.check("40px Shrikhand")&&document.fonts.load("40px Shrikhand").then(()=>Ie.refreshFonts()).catch(()=>{});function qa(){Ie.setAutoSpin(Nr&&!hn&&(Jn==="hero"||Jn==="top"))}qa();var Ui=Rm(Wt("consoleSheet"),Wt("sheetHandle"),{initialDetent:"half",onHeightChange:(i,t)=>{cg=i,hn||Ie.setBottomInset(i,t==="animated"&&kh.matches?"instant":t),kb.style.setProperty("--sheet-h",`${i}px`),Wt("tapHint").style.setProperty("--sheet-h",`${i}px`)}}),Lh=null,Dh=()=>document.querySelectorAll(".modal-backdrop.open"),fg=()=>Ie.setSuspended(Dh().length>0);function td(i){Lh=document.activeElement,Wt(i).classList.add("open"),fg(),Wt(i).querySelector(".modal-close").focus({preventScroll:!0})}function Ha(i){let t=typeof i=="string"?Wt(i):i;!t||!t.classList.contains("open")||(t.classList.remove("open"),t.id==="posterModal"&&dg(),fg(),Lh&&Lh.isConnected&&Lh.focus({preventScroll:!0}))}function dg(){Ih++,Xa&&URL.revokeObjectURL(Xa),Xa="",xs=null,Wt("posterPreviewWrap").textContent=""}var tg=null,eg=null;function ed(){document.body.classList.toggle("closeup",!["hero","top","free"].includes(Jn));for(let i of Va.cams)i.classList.toggle("active",i.dataset.cam===Jn)}function cr(){let i=ne(Hn,re.model),{total:t,items:e}=dr(re);Nf(re),ug.setState(re),Fr(Wt("topModelTag"),i.short),Fr(Wt("topPriceTag"),yi(t)),Fr(Wt("totalPriceOut"),yi(t));let n=Cf();Wt("btnSound").setAttribute("aria-pressed",String(!n)),tg!==n&&(tg=n,Wt("btnSound").innerHTML=n?pm:dm),Wt("btnSpin").classList.toggle("on",Nr),Wt("btnSpin").setAttribute("aria-pressed",String(Nr)),Fr(Wt("garageBadge"),ni.length?String(ni.length):""),Wt("garageBadge").classList.toggle("show",ni.length>0),ed();for(let o of Va.tabs)o.classList.toggle("active",o.dataset.tab===Wa),o.dataset.tab===Wa?o.setAttribute("aria-current","true"):o.removeAttribute("aria-current");for(let o of Va.panes)o.classList.toggle("active",o.id===`pane-${Wa}`);for(let o of Va.sets){let a=String(re[o.dataset.set])===o.dataset.val;o.classList.toggle("active",a),o.setAttribute("aria-pressed",String(a))}for(let{row:o,key:a}of Va.toggles){let l=!!re[a];o.classList.toggle("on",l),o.setAttribute("aria-pressed",String(l))}let r=Wt("plateInput");document.activeElement!==r&&r.value!==re.plate&&(r.value=re.plate);let s=gm(e);eg!==s&&(eg=s,Wt("budgetBreakdown").innerHTML=s),yg()}function Fh(i,{silent:t=!1}={}){re={...i},Ie.applyState(re),cr(),hg(),t||(ps(),Rr("tap"))}function Ga(i,t){let e={...re};Fh(i,{silent:!0}),Ni(t,()=>Fh(e))}function hr(i){Jn=i,Ie.setCameraPreset(i,kh.matches),qa(),ed()}function Gb(i){let t=Gh[i];!t||hn||t===Jn||t==="hero"&&Jn==="free"||hr(t)}function pg(){document.body.classList.remove("cams-open"),Wt("btnCams").setAttribute("aria-expanded","false")}function mg(i){Wa=i,cr(),document.querySelector(".sheet-body").scrollTop=0}function gg(i){let t=ki[i];Jf(),hn&&lr(null,{keepCamera:!0}),mg(t.tab),Ui.getDetent()!=="half"&&Ui.setDetent("half",!0),hr(t.view?`part:${i}`:t.cam);let e=document.querySelector(`.tab-pane.active [data-sec="${t.sec}"]`);e&&(e.scrollIntoView({block:"start",behavior:kh.matches?"auto":"smooth"}),e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash")),ps(),Rr("tap")}var Wb={explode:"裝回去",show:"結束賞車",ride:"結束試騎"};function lr(i,{keepCamera:t=!1}={}){if(hn===i)return;let e=hn,n=null;if(e==="ride"&&(n={...Kf},Ie.stopRide(),bh(),xg()),e==="show"&&Ie.stopDirector(),hn=i,i?document.body.dataset.mode=i:delete document.body.dataset.mode,pg(),Wt("btnExplode").setAttribute("aria-pressed",String(i==="explode")),Wt("rideHud").setAttribute("aria-hidden",String(i!=="ride")),i&&Fr(Wt("modeExitText"),Wb[i]),Ie.resize(),Ie.setBottomInset(i?0:cg,"instant"),e==="explode"&&Ie.setExploded(!1),i==="explode"&&(Jf(),Ie.setExploded(!0)),i==="show"&&Ie.startDirector(),i==="ride"){Jf(),ds(),lm(re.exhaust);let r=window.matchMedia("(hover: hover) and (pointer: fine)").matches;Nh.reset(r?"按住 ↑ 加速，← → 轉彎，去撿愛心":"按住油門加速，左右傾車去撿愛心"),Ie.startRide()}!i&&!t?hr("hero"):qa(),i&&Wt("btnModeExit").focus({preventScroll:!0}),n&&n.dist>30&&Ni(`騎了 ${Lf(n.dist)}，撿到 ${n.hearts} 顆愛心`)}var kn={go:!1,left:!1,right:!1};function Oh(){Ie.setThrottle(kn.go?1:0),Ie.setSteer((kn.right?1:0)-(kn.left?1:0)),Wt("padGo").classList.toggle("held",kn.go),Wt("padLeft").classList.toggle("held",kn.left),Wt("padRight").classList.toggle("held",kn.right),kn.go&&setTimeout(()=>Nh.hideTip(),1800)}function xg(){kn.go=kn.left=kn.right=!1,Oh()}function $f(i,t){let e=Wt(i),n=r=>s=>{if(s.cancelable&&s.preventDefault(),r)try{e.setPointerCapture(s.pointerId)}catch{}kn[t]!==r&&(kn[t]=r,r&&Rr("tap"),Oh())};e.addEventListener("pointerdown",n(!0));for(let r of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(r,n(!1));e.addEventListener("contextmenu",r=>r.preventDefault())}var Ch={ArrowUp:"go",KeyW:"go",Space:"go",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},ng=0;function ig(){ds(),Ie.triggerRev(),Pf(re.exhaust);let i=Wt("btnRev");i.classList.remove("is-revving"),i.offsetWidth,i.classList.add("is-revving"),clearTimeout(ng),ng=setTimeout(()=>i.classList.remove("is-revving"),950)}function vg(){ds();let i=Xh(re);Ga(i,`${ne(Hn,i.model).short}，${ne(Ve,i.livery).short}`),!hn&&Jn!=="hero"&&hr("hero"),Ie.triggerRev(),Pf(i.exhaust)}var zh=()=>`${location.origin==="null"?"":location.origin}${location.pathname}${Eo(re)}`;function rg(){Wt("shareQr").innerHTML=Sm(zh()),td("shareModal")}async function Xb(){history.replaceState(null,"",Eo(re));try{await navigator.clipboard.writeText(zh()),Ni("已複製連結")}catch{Ni("無法自動複製，請複製網址列的連結")}Rr("tap")}async function sg(){let i=Wt("posterPreviewWrap");dg();let t=Ih;td("posterModal"),i.innerHTML='<p class="poster-loading">正在製作海報</p>',Wt("btnSharePoster").disabled=!0,Wt("btnDownloadPoster").disabled=!0;try{await new Promise(r=>setTimeout(r,30));let{blob:e}=await Em(Ie,re,zh());if(t!==Ih)return;xs=e,Xa=URL.createObjectURL(e),i.innerHTML=`<img src="${Xa}" alt="改裝海報：${fo(ne(Hn,re.model).short)}" />`,Wt("btnSharePoster").disabled=!1,Wt("btnDownloadPoster").disabled=!1;let n=!!(navigator.canShare&&navigator.canShare({files:[new File([e],"a.png",{type:"image/png"})]}));Wt("btnSharePoster").style.display=n?"":"none",Wt("btnDownloadPoster").classList.toggle("primary",!n)}catch(e){console.error(e),t===Ih&&(i.innerHTML='<p class="poster-loading">海報沒有做成功，請關掉再試一次。</p>')}}function Bh(){Wt("garageCountLabel").textContent=`${ni.length} / 12`,Wt("garageList").innerHTML=ni.length?ni.map(i=>`
      <div class="garage-card">
        ${i.thumb?`<img class="g-thumb" src="${i.thumb}" alt="" />`:'<span class="g-thumb"></span>'}
        <div class="g-info"><strong>${fo(i.name)}</strong><small>${ne(Hn,i.state.model).short}，${yi(dr(i.state).total)}</small></div>
        <div class="g-actions">
          <button type="button" class="btn-chip" data-load-garage="${fo(i.id)}">載入</button>
          <button type="button" class="btn-chip icon" data-del-garage="${fo(i.id)}" aria-label="刪除 ${fo(i.name)}">${mm}</button>
        </div>
      </div>`).join(""):'<p class="garage-empty">還沒有存車。改到喜歡的樣子，按上面的「存進車庫」。</p>',Wt("presetList").innerHTML=el.map(i=>`
    <button type="button" class="preset-card" data-load-preset="${i.id}">
      <span class="preset-chip" style="background:${xm(ne(Ve,i.state.livery))}"></span>
      <span><strong>${i.name}</strong><small>${i.tag}，${yi(dr(i.state).total)}</small></span>
    </button>`).join("")}function jf(){Wt("garageNameInput").value=`${ne(Hn,re.model).short} ${re.plate}`,Bh(),td("garageModal")}function qb(){let i=(Wt("garageNameInput").value||"").trim()||`${ne(Hn,re.model).short} ${re.plate}`,t=Ie.captureFrame(264,180,{view:"hero"}).toDataURL("image/jpeg",.82),e=Hf({name:i,thumb:t,state:re});ni=e.list,Bh(),cr(),Rr("heavy"),Ni(`已存進車庫：${e.item.name}`)}var $b=!Ie.isFallback&&nm(),og=0,ag="",Ph="";function yg(){if(!$b)return;let i=Wt("linkAR");i.hidden=!1;let t=Eo({...re,showroom:"studio"});Wa!=="spec"||t===ag||(i.removeAttribute("href"),Fr(Wt("arText"),"正在準備 AR 模型"),clearTimeout(og),og=setTimeout(async()=>{try{let e=await Tf(re,Qf);Ph&&URL.revokeObjectURL(Ph),Ph=URL.createObjectURL(e),ag=t,i.href=`${Ph}#allowsContentScaling=1`,i.download="vespa-pride.usdz",Fr(Wt("arText"),"用 AR 把車停在你面前")}catch(e){console.error("AR export failed:",e),i.hidden=!0}},700))}function Yb(){if(lg||Nb()||xi.installDismissed)return;let i=Wt("installBanner"),t=Wt("btnInstallApp");window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),za=e,t.hidden=!1,i.hidden=!1}),Fb()&&xi.visits>1&&(Wt("installHint").textContent="按分享，選「加入主畫面」，沒網路也能改車",i.hidden=!1),t.addEventListener("click",async()=>{if(!za)return;za.prompt();let{outcome:e}=await za.userChoice;za=null,i.hidden=!0,e==="accepted"&&Ni("已加到主畫面")}),Wt("btnDismissInstall").addEventListener("click",()=>{i.hidden=!0,mo({installDismissed:!0})})}function Zb(){document.addEventListener("click",t=>{let e=r=>t.target.closest(r),n;if(n=e("[data-cam]")){hr(n.dataset.cam),ps();return}if(n=e(".tab-btn")){mg(n.dataset.tab),Ui.getDetent()==="collapsed"&&Ui.setDetent("half",!0),ps();return}if(n=e("[data-set]")){let r=n.dataset.set;ds(),Fh({...re,[r]:n.dataset.val}),Gb(r),r==="exhaust"&&ig();return}if(n=e("[data-toggle]")){let r=n.dataset.toggle;Fh({...re,[r]:!re[r]});return}if(n=e("[data-load-garage]")){let r=ni.find(s=>s.id===n.dataset.loadGarage);r&&(Ha("garageModal"),Ga({...r.state},`已載入 ${r.name}`));return}if(n=e("[data-del-garage]")){let r=ni.find(s=>s.id===n.dataset.delGarage);ni=Dm(n.dataset.delGarage),Bh(),cr(),r&&Ni(`已刪除 ${r.name}`,()=>{ni=Hf(r).list,Bh(),cr()});return}if(n=e("[data-load-preset]")){let r=el.find(s=>s.id===n.dataset.loadPreset);r&&(Ha("garageModal"),Ga({...r.state},`已套用 ${r.name}`),hr("hero"));return}(n=e("[data-close-modal]"))&&Ha(n.dataset.closeModal)}),document.querySelectorAll(".modal-backdrop").forEach(t=>t.addEventListener("click",e=>{e.target===t&&Ha(t)})),Wt("plateInput").addEventListener("input",t=>{let e=t.target.value.toUpperCase().replace(/[^A-Z0-9\-\s]/g,"").slice(0,10);t.target.value!==e&&(t.target.value=e),re={...re,plate:wo(e)},Ie.applyState(re),Jn!=="rear"&&hr("rear"),hg(),yg()}),Wt("plateInput").addEventListener("blur",()=>cr());let i=(t,e)=>Wt(t).addEventListener("click",e);i("btnRide",()=>lr("ride")),i("btnExplode",()=>{lr("explode"),ps()}),i("btnRev",ig),i("btnRandom",vg),i("btnCams",()=>{let t=document.body.classList.toggle("cams-open");Wt("btnCams").setAttribute("aria-expanded",String(t))}),i("btnModeExit",()=>lr(null)),i("btnShow",()=>lr("show")),i("btnPoster",sg),i("btnSpecPoster",sg),i("btnShare",rg),i("btnSpecShare",rg),i("btnCopyLink",Xb),i("btnGarage",jf),i("btnSaveGarageQuick",jf),i("btnSaveToGarage",qb),i("btnReset",()=>{Ga({...Wh,showroom:re.showroom,plate:re.plate},"已改回原廠"),hr("hero")}),i("toastAction",()=>{let t=Zf;Zf=null,Wt("toast").classList.remove("show"),t&&t()}),i("btnSound",()=>{let t=!Cf();Rf(t),mo({muted:t}),t||(ds(),ps()),cr(),Ni(t?"聲音已關閉":"聲音已打開")}),i("btnSpin",()=>{Nr=!Nr,mo({autoSpin:Nr}),Nr&&Jn!=="hero"?hr("hero"):qa(),cr()}),i("btnSharePoster",async()=>{if(xs)try{await Am(xs,re.plate,zh())||Of(xs,re.plate)}catch{}}),i("btnDownloadPoster",()=>{xs&&(Of(xs,re.plate),Ni("海報已下載"))}),$f("padGo","go"),$f("padLeft","left"),$f("padRight","right"),window.addEventListener("keydown",t=>{if(t.key==="Escape"){let e=Dh();e.length?e.forEach(n=>Ha(n)):hn&&lr(null);return}if(t.key==="Tab"&&Dh().length){let e=[...Dh()[0].querySelectorAll("button:not(:disabled), input")].filter(s=>s.offsetParent);if(!e.length)return;let n=e[0],r=e[e.length-1];t.shiftKey&&document.activeElement===n?(t.preventDefault(),r.focus()):!t.shiftKey&&document.activeElement===r&&(t.preventDefault(),n.focus());return}hn==="ride"&&Ch[t.code]&&(t.preventDefault(),t.repeat||(kn[Ch[t.code]]=!0,Oh()))}),window.addEventListener("keyup",t=>{hn==="ride"&&Ch[t.code]&&(t.preventDefault(),kn[Ch[t.code]]=!1,Oh())}),window.addEventListener("blur",()=>{hn==="ride"&&xg()}),Wt("sheetHandle").addEventListener("keydown",t=>{let e=["collapsed","half","expanded"],n=e.indexOf(Ui.getDetent());if(t.key==="ArrowUp")Ui.setDetent(e[Math.min(2,n+1)],!0);else if(t.key==="ArrowDown")Ui.setDetent(e[Math.max(0,n-1)],!0);else if(t.key==="Enter"||t.key===" ")Ui.setDetent(e[(n+1)%3],!0);else return;t.preventDefault()}),window.addEventListener("hashchange",()=>{let t=nl(window.location.hash);t&&Ga(t,"已打開分享的車")}),document.addEventListener("visibilitychange",()=>{document.hidden&&(Qm(),hn==="ride"&&lr(null))}),window.addEventListener("pagehide",Qm)}function Jb(){if(!("serviceWorker"in navigator)||location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1")return;navigator.serviceWorker.controller&&!lg&&navigator.serviceWorker.addEventListener("controllerchange",()=>Ni("有新版本，重新整理就會更新"),{once:!0});let i=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(t=>console.warn("SW register failed:",t))};document.readyState==="complete"?i():window.addEventListener("load",i,{once:!0})}xi.visits=(xi.visits||0)+1;mo({visits:xi.visits});cr();Zb();Yb();Jb();var Yf=Uh.get("action");Yf==="random"?vg():Yf==="garage"?jf():Yf==="ride"&&lr("ride");window.__VESPA_APP__={getState:()=>({...re}),getBudget:()=>dr(re),getDetent:()=>Ui.getDetent(),setDetent:i=>Ui.setDetent(i,!1),getGarageCount:()=>ni.length,isAutoSpin:()=>Nr,getMode:()=>hn,getCamera:()=>Jn,scene:Ie,buildUsdz:()=>Tf(re,Qf),getPerf:()=>Ie.getPerf()};})();
