window.FV_JS="2026-12-05-a";window.addEventListener("error",function(e){window.__fvErr=(e.message||"error")+" (line "+e.lineno+")"});
(function(){
var NEED=["g_ab","hbody_ml","hlang","htitle","pgC","mt7","c_m","hdlg","hlp","locr","lguide","g_th","bn","ynl","ndlg","bda","pgR","pgM","pgG","aform","cform","wf","sf","f_wk","f_file","lsd","cldg","mt6","bbar","gt","gm","gf","greet","greetTx","cnt","cnt2","ctdlg","ctcx","verS"];
var miss=NEED.filter(function(i){return !document.getElementById(i)});
if(miss.length){var g0=document.getElementById("gt"),m0=document.getElementById("gm");if(g0)g0.textContent="Files do not match";if(m0)m0.textContent="index.html is older than script.js (missing: "+miss.join(", ")+"). Upload all the files again from the same download, then refresh.";window.__fvOk=true;return}
["ver","verS"].forEach(function(i){var e=document.getElementById(i);if(e)e.textContent="Version "+window.FV_JS});
var cust=[],filter="all",editId=null,store=null,KEY="cable_customers_v1",provs=[],prov="",pstore=null,DEF=["Kerala Vision","Asianet"],PK="cable_providers_v1";
var now=new Date(),ym=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
var $=function(i){return document.getElementById(i)};
function greetSet(){var h=new Date().getHours(),k=h>=5&&h<12?0:h>=12&&h<17?1:2,g=$("greet");if(g.dataset.k===String(k))return;g.dataset.k=String(k);g.className="greet "+["gr-m","gr-a","gr-e"][k];$("greetTx").textContent=["Good morning","Good afternoon","Good evening"][k]}
greetSet();setInterval(greetSet,6e4);
$("cnt").onclick=$("cnt2").onclick=function(){$("ctdlg").showModal()};
$("ctcx").onclick=function(){$("ctdlg").close()};
(function(){var ua=navigator.userAgent||"",to="antonykj8891@gmail.com",a=$("ct_em"),android=/Android/i.test(ua),fx=/Firefox|Fennec|Focus/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1),web=a.getAttribute("data-web");
  if(android&&!fx)a.href="intent:"+to+"#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;end";
  else if(ios)a.href="googlegmail:///co?to="+encodeURIComponent(to);
  a.onclick=function(e){if(!android&&!ios){e.preventDefault();window.open(web,"_blank","noopener");return}if(android&&fx)return;
    var left=false,f=function(){if(document.hidden)left=true};document.addEventListener("visibilitychange",f);
    setTimeout(function(){document.removeEventListener("visibilitychange",f);if(!left&&!document.hidden)location.href="mailto:"+to},2000)}})();
 $("mon").textContent=now.toLocaleString("en",{month:"long",year:"numeric"});

function lsLoad(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
function lsSave(){try{localStorage.setItem(KEY,JSON.stringify(cust))}catch(e){}}

function status(c){
  if((c.paid||[]).indexOf(ym)>-1)return"paid";
  return now.getDate()>(+c.day||1)?"over":"due";
}
function addYear(s){var p=(s||"").split("-").map(Number);if(p.length<3||!p[0])return"";var d=new Date(p[0]+1,p[1]-1,p[2]);if(d.getMonth()!==p[1]-1)d=new Date(p[0]+1,p[1],0);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
var cfg={biz:"Fancy Vision",upi:"",payee:"",soon:30,foot:""},cfgdoc=null,qc=null,ymd=ds(now),soonD=ds(new Date(now.getTime()+30*864e5));
function ds(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
var role="admin",pkgs=[],pkstore=null,areaF="",cc=null,rrows=[],rtit="",Q=String.fromCharCode(34);
function applyRole(){var d=role==="admin"?"":"none";["imp","bx","bpk","bst","mt3","mt4","mt5","mt6","mt7","bac","bsel","bbin","dl_t1","dl_t2","dl_t3","dl_t4","dl_t7","dl_t8"].forEach(function(i){$(i).style.display=d});if(window.FB)$("bst").style.display="none"}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(m){return"&#"+m.charCodeAt(0)+";"})}
function save(n,d){try{var b=(d instanceof Blob||d instanceof ArrayBuffer||ArrayBuffer.isView(d))?new Blob([d]):new Blob([d],{type:"text/plain;charset=utf-8"});var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},1000)}catch(e){$("st").textContent="Download failed."}}
function csvq(v){v=String(v==null?"":v);return /[,\n\r]/.test(v)||v.indexOf(Q)>-1?Q+v.split(Q).join(Q+Q)+Q:v}
$("bx").onclick=function(){log(null,"Exported backup");try{localStorage.setItem("cable_bk_v1",ymd)}catch(e){}bkCheck();var h=["Name","Phone","Box no.","Address","Amount","Due day","Notes","Provider","Start date","Expiry date","Area","Package","Paid months","MAC ID"];var r=[h].concat(cust.map(function(c){return[c.name,c.phone,c.box,c.addr,c.amt,c.day,c.note,c.prov,c.start,c.exp,c.area,c.pkg,(c.paid||[]).join(";"),c.mac]}));save("customers-backup-"+ymd+".csv","\ufeff"+r.map(function(x){return x.map(csvq).join(",")}).join("\r\n"))};
function lsPk(){try{return JSON.parse(localStorage.getItem("cable_pkgs_v1")||"[]")}catch(e){return[]}}
function pkSave(){try{localStorage.setItem("cable_pkgs_v1",JSON.stringify(pkgs))}catch(e){}}
function fillPkg(v){var s=$("f_pkg");s.innerHTML="";var o=document.createElement("option");o.value="";o.textContent="No package";s.appendChild(o);pkgs.forEach(function(p){var e=document.createElement("option");e.value=p.name;e.textContent=p.name+" ("+p.price+")";s.appendChild(e)});s.value=v||""}
function lrow(L,txt,bt,fn){var r=document.createElement("div");r.className="r";r.style.margin="6px 0";var t=document.createElement("span");t.textContent=txt;var b=document.createElement("button");b.textContent=bt;b.style.padding="4px 8px";b.onclick=fn;r.appendChild(t);r.appendChild(b);L.appendChild(r)}
function pkRender(){var L=$("pkl");L.innerHTML="";pkgs.forEach(function(p){lrow(L,p.name+" · "+p.price,"Delete",function(){if(pkstore)pkstore.doc(p.id).delete();else{pkgs=pkgs.filter(function(x){return x!==p});pkSave();pkRender()}})})}
$("bpk").onclick=function(){pkRender();$("kdlg").showModal()};
$("pkok").onclick=function(){var n=$("pk_n").value.trim(),pr=parseFloat($("pk_p").value);if(!n||!(pr>=0))return;if(pkstore)pkstore.doc().set({name:n,price:pr});else{pkgs.push({id:"l"+Date.now(),name:n,price:pr});pkSave();pkRender()}$("pk_n").value="";$("pk_p").value=""};
$("f_pkg").onchange=function(){var p=pkgs.filter(function(x){return x.name===$("f_pkg").value})[0];if(p)$("f_amt").value=p.price};
function fillAreas(){var a=[];cust.forEach(function(c){if(c.area&&a.indexOf(c.area)<0)a.push(c.area)});a.sort();if(a.indexOf(areaF)<0)areaF="";var k=a.join("|"),s=$("af");if(s.dataset.k===k)return;s.dataset.k=k;s.innerHTML="";var o=document.createElement("option");o.value="";o.textContent="All areas";s.appendChild(o);var dl=$("arl");dl.innerHTML="";a.forEach(function(x){var e=document.createElement("option");e.value=x;e.textContent=x;s.appendChild(e);var f=document.createElement("option");f.value=x;dl.appendChild(f)});s.value=areaF}
$("af").onchange=function(){areaF=this.value;render()};
function repRow(t,n,pd,col,due){var r=document.createElement("div");r.className="c";var h=document.createElement("div");h.className="n";h.textContent=t;var x=document.createElement("div");x.className="m";x.textContent=pd+" of "+n+" paid · collected "+col.toLocaleString()+" · pending "+due.toLocaleString();var b=document.createElement("div");b.style.cssText="height:8px;border-radius:4px;background:var(--erb);margin-top:6px;overflow:hidden";var f=document.createElement("div");f.style.cssText="height:100%;background:var(--ok);width:"+(col+due?Math.round(col/(col+due)*100):0)+"%";b.appendChild(f);r.appendChild(h);r.appendChild(x);r.appendChild(b);$("rb").appendChild(r)}
function rep(){var m=$("r_m").value||ym;$("rb").innerHTML="";var T=[0,0,0,0],R=[];allProvs().concat([""]).forEach(function(p){var L=cust.filter(function(c){return(c.prov||"").trim().toLowerCase()===String(p).toLowerCase()&&(!c.start||c.start.slice(0,7)<=m)});if(!L.length)return;var pd=0,col=0,due=0;L.forEach(function(c){var a=+c.amt||0;if((c.paid||[]).indexOf(m)>-1){pd++;col+=a}else due+=a});T[0]+=L.length;T[1]+=pd;T[2]+=col;T[3]+=due;R.push([p||"No provider",L.length,pd,col,due])});repRow("All providers",T[0],T[1],T[2],T[3]);R.forEach(function(x){repRow(x[0],x[1],x[2],x[3],x[4])});yearChart(m)}
$("brp").onclick=function(){$("r_m").value=ym;rep();$("rdlg").showModal()};
$("r_m").oninput=rep;
function cl(){var L=$("cl"),a=cc.cp||[];L.innerHTML="";if(!a.length){var e=document.createElement("div");e.className="m";e.textContent="No complaints logged.";L.appendChild(e)}for(var i=a.length-1;i>=0;i--)(function(x){lrow(L,fmt(x.d)+" · "+x.t+(x.r?" (resolved"+(x.ts&&x.rts?" in "+dur(x.rts-x.ts):"")+")":" (open"+(x.ts?" "+dur(Date.now()-x.ts):"")+")"),x.r?"Reopen":"Resolve",function(){x.r=!x.r;x.rts=x.r?Date.now():0;log(cc,x.r?"Complaint resolved":"Complaint reopened");persist(cc);cl();render()})})(a[i])}
function cmp(c){cc=c;$("ct").textContent="Complaints · "+(c.name||"");cl();$("cdlg").showModal()}
$("cok").onclick=function(){var t=$("c_t").value.trim();if(!t)return;log(cc,"Complaint logged");cc.cp=(cc.cp||[]).concat([{d:ymd,ts:Date.now(),t:t,r:false}]);persist(cc);$("c_t").value="";cl();render()};
function renew(c){log(c,"Renewed connection");var base=c.exp&&c.exp>ymd?c.exp:ymd;c.exp=addYear(base);c.rn=(c.rn||0)+1;persist(c);render()}
function rcpt(c){var pd=(c.pd||{})[ym]||ymd;rtit=(cfg.biz||"Fancy Vision")+" - Payment Receipt";rrows=[["Receipt no.",ym.replace("-","")+"-"+String(c.id).slice(-4).toUpperCase()],["Date",fmt(pd)],["Customer",c.name],["Phone",c.phone||"-"],["Box no.",c.box||"-"],["Provider",c.prov||"-"],["Area",c.area||"-"],["Package",c.pkg||"-"],["For month",ym],["Amount paid",c.amt||0]].concat(cfg.foot?[["Note",cfg.foot]]:[]);var R=$("rc");R.innerHTML="";var h=document.createElement("div");h.style.cssText="font-weight:700;font-size:18px;margin-bottom:8px";h.textContent=rtit;R.appendChild(h);rrows.forEach(function(x){var r=document.createElement("div");r.className="r";r.style.cssText="padding:4px 0;border-bottom:1px solid var(--bd)";var a=document.createElement("span");a.className="m";a.textContent=x[0];var b=document.createElement("b");b.textContent=x[1];r.appendChild(a);r.appendChild(b);R.appendChild(r)});$("vdlg").showModal()}
$("vp").onclick=function(){window.print()};
$("vs").onclick=function(){var h='<!DOCTYPE html><meta charset="utf-8"><title>Receipt</title><body style="font-family:sans-serif;max-width:360px;margin:20px auto"><h2>'+rtit+'</h2><table style="width:100%;border-collapse:collapse">'+rrows.map(function(x){return'<tr><td style="padding:4px;border-bottom:1px solid #ddd;color:#666">'+esc(x[0])+'</td><td style="padding:4px;border-bottom:1px solid #ddd;text-align:right"><b>'+esc(x[1])+'</b></td></tr>'}).join("")+'</table>';save("receipt-"+rrows[0][1]+".html",h)};
function stRender(){var L=$("stl");L.innerHTML="";(auth.staff||[]).forEach(function(s){lrow(L,s.u,"Delete",function(){saveAuth(Object.assign({},auth,{staff:auth.staff.filter(function(x){return x!==s})})).then(stRender)})})}
$("bst").onclick=function(){stRender();$("st_e").textContent="";$("sdlg").showModal()};
$("stok").onclick=function(){var u=$("st_u").value.trim().toLowerCase(),p=$("st_p").value;if(!u||p.length<6){$("st_e").textContent="Enter a username and a password of at least 6 characters.";return}if(u===auth.u||(auth.staff||[]).some(function(x){return x.u===u})){$("st_e").textContent="That username is already used.";return}var salt=rnd();sha(salt+"|"+p).then(function(h){return saveAuth(Object.assign({},auth,{staff:(auth.staff||[]).concat([{u:u,salt:salt,ph:h}])}))}).then(function(){$("st_u").value="";$("st_p").value="";$("st_e").textContent="";stRender()})};
[["kcx","kdlg"],["rcx","rdlg"],["ccx","cdlg"],["scx","sdlg"],["vcx","vdlg"],["gcx","gdlg"],["qcx","qdlg"],["acx","adlg"],["bcx","bdlg"],["mcx","mdlg"],["ycx","ydlg"],["clx","cldg"],["ncx","ndlg"],["hcx","hdlg"]].forEach(function(x){$(x[0]).onclick=function(){$(x[1]).close()}});
function lsCfg(){try{return JSON.parse(localStorage.getItem("cable_cfg_v1")||"{}")}catch(e){return{}}}
function applyCfg(){applyDesign(cfg.design||"");$("biz").textContent=cfg.biz||"Fancy Vision";document.title=cfg.biz||"Fancy Vision";soonD=ds(new Date(now.getTime()+(+cfg.soon||30)*864e5));render()}
$("bgs").onclick=function(){$("g_e").textContent="";$("g_cp").value="";$("g_np").value="";$("g_biz").value=cfg.biz||"Fancy Vision";$("g_upi").value=cfg.upi||"";$("g_pay").value=cfg.payee||"";$("g_soon").value=cfg.soon||30;$("g_foot").value=cfg.foot||"";$("gdlg").showModal()};
$("gsv").onclick=function(){cfg={biz:$("g_biz").value.trim(),upi:$("g_upi").value.trim(),payee:$("g_pay").value.trim(),soon:Math.min(365,Math.max(1,parseInt($("g_soon").value,10)||30)),foot:$("g_foot").value.trim(),design:cfg.design||"",autoBackup:$("g_ab").checked};if(cfgdoc)cfgdoc.set(cfg);else{try{localStorage.setItem("cable_cfg_v1",JSON.stringify(cfg))}catch(e){}}applyCfg();$("g_ok").textContent="Saved.";setTimeout(function(){$("g_ok").textContent=""},2500);var np=$("g_np").value;if(np){if(np.length<6){$("g_e").textContent="New password must be at least 6 characters.";return}if(window.FB){var fu=FB.auth.currentUser;fu.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(fu.email,$("g_cp").value)).then(function(){return fu.updatePassword(np)}).then(function(){log(null,"Changed admin password");$("g_cp").value="";$("g_np").value="";$("gdlg").close()}).catch(function(){$("g_e").textContent="Current password is wrong, or the new one is too weak."});return}sha(auth.salt+"|"+$("g_cp").value).then(function(h){if(h!==auth.ph){$("g_e").textContent="Current password is wrong.";return}return sha(auth.salt+"|"+np).then(function(n){return saveAuth(Object.assign({},auth,{ph:n}))}).then(function(){log(null,"Changed admin password");$("g_cp").value="";$("g_np").value="";$("gdlg").close()})});return}$("gdlg").close()};
function payQR(c){qc=c;var amt=+c.amt||0;$("qt").textContent=(c.name||"")+" · "+(amt?amt:"amount not set");$("qb").innerHTML="";
  if(!cfg.upi){$("qm").textContent=role==="admin"?"Set your UPI ID in Settings first.":"Ask the admin to set the UPI ID in Settings.";$("qb").style.display="none"}
  else{$("qb").style.display="inline-block";var link="upi://pay?pa="+encodeURIComponent(cfg.upi)+"&pn="+encodeURIComponent(cfg.payee||cfg.biz||"Fancy Vision")+(amt?"&am="+amt.toFixed(2):"")+"&cu=INR&tn="+encodeURIComponent("Cable "+ym+" "+(c.box||c.name||""));
    if(window.QRCode)new QRCode($("qb"),{text:link,width:220,height:220});else $("qb").textContent=link;
    $("qm").textContent="Scan with any UPI app to pay "+cfg.upi+". Check the payment in your UPI app before marking it paid."}
  $("qok").style.display=status(c)==="paid"?"none":"";$("qdlg").showModal()}
$("qok").onclick=function(){togglePaid(qc);$("qdlg").close()};
function curTheme(){return document.documentElement.getAttribute("data-theme")||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}
function setTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("cable_theme_v1",t)}catch(e){}$("th").textContent=t==="dark"?"Light mode":"Dark mode"}
try{var t0=localStorage.getItem("cable_theme_v1");if(t0)document.documentElement.setAttribute("data-theme",t0)}catch(e){}
$("th").textContent=curTheme()==="dark"?"Light mode":"Dark mode";
$("th").onclick=function(){setTheme(curTheme()==="dark"?"light":"dark")};
function showTab(n){if(curTab===2&&n!==2&&$("q").value){$("q").value="";render()}curTab=n;["pgD","pgS","pgA","pgR","pgM","pgG","pgC"].forEach(function(id,i){$(id).style.display=n===i+1?"":"none"});[1,2,3,4,5,6,7].forEach(function(i){$("mt"+i).className=n===i?"on":""});
  if(n===3){$("am").textContent="";if(role==="admin"){formTo("inline");openDlg(null,true)}}
  if(n===4){if(!$("r_m").value)$("r_m").value=ym;rep()}
  if(n===7){if(!$("c_m").value)$("c_m").value=ym;cLim=100;colRep()}
  if(n===5){var ma=$("m_a").value;mAreas();$("m_a").value=ma;if(!$("m_x").value){$("m_k").value="Outage";$("m_t").value="";mGen()}else mList()}
  if(n===6){$("g_biz").value=cfg.biz||"Fancy Vision";$("g_upi").value=cfg.upi||"";$("g_pay").value=cfg.payee||"";$("g_soon").value=cfg.soon||30;$("g_foot").value=cfg.foot||"";$("g_ab").checked=cfg.autoBackup!==false;$("g_e").textContent="";$("g_cp").value="";$("g_np").value=""}
  window.scrollTo(0,0)}
$("mt1").onclick=function(){showTab(1)};
$("mt2").onclick=function(){showTab(2)};
$("mt3").onclick=function(){showTab(3)};
$("mt4").onclick=function(){showTab(4)};
$("mt5").onclick=function(){showTab(5)};
$("mt6").onclick=function(){showTab(6)};
$("mt7").onclick=function(){showTab(7)};
var me="",astore=null,acts=[],dupOk=false,lastAct=Date.now();
["click","keydown","touchstart","mousemove"].forEach(function(e){document.addEventListener(e,function(){lastAct=Date.now()},true)});
function doLogout(){document.querySelectorAll("dialog[open]").forEach(function(d){d.close()});if(window.FB){FB.auth.signOut()}try{sessionStorage.removeItem(SK)}catch(e){}$("app").style.display="none";showGate("login")}
function dur(ms){var h=ms/36e5;return h<1?"under 1 hour":h<48?Math.round(h)+" hours":Math.round(h/24)+" days"}
function lsActs(){try{return JSON.parse(localStorage.getItem("cable_acts_v1")||"[]")}catch(e){return[]}}
function log(c,txt){var e={t:new Date().toISOString(),u:me||role,a:txt+(c&&c.name?" - "+c.name:"")};if(astore)astore.doc().set(e);else{acts.unshift(e);acts=acts.slice(0,300);try{localStorage.setItem("cable_acts_v1",JSON.stringify(acts))}catch(x){}}}
function acRender(){var L=$("acl");L.innerHTML="";acts.slice().sort(function(a,b){return a.t<b.t?1:-1}).slice(0,150).forEach(function(e){var r=document.createElement("div");r.className="m";r.style.cssText="padding:4px 0;border-bottom:1px solid var(--bd)";r.textContent=new Date(e.t).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})+" · "+e.u+" · "+e.a;L.appendChild(r)});if(!acts.length)L.textContent="No activity yet."}
$("bac").onclick=function(){acRender();$("adlg").showModal()};
function setCs(c,v){log(c,v?(v==="disc"?"Disconnected":"Paused"):"Reconnected");c.cs=v;persist(c);render()}
function bkCheck(){bellUpdate();if(curTab===7)colRep();if(sumP&&cust.length){sumP=0;showSum()}var n=$("bkn"),b="";try{b=localStorage.getItem("cable_bk_v1")||""}catch(e){}if(role!=="admin"||!cust.length||b===ymd){n.style.display="none";return}if(cfg.autoBackup!==false&&!autoDone){autoDone=true;setTimeout(function(){$("bx").click()},800)}var d=b?Math.round((new Date(ymd+"T00:00:00")-new Date(b+"T00:00:00"))/864e5):0;n.innerHTML="";var t=document.createElement("div");t.textContent=b?"Last backup was "+d+" days ago.":"No backup downloaded yet.";var bt=document.createElement("button");bt.className="p";bt.textContent="Download today\u2019s backup";bt.style.marginTop="6px";bt.onclick=function(){$("bx").click()};n.appendChild(t);n.appendChild(bt);n.style.display=""}
function yearChart(m){var Y=m.slice(0,4),mx=0,vals=[];for(var i=1;i<=12;i++){var mm=Y+"-"+("0"+i).slice(-2),s=0;cust.forEach(function(c){if((c.paid||[]).indexOf(mm)>-1)s+=+c.amt||0});vals.push(s);if(s>mx)mx=s}var box=document.createElement("div");box.className="c";var t=document.createElement("div");t.className="n";t.textContent="Collected by month, "+Y;box.appendChild(t);var ch=document.createElement("div");ch.style.cssText="display:flex;align-items:flex-end;gap:4px;height:110px;margin-top:8px";vals.forEach(function(v,i){var col=document.createElement("div");col.style.cssText="flex:1;text-align:center;font-size:10px;color:var(--mu)";var bar=document.createElement("div");bar.style.cssText="background:var(--ac);border-radius:3px 3px 0 0;height:"+(mx?Math.round(v/mx*90):0)+"px";bar.title=String(v);col.appendChild(bar);col.appendChild(document.createTextNode("JFMAMJJASOND".charAt(i)));ch.appendChild(col)});box.appendChild(ch);var nw=cust.filter(function(c){return c.start&&c.start.slice(0,4)===Y}).length,tt=vals.reduce(function(a,b){return a+b},0);var sm=document.createElement("div");sm.className="m";sm.style.marginTop="6px";sm.textContent="Year total collected "+tt.toLocaleString()+" · new connections "+nw;box.appendChild(sm);$("rb").appendChild(box)}
var scanT="";
function nscCore(v){return String(v).replace(/\s+/g,"").replace(/^NSC:?/i,"")}
function isNsc(v){var t=nscCore(v);return /^N\d{8,}$/i.test(t)||/^7\d{10}$/.test(t)}
function fixNsc(s){var t=nscCore(s),m=t.match(/^N(\d{8,})$/i)||t.match(/^(7\d{10})$/);return m?m[1].slice(0,-1):s}
function normMac(t){var s=fixNsc(String(t));if(s!==String(t))return s;var h=s.replace(/[^0-9a-fA-F]/g,"");return h.length===12&&s.length<=17&&!/[^0-9a-fA-F:.\-\s]/.test(s)?h.toUpperCase().match(/.{2}/g).join(":"):s.replace(/\s+/g,"").toUpperCase()}
function scanFile(f,cb){var cb0=cb;cb=function(t){if(t)cb0(t);else ocrFile(f,cb0)};function zx(){try{var r=new ZXing.BrowserMultiFormatReader();r.decodeFromImageUrl(URL.createObjectURL(f)).then(function(x){var t=x.getText();cb(/^\d{12}$/.test(t)||/^\d{16,}$/.test(t)||/^\d{6,8}$/.test(t)?null:t)}).catch(function(){cb(null)})}catch(e){cb(null)}}
  if(window.BarcodeDetector&&window.createImageBitmap){createImageBitmap(f).then(function(b){return new BarcodeDetector().detect(b)}).then(function(r){var p=pickNuid(r||[]);if(p.v)cb(p.v);else if(p.list){$("lphoto").style.display="none";$("lsd").showModal();lsChoose(p.list)}else if(window.ZXing)zx();else cb(null)}).catch(function(){if(window.ZXing)zx();else cb(null)})}else if(window.ZXing)zx();else cb(null)}
function scanDone(t){if(scanT==="f"){if(t){$("f_mac").value=normMac(t);$("de").textContent=(ocrFlag?"Read from the printed text. Please check it against the label: ":"Scanned: ")+$("f_mac").value;ocrFlag=false}else $("de").textContent="Could not read a barcode. Retake the photo closer and in good light, or type the MAC ID."}else{if(t){$("q").value=normMac(t);render()}else $("st").textContent="Could not read a barcode. Try again."}}
var lsS=null,lsR=null,lsOn=false;
function lsStop(){lsOn=false;autoOn=false;if(lsS){lsS.getTracks().forEach(function(t){t.stop()});lsS=null}if(lsR){try{lsR.reset()}catch(e){}lsR=null}$("lv").srcObject=null}
function lsEnd(t){lsStop();$("lsd").close();if(t)scanDone(t)}
function lsFail(){lsStop();$("lm").textContent="Live camera is not available here (it may be blocked on this page or phone). You can take a photo of the barcode instead.";$("lphoto").style.display=""}
var autoV={},autoK=0,autoOn=false;
function autoOcrStart(){if(!window.Tesseract)return;autoV={};autoK=0;autoOn=true;autoOcrLoop()}
function autoOcrLoop(){if(!lsOn||!autoOn)return;var v=$("lv");if(!v.videoWidth){setTimeout(autoOcrLoop,500);return}
  var J=[[.28,1600,.92],[.28,1800,.6],[.4,1600,.92],[.4,2000,.6]],j=J[autoK++%J.length],vw=v.videoWidth,vh=v.videoHeight;
  ocrNsc(prepCanvas(v,vw*(1-j[2])/2,vh*(.5-j[0]/2),vw*j[2],vh*j[0],j[1])).then(function(x){if(!lsOn||!autoOn)return;if(x){autoV[x]=(autoV[x]||0)+1;if(autoV[x]>=2){autoOn=false;ocrFlag=true;lsEnd(x);return}}setTimeout(autoOcrLoop,250)}).catch(function(){autoOn=false;ocrP=null})}
function liveScan(){
  $("lm").textContent="Starting camera";$("lch").innerHTML="";$("lphoto").style.display="none";$("lsd").showModal();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){lsFail();return}
  lsOn=true;var v=$("lv");
  if(window.BarcodeDetector){
    navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}).then(function(s){if(!lsOn){s.getTracks().forEach(function(t){t.stop()});return}lsS=s;v.srcObject=s;return v.play()}).then(function(){if(!lsOn)return;$("lm").textContent="Point the camera at the barcode";autoOcrStart();var d=new BarcodeDetector();(function loop(){if(!lsOn)return;d.detect(v).then(function(r){var p=pickNuid(r||[]);if(p.v)lsEnd(p.v);else if(p.list)lsChoose(p.list);else{if(p.wait)$("lm").textContent="Move the camera so the NUID (Kerala Vision) or NSC (Asianet) barcode is in view (read: "+(r||[]).map(function(x){return x.rawValue}).join(", ")+")";setTimeout(loop,250)}}).catch(function(){setTimeout(loop,400)})})()}).catch(lsFail)
  }else if(window.ZXing){
    try{lsR=new ZXing.BrowserMultiFormatReader();lsR.decodeFromVideoDevice(undefined,"lv",function(res){if(res&&lsOn){var t=res.getText();if(!/^\d{12}$/.test(t)&&!/^\d{16,}$/.test(t)&&!/^\d{6,8}$/.test(t))lsEnd(t)}}).then(function(){$("lm").textContent="Point the camera at the barcode";autoOcrStart()}).catch(lsFail)}catch(e){lsFail()}
  }else lsFail()
}
$("lcx").onclick=function(){lsStop();$("lsd").close()};
$("lsd").addEventListener("close",lsStop);
$("lphoto").onclick=function(){lsStop();$("lsd").close();$("f_file").value="";$("f_file").click()};
$("f_scan").onclick=function(){scanT="f";liveScan()};
$("q_scan").onclick=function(){scanT="q";liveScan()};
$("f_file").onchange=function(){var f=this.files[0];if(!f)return;scanFile(f,function(t){if(scanT==="f"){if(t){$("f_mac").value=normMac(t);$("de").textContent=(ocrFlag?"Read from the printed text. Please check it against the label: ":"Scanned: ")+$("f_mac").value;ocrFlag=false}else $("de").textContent="Could not read a barcode. Retake the photo closer and in good light, or type the MAC ID."}else{if(t){$("q").value=normMac(t);render()}else $("st").textContent="Could not read a barcode. Try again."}})};
var D={"Dashboard":"ഡാഷ്ബോർഡ്","Dashboard ·":"ഡാഷ്ബോർഡ് ·","Customer Search":"ഉപഭോക്തൃ തിരയൽ","Add Customer":"ഉപഭോക്താവിനെ ചേർക്കുക","Light mode":"ലൈറ്റ് മോഡ്","Dark mode":"ഡാർക്ക് മോഡ്","Log out":"ലോഗ് ഔട്ട്","All":"എല്ലാം","+ Provider":"+ പ്രൊവൈഡർ","All providers":"എല്ലാ പ്രൊവൈഡർമാരും","Active customers":"സജീവ ഉപഭോക്താക്കൾ","Expiring soon":"ഉടൻ കാലാവധി തീരുന്നവ","Expired":"കാലാവധി കഴിഞ്ഞവ","Yet to pay":"അടയ്ക്കാനുള്ളവർ","Paid":"അടച്ചു","Collected":"പിരിച്ചത്","Paused":"താൽക്കാലികമായി നിർത്തിയവ","Disconnected":"വിച്ഛേദിച്ചവ","Export":"എക്സ്പോർട്ട്","Packages":"പാക്കേജുകൾ","Report":"റിപ്പോർട്ട്","Staff":"സ്റ്റാഫ്","Settings":"ക്രമീകരണങ്ങൾ","Activity":"പ്രവർത്തനങ്ങൾ","Add a new customer":"പുതിയ ഉപഭോക്താവിനെ ചേർക്കുക","+ Add new customer":"+ പുതിയ ഉപഭോക്താവ്","Import in bulk":"ഒരുമിച്ച് ഇമ്പോർട്ട് ചെയ്യുക","Import":"ഇമ്പോർട്ട്","Scan":"സ്കാൻ","All areas":"എല്ലാ പ്രദേശങ്ങളും","Search by name, phone, MAC ID or date":"പേര്, ഫോൺ അല്ലെങ്കിൽ MAC ID തിരയുക","Due":"അടയ്ക്കാനുള്ളത്","Overdue":"കുടിശ്ശിക","Expiring":"കാലാവധി തീരുന്നവ","No customers yet. Tap + Add to start.":"ഉപഭോക്താക്കൾ ഇല്ല. ചേർക്കാൻ 'ഉപഭോക്താവിനെ ചേർക്കുക' ടാബ് ഉപയോഗിക്കുക.","No customers match.":"ഒന്നും കണ്ടെത്തിയില്ല.","Mark paid":"അടച്ചതായി രേഖപ്പെടുത്തുക","Undo paid":"അടച്ചത് തിരുത്തുക","Edit":"എഡിറ്റ്","Delete":"ഡിലീറ്റ്","Tap again to delete":"ഉറപ്പിക്കാൻ വീണ്ടും അമർത്തുക","Receipt":"രസീത്","Pay QR":"QR പേയ്മെന്റ്","Renew":"പുതുക്കുക","Tap again to renew":"ഉറപ്പിക്കാൻ വീണ്ടും അമർത്തുക","Complaint":"പരാതി","Pause":"താൽക്കാലികമായി നിർത്തുക","Disconnect":"വിച്ഛേദിക്കുക","Resume":"തുടരുക","Reconnect":"വീണ്ടും ബന്ധിപ്പിക്കുക","Add customer":"ഉപഭോക്താവിനെ ചേർക്കുക","Edit customer":"ഉപഭോക്താവിനെ എഡിറ്റ് ചെയ്യുക","Name":"പേര്","Phone":"ഫോൺ","Box / Connection no.":"ബോക്സ് / കണക്ഷൻ നമ്പർ","Provider":"പ്രൊവൈഡർ","Area / Route":"പ്രദേശം / റൂട്ട്","Package":"പാക്കേജ്","No package":"പാക്കേജ് ഇല്ല","No provider":"പ്രൊവൈഡർ ഇല്ല","Address":"വിലാസം","Monthly amount":"പ്രതിമാസ തുക","Due day of month":"മാസത്തിലെ അവസാന തീയതി","Connection start date":"കണക്ഷൻ ആരംഭിച്ച തീയതി","Expiry date (auto: moves to the current year, editable)":"കാലാവധി തീയതി (സ്വയം ഈ വർഷത്തേക്ക് മാറും, മാറ്റാം)","Plan / Notes":"പ്ലാൻ / കുറിപ്പുകൾ","Cancel":"റദ്ദാക്കുക","Save":"സേവ്","Close":"അടയ്ക്കുക","Add":"ചേർക്കുക","Print":"പ്രിന്റ്","Resolve":"പരിഹരിച്ചു","Reopen":"വീണ്ടും തുറക്കുക","Monthly report":"പ്രതിമാസ റിപ്പോർട്ട്","Month":"മാസം","Complaints":"പരാതികൾ","New complaint":"പുതിയ പരാതി","Staff logins":"സ്റ്റാഫ് ലോഗിനുകൾ","Add staff":"സ്റ്റാഫിനെ ചേർക്കുക","Password":"പാസ്‌വേഡ്","Site settings":"സൈറ്റ് ക്രമീകരണങ്ങൾ","Activity log":"പ്രവർത്തന രേഖ","Mark as paid":"അടച്ചതായി രേഖപ്പെടുത്തുക","Log in":"ലോഗിൻ","Username":"യൂസർനെയിം","Forgot password?":"പാസ്‌വേഡ് മറന്നോ?","Create your login":"ലോഗിൻ സൃഷ്ടിക്കുക","Create login":"ലോഗിൻ സൃഷ്ടിക്കുക","Reset password":"പാസ്‌വേഡ് പുനഃസജ്ജമാക്കുക","Back":"പിന്നോട്ട്","Loading":"ലോഡ് ചെയ്യുന്നു","Wrong username or password.":"യൂസർനെയിം അല്ലെങ്കിൽ പാസ്‌വേഡ് തെറ്റാണ്.","Receipt no.":"രസീത് നമ്പർ","Date":"തീയതി","Customer":"ഉപഭോക്താവ്","Area":"പ്രദേശം","Amount paid":"അടച്ച തുക","For month":"മാസം"};
Object.assign(D,{"Messages":"സന്ദേശങ്ങൾ","Bin":"ബിൻ","Select":"തിരഞ്ഞെടുക്കുക","Done":"പൂർത്തിയായി","Recycle bin":"റീസൈക്കിൾ ബിൻ","Deleted customers are kept here until you delete them forever.":"ഡിലീറ്റ് ചെയ്ത ഉപഭോക്താക്കളെ നിങ്ങൾ ശാശ്വതമായി ഒഴിവാക്കുംവരെ ഇവിടെ സൂക്ഷിക്കും.","The bin is empty.":"ബിൻ ശൂന്യമാണ്.","Restore":"തിരികെയെടുക്കുക","Delete forever":"ശാശ്വതമായി ഡിലീറ്റ് ചെയ്യുക","Tap again to delete forever":"ഉറപ്പിക്കാൻ വീണ്ടും അമർത്തുക","Select all shown":"കാണുന്നവയെല്ലാം തിരഞ്ഞെടുക്കുക","Clear":"മായ്ക്കുക","Set area":"പ്രദേശം നൽകുക","Set provider":"പ്രൊവൈഡർ നൽകുക","Send message (WhatsApp)":"സന്ദേശം അയയ്ക്കുക (WhatsApp)","Message type":"സന്ദേശത്തിന്റെ തരം","Outage":"സിഗ്നൽ തടസ്സം","Onam":"ഓണം","Vishu":"വിഷു","Eid":"ഈദ്","Christmas":"ക്രിസ്മസ്","Diwali":"ദീപാവലി","New Year":"പുതുവത്സരം","Expected restore time (optional)":"പുനഃസ്ഥാപിക്കുന്ന സമയം (ഓപ്ഷണൽ)","Message (you can edit it)":"സന്ദേശം (എഡിറ്റ് ചെയ്യാം)","Today’s summary":"ഇന്നത്തെ സംഗ്രഹം","OK":"ശരി","Yet to pay this month":"ഈ മാസം അടയ്ക്കാനുള്ളവർ","Complaints open over 2 days":"2 ദിവസത്തിലേറെയായി തുറന്നിരിക്കുന്ന പരാതികൾ","Import customers":"ഉപഭോക്താക്കളെ ഇമ്പോർട്ട് ചെയ്യുക","Or paste here":"അല്ലെങ്കിൽ ഇവിടെ ഒട്ടിക്കുക","Add package":"പാക്കേജ് ചേർക്കുക","Package name":"പാക്കേജിന്റെ പേര്","Price per month":"പ്രതിമാസ വില","Add provider":"പ്രൊവൈഡറെ ചേർക്കുക","Provider name":"പ്രൊവൈഡറുടെ പേര്","Staff username":"സ്റ്റാഫ് യൂസർനെയിം","Business name (shown at the top and on receipts)":"സ്ഥാപനത്തിന്റെ പേര് (മുകളിലും രസീതിലും കാണിക്കും)","UPI ID for QR payments (like name@bank)":"QR പേയ്മെന്റിനുള്ള UPI ID (name@bank പോലെ)","Payee name shown in the payment app":"പേയ്മെന്റ് ആപ്പിൽ കാണിക്കുന്ന പേര്","Highlight customers expiring within (days)":"ഇത്ര ദിവസത്തിനുള്ളിൽ കാലാവധി തീരുന്നവരെ ഹൈലൈറ്റ് ചെയ്യുക (ദിവസം)","Receipt footer message":"രസീതിന്റെ അവസാന സന്ദേശം","Change admin password (optional)":"അഡ്മിൻ പാസ്\u200cവേഡ് മാറ്റുക (ഓപ്ഷണൽ)","Box no.":"ബോക്സ് നമ്പർ","No complaints logged.":"പരാതികളൊന്നും രേഖപ്പെടുത്തിയിട്ടില്ല.","No activity yet.":"പ്രവർത്തനങ്ങളൊന്നുമില്ല.","No backup downloaded yet. Tap Export to download one.":"ഇതുവരെ ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്തിട്ടില്ല. ഡൗൺലോഡ് ചെയ്യാൻ എക്സ്പോർട്ട് അമർത്തുക.","Could not read a barcode. Retake the photo closer and in good light, or type the MAC ID.":"ബാർകോഡ് വായിക്കാനായില്ല. കൂടുതൽ അടുത്ത് നിന്ന് നല്ല വെളിച്ചത്തിൽ വീണ്ടും ഫോട്ടോ എടുക്കുക, അല്ലെങ്കിൽ MAC ID ടൈപ്പ് ചെയ്യുക.","Could not read a barcode. Try again.":"ബാർകോഡ് വായിക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക."});
D["Customer & Payment Manager"]="ഉപഭോക്തൃ & പേയ്മെന്റ് മാനേജർ";D["Scan barcode"]="ബാർകോഡ് സ്കാൻ ചെയ്യുക";D["Take a photo instead"]="പകരം ഫോട്ടോ എടുക്കുക";D["Point the camera at the barcode"]="ക്യാമറ ബാർകോഡിലേക്ക് തിരിക്കുക";D["Starting camera"]="ക്യാമറ തുടങ്ങുന്നു";
D["Download Excel template"]="എക്സൽ ടെംപ്ലേറ്റ് ഡൗൺലോഡ് ചെയ്യുക";
var S=[[" / month"," / മാസം"],[" · due on the "," · അവസാന തീയതി "],[" · since "," · ആരംഭം "],[" · expires "," · കാലാവധി "],[" (expired)"," (കാലാവധി കഴിഞ്ഞു)"],[" (today)"," (ഇന്ന്)"],[" · renewed "," · പുതുക്കിയത് "],["DISCONNECTED","വിച്ഛേദിച്ചു"],["PAUSED","താൽക്കാലികമായി നിർത്തി"],["Complaints (","പരാതികൾ ("],[" overdue"," വൈകി"],[" days"," ദിവസം"],[" hours"," മണിക്കൂർ"],[" · collected "," · പിരിച്ചത് "],[" · pending "," · ബാക്കി "],["Collected by month, ","മാസംതോറും പിരിച്ചത്, "],["Year total collected ","വർഷത്തെ ആകെ പിരിവ് "],[" · new connections "," · പുതിയ കണക്ഷനുകൾ "],[" - Payment Receipt"," - പേയ്മെന്റ് രസീത്"]];
S.push([" selected"," തിരഞ്ഞെടുത്തു"],[" customers with a phone number. Tap WhatsApp on each to send."," ഉപഭോക്താക്കൾക്ക് ഫോൺ നമ്പർ ഉണ്ട്. അയയ്ക്കാൻ ഓരോരുത്തരുടെയും WhatsApp അമർത്തുക."],["deleted ","ഡിലീറ്റ് ചെയ്തത് "],["Scanned: ","സ്കാൻ ചെയ്തത്: "],["Possible duplicate: ","ഇരട്ടിപ്പ് ആകാം: "],[" already has this phone or MAC ID. Tap Save again to save anyway."," എന്ന ഉപഭോക്താവിന് ഇതേ ഫോൺ അല്ലെങ്കിൽ MAC ID ഉണ്ട്. എങ്കിലും സേവ് ചെയ്യാൻ വീണ്ടും സേവ് അമർത്തുക."]);
var RX=[[/\(in (\d+) days\)/g,"($1 ദിവസത്തിൽ)"],[/(\d+) of (\d+) paid/g,"$2 പേരിൽ $1 അടച്ചു"]];
RX.push([/^Expiring within (\d+) days$/,"$1 ദിവസത്തിനുള്ളിൽ കാലാവധി തീരുന്നവ"],[/^Added (.+)\. Add another, or open Customer Search to find them\.$/,"$1 നെ ചേർത്തു. മറ്റൊരാളെ ചേർക്കാം, അല്ലെങ്കിൽ ഉപഭോക്തൃ തിരയൽ ഉപയോഗിക്കുക."],[/^Last backup was (\d+) days ago\. Tap Export to download today's backup\.$/,"$1 ദിവസം മുമ്പാണ് അവസാന ബാക്കപ്പ്. ഇന്നത്തെ ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്യാൻ എക്സ്പോർട്ട് അമർത്തുക."]);
Object.assign(D,{"Good morning":"സുപ്രഭാതം","Good afternoon":"ശുഭ മധ്യാഹ്നം","Good evening":"ശുഭ സായാഹ്നം","Contact":"ബന്ധപ്പെടുക","Contact us":"ഞങ്ങളെ ബന്ധപ്പെടുക","Call us":"വിളിക്കുക","Email us":"ഇമെയിൽ അയയ്ക്കുക","Need help? Tap the phone number to call, or the email address to write to us.":"സഹായം വേണോ? വിളിക്കാൻ ഫോൺ നമ്പറിലും എഴുതാൻ ഇമെയിൽ വിലാസത്തിലും അമർത്തുക.","Use my default mail app instead":"പകരം ഫോണിലെ സാധാരണ മെയിൽ ആപ്പ് ഉപയോഗിക്കുക"});
S.push(["Version ","പതിപ്പ് "]);
var lang="en";try{lang=localStorage.getItem("cable_lang_v1")||"en"}catch(e){}
function tx(s){var t=s.trim();if(!t)return s;if(D.hasOwnProperty(t))return s.replace(t,D[t]);var r=s;RX.forEach(function(p){r=r.replace(p[0],p[1])});S.forEach(function(p){r=r.split(p[0]).join(p[1])});return r}
function trT(n){var s=n.nodeValue,r=tx(s);if(r!==s){n.__o=s;n.nodeValue=r}}
function trN(n){if(n.nodeType===3){trT(n);return}if(n.nodeType!==1)return;var w=document.createTreeWalker(n,4,{acceptNode:function(t){var p=t.parentNode.nodeName;return p==="SCRIPT"||p==="STYLE"?2:1}}),x;while(x=w.nextNode())trT(x);Array.prototype.forEach.call(n.querySelectorAll("[placeholder]"),function(e){var p=e.getAttribute("placeholder");if(D.hasOwnProperty(p)){e.setAttribute("data-po",p);e.setAttribute("placeholder",D[p])}})}
function trBack(){var w=document.createTreeWalker(document.body,4),x;while(x=w.nextNode()){if(x.__o!==undefined){x.nodeValue=x.__o;delete x.__o}}Array.prototype.forEach.call(document.querySelectorAll("[data-po]"),function(e){e.setAttribute("placeholder",e.getAttribute("data-po"));e.removeAttribute("data-po")})}
function setLang(l){lang=l;try{localStorage.setItem("cable_lang_v1",l)}catch(e){}if(l==="ml")trN(document.body);else trBack();var b=l==="ml"?"English":"\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02";$("lg").textContent=b;$("lg2").textContent=b}
new MutationObserver(function(ms){if(lang!=="ml")return;ms.forEach(function(m){if(m.type==="characterData")trT(m.target);else m.addedNodes.forEach(trN)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
$("lg").onclick=$("lg2").onclick=function(){setLang(lang==="ml"?"en":"ml")};
if(lang==="ml")setLang("ml");
var bstore=null,bin=[],selMode=false,sel={},shown=[],sumP=0;
function lsBin(){try{return JSON.parse(localStorage.getItem("cable_bin_v1")||"[]")}catch(e){return[]}}
function lsBinSave(){try{localStorage.setItem("cable_bin_v1",JSON.stringify(bin))}catch(e){}}
function brRender(){var L=$("bl");L.innerHTML="";if(!bin.length)L.textContent="The bin is empty.";bin.forEach(function(c){var r=document.createElement("div");r.className="c";var t=document.createElement("div");t.className="n";t.textContent=c.name||"";var m=document.createElement("div");m.className="m";m.textContent=[c.phone,c.area,"deleted "+(c.deletedOn?fmt(c.deletedOn):"")].filter(Boolean).join(" · ");var a=document.createElement("div");a.className="a";var rb=document.createElement("button");rb.textContent="Restore";rb.onclick=function(){restore(c)};var fb=document.createElement("button");fb.textContent="Delete forever";fb.onclick=function(){if(!fb.dataset.s){fb.dataset.s="1";fb.textContent="Tap again to delete forever";return}purge(c)};a.appendChild(rb);a.appendChild(fb);r.appendChild(t);r.appendChild(m);r.appendChild(a);L.appendChild(r)})}
function purge(c){if(bstore)bstore.doc(c.id).delete();else{bin=bin.filter(function(x){return x.id!==c.id});lsBinSave();brRender()}}
function restore(c){var n=Object.assign({},c);delete n.deletedOn;cust.push(n);persist(n);log(n,"Restored customer");purge(c);render()}
$("bbin").onclick=function(){brRender();$("bdlg").showModal()};
$("bsel").onclick=function(){selMode=!selMode;sel={};$("bsel").textContent=selMode?"Done":"Select";render()};
function bulkDo(fn){var n=0;cust.forEach(function(c){if(sel[c.id]){fn(c);persist(c);n++}});log(null,"Bulk action on "+n+" customers");sel={};render()}
function bulkBar(){var b=$("bbar");if(!selMode||role!=="admin"){b.style.display="none";return}b.style.display="";b.innerHTML="";var t=document.createElement("div");t.className="n";t.textContent=Object.keys(sel).length+" selected";b.appendChild(t);var a=document.createElement("div");a.className="a";function bt(x,f){var e=document.createElement("button");e.textContent=x;e.onclick=f;a.appendChild(e)}
  bt("Select all shown",function(){shown.forEach(function(c){sel[c.id]=1});render()});
  bt("Mark paid",function(){bulkDo(function(c){if((c.paid||[]).indexOf(ym)<0){c.paid=(c.paid||[]).concat([ym]);c.pd=c.pd||{};c.pd[ym]=ymd}})});
  bt("Renew",function(){bulkDo(function(c){if(c.exp){c.exp=addYear(c.exp>ymd?c.exp:ymd);c.rn=(c.rn||0)+1}})});
  bt("Clear",function(){sel={};render()});var dbtn=document.createElement("button");dbtn.textContent="Delete selected";dbtn.style.color="var(--er)";dbtn.onclick=function(){var k=Object.keys(sel).length;if(!k)return;if(!dbtn.dataset.s){dbtn.dataset.s="1";dbtn.textContent="Tap again to delete "+k;return}bulkRemove()};a.appendChild(dbtn);b.appendChild(a);
  var g=document.createElement("div");g.className="a";var ai=document.createElement("input");ai.placeholder="Area";ai.setAttribute("list","arl");ai.style.flex="1";var ab=document.createElement("button");ab.textContent="Set area";ab.onclick=function(){var v=ai.value.trim();if(v)bulkDo(function(c){c.area=v})};g.appendChild(ai);g.appendChild(ab);b.appendChild(g);
  var g2=document.createElement("div");g2.className="a";var ps=document.createElement("select");ps.style.flex="1";var o0=document.createElement("option");o0.value="";o0.textContent="Provider";ps.appendChild(o0);allProvs().forEach(function(p){var o=document.createElement("option");o.value=p;o.textContent=p;ps.appendChild(o)});var pb=document.createElement("button");pb.textContent="Set provider";pb.onclick=function(){if(ps.value)bulkDo(function(c){c.prov=ps.value})};g2.appendChild(ps);g2.appendChild(pb);b.appendChild(g2)}
var FEST={Onam:"Happy Onam! Wishing you and your family joy and prosperity.",Vishu:"Happy Vishu! Wishing you a bright and prosperous year ahead.",Eid:"Eid Mubarak! Wishing you and your family peace and happiness.",Christmas:"Merry Christmas! Wishing you and your family a joyful season.",Diwali:"Happy Diwali! May the festival of lights bring you joy and prosperity.","New Year":"Happy New Year! Wishing you a wonderful year ahead."};
function waNum(p){var d=String(p||"").replace(/\D/g,"");if(d.length===10)d="91"+d;return d}
function mAreas(){var s=$("m_a"),a=[];cust.forEach(function(c){if(c.area&&a.indexOf(c.area)<0)a.push(c.area)});a.sort();s.innerHTML="";var o=document.createElement("option");o.value="";o.textContent="All areas";s.appendChild(o);a.forEach(function(x){var e=document.createElement("option");e.value=x;e.textContent=x;s.appendChild(e)})}
function mList(){var a=$("m_a").value,L=$("ml");L.innerHTML="";var rs=cust.filter(function(c){return c.cs!=="disc"&&waNum(c.phone)&&(!a||c.area===a)});$("m_n").textContent=rs.length+" customers with a phone number. Tap WhatsApp on each to send.";var msg=encodeURIComponent($("m_x").value);rs.forEach(function(c){var r=document.createElement("div");r.className="r";r.style.cssText="margin:6px 0;align-items:center";var t=document.createElement("span");t.textContent=c.name+" · "+c.phone;var l=document.createElement("a");l.textContent="WhatsApp";l.href="https://wa.me/"+waNum(c.phone)+"?text="+msg;l.target="_blank";l.rel="noopener";l.style.cssText="padding:4px 10px;border:1px solid var(--bd);border-radius:8px;color:var(--ac);text-decoration:none;font-size:13px";l.onclick=function(){r.style.opacity=".45";l.setAttribute("data-s","1")};r.appendChild(t);r.appendChild(l);L.appendChild(r)})}
function mGen(){var k=$("m_k").value,a=$("m_a").value,tm=$("m_t").value.trim(),biz=cfg.biz||"Fancy Vision";$("m_trow").style.display=k==="Outage"?"":"none";$("m_x").value=k==="Outage"?"Dear customer, there is a signal issue"+(a?" in "+a:"")+". Our team is working on it"+(tm?" and service should be restored by "+tm:"")+". Sorry for the inconvenience. - "+biz:FEST[k]+" - "+biz;mList()}
$("bmsg").onclick=function(){mAreas();$("m_k").value="Outage";$("m_t").value="";mGen();$("mdlg").showModal()};
$("m_k").onchange=$("m_a").onchange=$("m_t").oninput=mGen;
$("m_x").oninput=mList;
function showSum(){var ex=0,so=0,yp=0,cm=0;cust.forEach(function(c){if(c.cs)return;if(status(c)!=="paid")yp++;if(c.exp&&c.exp<ymd)ex++;else if(c.exp&&c.exp<=soonD)so++;if((c.cp||[]).some(function(x){return !x.r&&x.ts&&Date.now()-x.ts>1728e5}))cm++});var L=$("yl");L.innerHTML="";[["Expiring within "+(+cfg.soon||30)+" days",so],["Expired",ex],["Yet to pay this month",yp],["Complaints open over 2 days",cm]].forEach(function(x){var r=document.createElement("div");r.className="r";r.style.margin="6px 0";var a=document.createElement("span");a.textContent=x[0];var b=document.createElement("b");b.textContent=x[1];r.appendChild(a);r.appendChild(b);L.appendChild(r)});$("ydlg").showModal()}
function setBig(v){document.documentElement.classList.toggle("big",v);try{localStorage.setItem("cable_big_v1",v?"1":"")}catch(e){}$("bg").textContent=v?"A-":"A+"}
$("bg").onclick=function(){setBig(!document.documentElement.classList.contains("big"))};
try{if(localStorage.getItem("cable_big_v1"))setBig(true)}catch(e){}
$("lgh").src=$("lgg").src;
function pickNuid(r){var u=[];r.forEach(function(x){if(!x.rawValue||u.some(function(a){return a.v===x.rawValue}))return;u.push({v:x.rawValue,y:x.boundingBox?x.boundingBox.y+x.boundingBox.height/2:0})});if(!u.length)return{};u.sort(function(a,b){return a.y-b.y});var bad=function(v){return /^\d{12}$/.test(v)||/^\d{16,}$/.test(v)||/^\d{6,8}$/.test(v)};var ok=u.filter(function(x){return !bad(x.v)});for(var i=0;i<u.length;i++)if(/^\d{12}$/.test(u[i].v)&&u[i+1])return{v:u[i+1].v};var ns=ok.filter(function(x){return isNsc(x.v)});if(ns.length>1){var ne=ns.filter(function(x){return /^(NSC:?\s*)?N\d/i.test(String(x.v).trim())});if(ne.length===1)ns=ne}if(ns.length===1)return{v:ns[0].v};var n=ok.filter(function(x){return /^\d{10}$/.test(x.v)});if(n.length===1)return{v:n[0].v};if(ok.length===1)return{v:ok[0].v};if(!ok.length)return{wait:1};return{list:ok.map(function(x){return x.v})}}
function lsChoose(vs){lsOn=false;$("lm").textContent="Several barcodes found. Tap the one next to NUID (Kerala Vision) or NSC (Asianet).";var c=$("lch");c.innerHTML="";vs.forEach(function(x){var b=document.createElement("button");b.textContent=x;b.onclick=function(){c.innerHTML="";lsEnd(x)};c.appendChild(b)})}
var CARDS={t1:["Active customers",function(c){return c.cs!=="disc"&&c.cs!=="paused"&&!(c.exp&&c.exp<ymd)}],t2:["Expiring soon",function(c){return !c.cs&&c.exp&&c.exp>=ymd&&c.exp<=soonD}],t3:["Expired",function(c){return !c.cs&&c.exp&&c.exp<ymd}],t4:["Yet to pay",function(c){return !c.cs&&status(c)!=="paid"}],t5:["Paid",function(c){return status(c)==="paid"}],t6:["Collected",function(c){return status(c)==="paid"}],t7:["Paused",function(c){return c.cs==="paused"}],t8:["Disconnected",function(c){return c.cs==="disc"}]};
function showList(k){var d=CARDS[k],L=$("cll");$("clt").textContent=d[0];L.innerHTML="";var rows=cust.filter(function(c){return pm(c)&&d[1](c)}).sort(function(a,b){return(a.name||"").localeCompare(b.name||"")});var tot=0;rows.forEach(function(c){tot+=+c.amt||0});$("clm").textContent=rows.length+" customers"+(prov?" \u00b7 "+pn():"")+(k==="t4"||k==="t6"?" \u00b7 total "+tot.toLocaleString():"");if(!rows.length){L.textContent="No customers in this list."}rows.forEach(function(c){var r=document.createElement("div");r.className="c";r.style.cursor="pointer";var n=document.createElement("div");n.className="n";n.textContent=c.name||"";var m=document.createElement("div");m.className="m";m.textContent=[c.phone,c.area,c.amt?c.amt+" / month":"",c.exp?"expires "+fmt(c.exp):""].filter(Boolean).join(" \u00b7 ");r.appendChild(n);r.appendChild(m);r.onclick=function(){$("cldg").close();$("q").value=c.phone||c.name||"";showTab(2);render()};L.appendChild(r)});$("cldg").showModal()}
Object.keys(CARDS).forEach(function(k){var e=$(k).parentNode;e.onclick=function(){showList(k)}});
var DLN={t1:"active-customers",t2:"expiring-soon-customers",t3:"expired-customers",t4:"yet-to-pay-customers",t7:"paused-customers",t8:"disconnected-customers"};
function dlCard(k){var d=CARDS[k],rows=cust.filter(function(c){return pm(c)&&d[1](c)}).sort(function(a,b){return(a.name||"").localeCompare(b.name||"")});if(!rows.length){$("st").textContent="No customers in "+d[0]+" to download.";return}var h=["Name","Phone","Box no.","Address","Amount","Due day","Notes","Provider","Start date","Expiry date","Area","Package","Paid months","MAC ID"];var r=[h].concat(rows.map(function(c){return[c.name,c.phone,c.box,c.addr,c.amt,c.day,c.note,c.prov,c.start,c.exp,c.area,c.pkg,(c.paid||[]).join(";"),c.mac]}));var pv=prov?"-"+(prov==="__none"?"no-provider":prov).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""):"";save(DLN[k]+pv+"-"+ymd+".csv","\ufeff"+r.map(function(x){return x.map(csvq).join(",")}).join("\r\n"));$("st").textContent=d[0]+": "+rows.length+" customers downloaded."}
Object.keys(DLN).forEach(function(k){var b=$("dl_"+k);b.onclick=function(ev){ev.stopPropagation();dlCard(k)}});
function pm(c){if(!prov)return true;if(prov==="__none")return !(c.prov||"").trim();return(c.prov||"").trim().toLowerCase()===prov.toLowerCase()}
function pn(){return prov==="__none"?"No provider":prov}
function canonProv(s){s=String(s||"").trim();if(!s)return"";var k=s.toLowerCase(),a=allProvs();for(var i=0;i<a.length;i++)if(a[i].toLowerCase()===k)return a[i];return s}
function fillIprov(){var s=$("i_prov");s.innerHTML="";var o=document.createElement("option");o.value="";o.textContent="None";s.appendChild(o);allProvs().forEach(function(p){var e=document.createElement("option");e.value=p;e.textContent=p;s.appendChild(e)});s.value=prov&&prov!=="__none"?canonProv(prov):""}
function bulkRemove(){var gone=cust.filter(function(c){return sel[c.id]}),n=gone.length;
  if(store&&bstore&&store.firestore&&store.firestore.batch){var fs=store.firestore;for(var i=0;i<n;i+=200){var bt=fs.batch();gone.slice(i,i+200).forEach(function(c){bt.set(bstore.doc(c.id),Object.assign({},c,{deletedOn:ymd}));bt.delete(store.doc(c.id))});bt.commit()}}
  else gone.forEach(function(c){var bc=Object.assign({},c,{deletedOn:ymd});if(bstore)bstore.doc(c.id).set(bc);else bin.push(bc);if(store)store.doc(c.id).delete()});
  if(!bstore)lsBinSave();cust=cust.filter(function(x){return !sel[x.id]});if(!store)lsSave();log(null,"Bulk deleted "+n+" customers");sel={};render()}
var lim=100,lastFk="",rT=0;
function rDeb(){clearTimeout(rT);rT=setTimeout(render,150)}
function formTo(w){var f=$("cform");if(w==="inline"){if(f.parentNode!==$("aform"))$("aform").appendChild(f)}else if(f.parentNode!==$("dlg"))$("dlg").appendChild(f)}
function mvBody(d,p){var a=$(d),b=$(p);while(a.children.length>1)b.appendChild(a.children[1])}
mvBody("rdlg","pgRbody");mvBody("mdlg","pgMbody");mvBody("gdlg","pgGbody");
function batchDel(col,ids){var fs=col.firestore;if(fs&&fs.batch){for(var i=0;i<ids.length;i+=400){var bt=fs.batch();ids.slice(i,i+400).forEach(function(id){bt.delete(col.doc(id))});bt.commit()}}else ids.forEach(function(id){col.doc(id).delete()})}
function purgeAll(){if(bstore){batchDel(bstore,bin.map(function(c){return c.id}))}else{bin=[];lsBinSave();brRender()}log(null,"Emptied the recycle bin")}
$("bda").onclick=function(){var b=$("bda");if(!bin.length)return;if(!b.dataset.s){b.dataset.s="1";b.textContent="Tap again to delete all "+bin.length;setTimeout(function(){delete b.dataset.s;b.textContent="Delete all forever"},4000);return}delete b.dataset.s;b.textContent="Delete all forever";purgeAll()};
D["Reports & Export"]="റിപ്പോർട്ടും എക്സ്പോർട്ടും";D["Reports"]="റിപ്പോർട്ടുകൾ";D["Delete all forever"]="എല്ലാം ശാശ്വതമായി ഡിലീറ്റ് ചെയ്യുക";D["Saved."]="സേവ് ചെയ്തു.";
function cpMsg(){var x=$("m_x"),t=x.value;function old(){x.focus();x.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}$("m_msg").textContent=ok?"Message copied.":"Could not copy. Press and hold the message box and choose Copy."}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){$("m_msg").textContent="Message copied."}).catch(old)}else old()}
$("m_cp").onclick=cpMsg;
$("m_nx").onclick=function(){var a=document.querySelector("#ml a:not([data-s])");if(a){a.click();$("m_msg").textContent="Send it in WhatsApp, come back here and tap again for the next customer."}else $("m_msg").textContent="All customers in this list have been opened."};
$("m_vc").onclick=function(){var a=$("m_a").value,rs=cust.filter(function(c){return c.cs!=="disc"&&waNum(c.phone)&&(!a||c.area===a)});if(!rs.length){$("m_msg").textContent="No customers with a phone number in this area.";return}var nm=((cfg.biz||"Fancy Vision")+(a?" - "+a:"")).replace(/[^A-Za-z0-9 -]/g,""),parts=Math.ceil(rs.length/250);for(var i=0;i<parts;i++){var v=rs.slice(i*250,i*250+250).map(function(c){return"BEGIN:VCARD\r\nVERSION:3.0\r\nFN:"+String(c.name||"Customer").replace(/[\r\n,;]/g," ")+"\r\nTEL;TYPE=CELL:+"+waNum(c.phone)+"\r\nEND:VCARD"}).join("\r\n");save("customers "+nm+(parts>1?" ("+(i+1)+")":"")+".vcf",v)}$("m_msg").textContent=rs.length+" contacts saved"+(parts>1?" in "+parts+" files, because a WhatsApp list holds up to 256.":".")};
var sortM="",wkF="",expTouched=false,curTab=1;
function expList(){var so=[],ex=[];cust.forEach(function(c){if(c.cs||!c.exp)return;if(c.exp<ymd)ex.push(c);else if(c.exp<=soonD)so.push(c)});so.sort(function(a,b){return a.exp<b.exp?-1:1});ex.sort(function(a,b){return a.exp<b.exp?1:-1});return{so:so,ex:ex}}
function bellUpdate(){var n=expList().so.length;$("bnc").textContent=n?String(n):""}
function showNotes(){var e=expList(),L=$("nl");L.innerHTML="";
  function sec(t,a,lim){var hd=document.createElement("div");hd.className="n";hd.style.margin="10px 0 4px";hd.textContent=t+" ("+a.length+")";L.appendChild(hd);if(!a.length){var z=document.createElement("div");z.className="m";z.textContent="None";L.appendChild(z)}
    a.slice(0,lim).forEach(function(c){var r=document.createElement("div");r.className="c";r.style.cursor="pointer";var n=document.createElement("div");n.className="n";n.textContent=c.name||"";var m=document.createElement("div");m.className="m";m.textContent=[c.phone,"expires "+fmt(c.exp)+exTxt(c.exp),"due on the "+c.day+" (week "+wkOf(c.day)+")",c.area,c.prov].filter(Boolean).join(" \u00b7 ");r.appendChild(n);r.appendChild(m);r.onclick=function(){$("ndlg").close();$("q").value=c.phone||c.name||"";showTab(2);render()};L.appendChild(r)});
    if(a.length>lim){var z2=document.createElement("div");z2.className="m";z2.textContent="and "+(a.length-lim)+" more. Use the Expiring and Expired filters in Customer Search.";L.appendChild(z2)}}
  sec("Expiring within "+(+cfg.soon||30)+" days",e.so,100);sec("Already expired",e.ex,50);$("ndlg").showModal()}
$("bn").onclick=showNotes;
$("ynl").onclick=function(){$("ydlg").close();showNotes()};
$("nsh").onclick=function(){var e=expList(),biz=cfg.biz||"Fancy Vision",t=biz+" - customers expiring within "+(+cfg.soon||30)+" days ("+ymd+")\n";e.so.slice(0,100).forEach(function(c,i){t+=(i+1)+". "+c.name+" - expires "+fmt(c.exp)+" - due on the "+c.day+" (week "+wkOf(c.day)+")"+(c.phone?" - "+c.phone:"")+"\n"});if(!e.so.length)t+="None.\n";if(e.so.length>100)t+="and "+(e.so.length-100)+" more.\n";window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank")};
Object.assign(D,{"Notifications":"\u0d05\u0d31\u0d3f\u0d2f\u0d3f\u0d2a\u0d4d\u0d2a\u0d41\u0d15\u0d7e","Share list on WhatsApp":"\u0d2a\u0d1f\u0d4d\u0d1f\u0d3f\u0d15 WhatsApp \u0d7d \u0d2a\u0d19\u0d4d\u0d15\u0d3f\u0d1f\u0d41\u0d15","See who is expiring":"\u0d06\u0d30\u0d41\u0d1f\u0d46 \u0d15\u0d3e\u0d32\u0d3e\u0d35\u0d27\u0d3f \u0d24\u0d40\u0d30\u0d41\u0d28\u0d4d\u0d28\u0d41 \u0d0e\u0d28\u0d4d\u0d28\u0d4d \u0d15\u0d3e\u0d23\u0d41\u0d15","Already expired":"\u0d07\u0d24\u0d3f\u0d28\u0d15\u0d02 \u0d15\u0d3e\u0d32\u0d3e\u0d35\u0d27\u0d3f \u0d15\u0d34\u0d3f\u0d1e\u0d4d\u0d1e\u0d35"});
function autoExp(s){if(!s)return"";var p=String(s).split("-").map(Number),cy=now.getFullYear();if(!p[0])return"";if(p[0]<cy){var d=new Date(cy,p[1]-1,p[2]);if(d.getMonth()!==p[1]-1)d=new Date(cy,p[1],0);return ds(d)}return addYear(s)}
function rollExp(){var cy=now.getFullYear(),ch=[];cust.forEach(function(c){if(!c.start||c.xm||!c.exp)return;if(+String(c.exp).slice(0,4)>=cy)return;var t=autoExp(c.start);if(t&&t!==c.exp&&+t.slice(0,4)>=cy){c.exp=t;ch.push(c)}});if(ch.length&&role==="admin"){if(store)ch.forEach(persist);else lsSave()}}
function addedTs(c){if(c.ad)return c.ad;var t=parseInt(String(c.id||"").slice(1,9),36);return t>1e12&&t<4e12?t:0}
function wkOf(d){d=+d||1;return d<=7?1:d<=14?2:d<=21?3:4}
function wkMark(){var w=wkOf($("f_day").value);Array.prototype.forEach.call($("f_wk").children,function(b){b.className=(+b.getAttribute("data-w")===w)?"p":""})}
Array.prototype.forEach.call($("f_wk").children,function(b){b.onclick=function(){var w=+b.getAttribute("data-w");if(wkOf($("f_day").value)!==w)$("f_day").value=[1,8,15,22][w-1];wkMark()}});
$("f_day").oninput=wkMark;
$("wf").onchange=function(){wkF=this.value;render()};
$("sf").onchange=function(){sortM=this.value;render()};
var MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
function qDate(q){q=q.trim().toLowerCase();var m,y=0,mo=0,d=0;
  if(q==="today")return{ymd:ymd};
  if(q==="yesterday")return{ymd:ds(new Date(now.getTime()-864e5))};
  if(m=q.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})$/)){y=+m[1];mo=+m[2];d=+m[3]}
  else if(m=q.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/)){d=+m[1];mo=+m[2];y=+m[3]<100?2000+(+m[3]):+m[3]}
  else if(m=q.match(/^(\d{1,2})[\/\-.](\d{4})$/)){mo=+m[1];y=+m[2]}
  else if(m=q.match(/^(\d{4})[\/\-.](\d{1,2})$/)){y=+m[1];mo=+m[2]}
  else if(m=q.match(/^(?:(\d{1,2})(?:st|nd|rd|th)?\s*)?([a-z]{3,9})\.?,?\s*(\d{2,4})?$/)){var k=MON[m[2].slice(0,3)];if(!k||(!m[1]&&!m[3]))return null;mo=k;d=m[1]?+m[1]:0;y=m[3]?(+m[3]<100?2000+(+m[3]):+m[3]):0}
  else return null;
  if(mo>12||d>31)return null;return{y:y,m:mo,d:d}}
function dm(s,o){if(!s)return false;if(o.ymd)return s===o.ymd;var p=String(s).split("-");return(!o.y||+p[0]===o.y)&&(!o.m||+p[1]===o.m)&&(!o.d||+p[2]===o.d)}
function dateMatch(c,q){var o=qDate(q);if(!o)return false;var a=addedTs(c);return dm(a?ds(new Date(a)):"",o)||dm(c.start,o)||dm(c.exp,o)}
S.push([" (week "," (\u0d06\u0d34\u0d4d\u0d1a "],[" \u00b7 added "," \u00b7 \u0d1a\u0d47\u0d7c\u0d24\u0d4d\u0d24\u0d24\u0d4d "]);
Object.assign(D,{"Due week of the month":"\u0d2e\u0d3e\u0d38\u0d24\u0d4d\u0d24\u0d3f\u0d32\u0d46 \u0d05\u0d1f\u0d2f\u0d4d\u0d15\u0d4d\u0d15\u0d47\u0d23\u0d4d\u0d1f \u0d06\u0d34\u0d4d\u0d1a","1st week":"\u0d12\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d06\u0d34\u0d4d\u0d1a","2nd week":"\u0d30\u0d23\u0d4d\u0d1f\u0d3e\u0d02 \u0d06\u0d34\u0d4d\u0d1a","3rd week":"\u0d2e\u0d42\u0d28\u0d4d\u0d28\u0d3e\u0d02 \u0d06\u0d34\u0d4d\u0d1a","4th week":"\u0d28\u0d3e\u0d32\u0d3e\u0d02 \u0d06\u0d34\u0d4d\u0d1a","All weeks":"\u0d0e\u0d32\u0d4d\u0d32\u0d3e \u0d06\u0d34\u0d4d\u0d1a\u0d15\u0d33\u0d41\u0d02","Latest added":"\u0d2a\u0d41\u0d24\u0d3f\u0d2f\u0d24\u0d3e\u0d2f\u0d3f \u0d1a\u0d47\u0d7c\u0d24\u0d4d\u0d24\u0d35\u0d7c","Oldest added":"\u0d2a\u0d34\u0d2f\u0d24\u0d3e\u0d2f\u0d3f \u0d1a\u0d47\u0d7c\u0d24\u0d4d\u0d24\u0d35\u0d7c","Name A to Z":"\u0d2a\u0d47\u0d30\u0d4d A-Z"});
var DESIGNS=[["ocean","Ocean Blue","#2563eb","#4f46e5"],["emerald","Emerald Green","#059669","#0d9488"],["sunset","Sunset Orange","#ea580c","#db2777"],["royal","Royal Purple","#7c3aed","#4f46e5"],["crimson","Crimson Red","#dc2626","#be123c"],["teal","Fresh Teal","#0891b2","#2563eb"],["slate","Slate Minimal","#334155","#475569"],["classic","Classic Navy and Gold","#1e3a8a","#ca8a04"]];
function applyDesign(k){k=k||"ocean";var r=document.documentElement;if(k==="ocean")r.removeAttribute("data-design");else r.setAttribute("data-design",k);try{localStorage.setItem("cable_design_v1",k)}catch(e){}Array.prototype.forEach.call($("g_th").children,function(b){b.className="thb"+(b.getAttribute("data-k")===k?" on":"")})}
DESIGNS.forEach(function(d){var b=document.createElement("button");b.type="button";b.setAttribute("data-k",d[0]);var s=document.createElement("span");s.className="sw";s.style.background="linear-gradient(135deg,"+d[2]+","+d[3]+")";b.appendChild(s);b.appendChild(document.createTextNode(d[1]));b.onclick=function(){cfg.design=d[0];if(cfgdoc)cfgdoc.set(cfg);else{try{localStorage.setItem("cable_cfg_v1",JSON.stringify(cfg))}catch(e){}}applyDesign(d[0])};$("g_th").appendChild(b)});
try{applyDesign(localStorage.getItem("cable_design_v1")||"")}catch(e){applyDesign("")}
Object.assign(D,{"Design (tap one to change the look)":"\u0d21\u0d3f\u0d38\u0d48\u0d7b (\u0d30\u0d42\u0d2a\u0d02 \u0d2e\u0d3e\u0d31\u0d4d\u0d31\u0d3e\u0d7b \u0d12\u0d28\u0d4d\u0d28\u0d4d \u0d24\u0d4a\u0d1f\u0d41\u0d15)"});
var ocrP=null,ocrFlag=false;
function nscDig(s){return s.replace(/[Oo]/g,"0").replace(/[Il|]/g,"1").replace(/S/g,"5").replace(/B/g,"8").replace(/Z/g,"2")}
function nscFromText(t){t=String(t);var u=t.replace(/[\r\n]+/g," ").match(/NUID\W{0,3}(\d{10})/i);if(u)return u[1];
var lines=t.split(/[\r\n]+/),i,m,d;
for(i=0;i<lines.length;i++){m=lines[i].match(/N\s*[S5]\s*[CGO(]\s*[:.\-]?\s*[NM]?\s*([0-9OoDQIl|SBZ][0-9OoDQIl|SBZ\s]{8,20})/i);if(m){d=nscDig(m[1].replace(/D|Q/g,"0")).replace(/[^0-9]/g,"");if(d.length>=10)return d.slice(0,10)}}
m=t.replace(/[\r\n]+/g," ").match(/N\s*[S5]\s*[CGO(]\s*[:.\-]?\s*[NM]?\s*((?:\d\s?){10,13})/i);if(m){d=m[1].replace(/\s/g,"");if(d.length>=10)return d.slice(0,10)}
for(i=0;i<lines.length;i++){if(/\bS\s*[\/.]?\s*N\b/i.test(lines[i]))continue;m=lines[i].match(/(?:^|\D)(7(?:\s?\d){10})(?!\s?\d)/);if(m)return m[1].replace(/\s/g,"").slice(0,10)}
return null}
function prepCanvas(src,sx,sy,sw,sh,tw){var sc=Math.min(4,(tw||1400)/sw),c=document.createElement("canvas");c.width=Math.round(sw*sc);c.height=Math.round(sh*sc);var x=c.getContext("2d");x.drawImage(src,sx,sy,sw,sh,0,0,c.width,c.height);var d=x.getImageData(0,0,c.width,c.height),p=d.data,mn=255,mx=0,i,g;for(i=0;i<p.length;i+=4){g=.299*p[i]+.587*p[i+1]+.114*p[i+2];p[i]=g;if(g<mn)mn=g;if(g>mx)mx=g}var r=(mx-mn)||1;for(i=0;i<p.length;i+=4){g=(p[i]-mn)*255/r;p[i]=p[i+1]=p[i+2]=g}x.putImageData(d,0,0);return c}
function ocrWorker(){if(!window.Tesseract)return Promise.reject(new Error("no reader"));if(!ocrP)ocrP=Tesseract.createWorker("eng",1,{logger:function(m){if(m&&m.status&&m.status!=="recognizing text"){$("lm").textContent="Preparing the text reader: "+m.status+(m.progress?" "+Math.round(m.progress*100)+"%":"")}}}).then(function(w){return w.setParameters({tessedit_pageseg_mode:"6"}).then(function(){return w})});return ocrP}
var ocrLast="";function ocrNsc(cv){return ocrWorker().then(function(w){return w.recognize(cv)}).then(function(r){var x=String(r.data.text||"").replace(/\s+/g," ").trim();if(x)ocrLast=x;return nscFromText(r.data.text)})}
function ocrVote(getCv){var jobs=[];[[.28,1600,.92],[.28,1800,.6],[.4,1600,.92],[.4,2000,.6],[.2,1800,.5],[.28,1400,.92]].forEach(function(j){jobs.push(j)});ocrLast="";var votes={},i=0;return new Promise(function(res,rej){(function next(){var ks=Object.keys(votes).sort(function(a,b){return votes[b]-votes[a]}),best=ks[0];if((best&&votes[best]>=2)||i>=jobs.length){res(best?{v:best,n:votes[best],of:i}:null);return}var j=jobs[i++];$("lm").textContent="Reading the printed number "+i+" of "+jobs.length;ocrNsc(getCv(j[0],j[1],j[2])).then(function(v){if(v)votes[v]=(votes[v]||0)+1;next()}).catch(rej)})()})}
function ocrFile(f,cb0){if(!window.Tesseract){cb0(null);return}$("de").textContent="Reading the printed number";var im=new Image();im.onload=function(){var w=im.naturalWidth,hh=im.naturalHeight;ocrVote(function(bh,t,wf){return prepCanvas(im,w*(1-wf)/2,hh*(.5-bh/2),w*wf,hh*bh,t)}).then(function(r){if(r){ocrFlag=true;cb0(r.v)}else cb0(null)}).catch(function(){ocrP=null;cb0(null)})};im.onerror=function(){cb0(null)};im.src=URL.createObjectURL(f)}
$("locr").onclick=function(){var v=$("lv");if(!v.videoWidth){$("lm").textContent="The camera is not ready yet.";return}var vw=v.videoWidth,vh=v.videoHeight,c=$("lch");c.innerHTML="";lsOn=false;autoOn=false;ocrVote(function(bh,t,wf){return prepCanvas(v,vw*(1-wf)/2,vh*(.5-bh/2),vw*wf,vh*bh,t)}).then(function(r){if(!r){$("lm").textContent="Could not read the number"+(ocrLast?" (the reader saw: "+ocrLast.slice(0,90)+")":"")+". Bring the phone closer so the NSC line is big and in the middle of the box, hold steady and tap again.";return}ocrFlag=true;lsEnd(r.v)}).catch(function(){ocrP=null;$("lm").textContent="Could not start the text reader. It needs an internet connection the first time."})};
var cLim=100,colRows=[],autoDone=false;
function colRep(){var m=$("c_m").value||ym,L=$("c_l"),P=$("c_p");L.innerHTML="";P.innerHTML="";var paid=cust.filter(function(c){return pm(c)&&(c.paid||[]).indexOf(m)>-1}).sort(function(a,b){var x=(a.pd||{})[m]||"",y=(b.pd||{})[m]||"";return x<y?1:x>y?-1:(a.name||"").localeCompare(b.name||"")}),tot=0,bp={};paid.forEach(function(c){var a=+c.amt||0;tot+=a;var k=c.prov||"No provider";bp[k]=bp[k]||[0,0];bp[k][0]++;bp[k][1]+=a});$("c_t").textContent=paid.length+" customers paid, collected "+tot.toLocaleString()+" in "+m;Object.keys(bp).forEach(function(k){var r=document.createElement("div");r.className="m";r.textContent=k+": "+bp[k][0]+" paid, "+bp[k][1].toLocaleString();P.appendChild(r)});
  paid.slice(0,cLim).forEach(function(c){var r=document.createElement("div");r.className="c";var n=document.createElement("div");n.className="n";n.textContent=c.name||"";var mm=document.createElement("div");mm.className="m";var d=(c.pd||{})[m];mm.textContent=[c.phone,c.area,c.prov,c.amt?String(c.amt):"",d?"paid on "+fmt(d):""].filter(Boolean).join(" \u00b7 ");r.appendChild(n);r.appendChild(mm);L.appendChild(r)});
  if(paid.length>cLim){var b=document.createElement("button");b.textContent="Show more ("+(paid.length-cLim)+" left)";b.style.cssText="width:100%;margin:6px 0 12px";b.onclick=function(){cLim+=200;colRep()};L.appendChild(b)}
  colRows=paid}
$("c_m").oninput=function(){cLim=100;colRep()};
$("c_x").onclick=function(){var m=$("c_m").value||ym,r=[["Name","Phone","Area","Provider","Amount","Paid on","Month"]].concat(colRows.map(function(c){return[c.name,c.phone,c.area,c.prov,c.amt,(c.pd||{})[m]||"",m]}));save("collection "+m+".csv","\ufeff"+r.map(function(x){return x.map(csvq).join(",")}).join("\r\n"))};
var hl="en";
function helpLang(l){var ml=l==="ml";$("hbody").style.display=ml?"none":"";$("hbody_ml").style.display=ml?"":"none";$("htitle").textContent=ml?"\u0d38\u0d39\u0d3e\u0d2f\u0d02: \u0d08 \u0d38\u0d48\u0d31\u0d4d\u0d31\u0d4d \u0d0e\u0d19\u0d4d\u0d19\u0d28\u0d46 \u0d09\u0d2a\u0d2f\u0d4b\u0d17\u0d3f\u0d15\u0d4d\u0d15\u0d3e\u0d02":"Help: how to use this site";$("hlang").textContent=ml?"English":"\u0d2e\u0d32\u0d2f\u0d3e\u0d33\u0d02";hl=l}
$("hlp").onclick=$("hlp2").onclick=function(){helpLang(lang==="ml"?"ml":"en");$("hdlg").showModal()};
$("hlang").onclick=function(){helpLang(hl==="ml"?"en":"ml")};
Object.assign(D,{"Help":"\u0d38\u0d39\u0d3e\u0d2f\u0d02","Collection":"\u0d2a\u0d3f\u0d30\u0d3f\u0d35\u0d4d","Collection report":"\u0d2a\u0d3f\u0d30\u0d3f\u0d35\u0d4d \u0d31\u0d3f\u0d2a\u0d4d\u0d2a\u0d4b\u0d7c\u0d1f\u0d4d\u0d1f\u0d4d","Download this list (CSV)":"\u0d08 \u0d2a\u0d1f\u0d4d\u0d1f\u0d3f\u0d15 \u0d21\u0d57\u0d7a\u0d32\u0d4b\u0d21\u0d4d \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d15 (CSV)","Read printed number":"\u0d05\u0d1a\u0d4d\u0d1a\u0d1f\u0d3f\u0d1a\u0d4d\u0d1a \u0d28\u0d2e\u0d4d\u0d2a\u0d7c \u0d35\u0d3e\u0d2f\u0d3f\u0d15\u0d4d\u0d15\u0d41\u0d15","Use this":"\u0d07\u0d24\u0d4d \u0d09\u0d2a\u0d2f\u0d4b\u0d17\u0d3f\u0d15\u0d4d\u0d15\u0d41\u0d15","Read again":"\u0d35\u0d40\u0d23\u0d4d\u0d1f\u0d41\u0d02 \u0d35\u0d3e\u0d2f\u0d3f\u0d15\u0d4d\u0d15\u0d41\u0d15","Export customers (backup)":"\u0d09\u0d2a\u0d2d\u0d4b\u0d15\u0d4d\u0d24\u0d3e\u0d15\u0d4d\u0d15\u0d33\u0d46 \u0d0e\u0d15\u0d4d\u0d38\u0d4d\u0d2a\u0d4b\u0d7c\u0d1f\u0d4d\u0d1f\u0d4d \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d15 (\u0d2c\u0d3e\u0d15\u0d4d\u0d15\u0d2a\u0d4d\u0d2a\u0d4d)","Delete selected":"\u0d24\u0d3f\u0d30\u0d1e\u0d4d\u0d1e\u0d46\u0d1f\u0d41\u0d24\u0d4d\u0d24\u0d35 \u0d21\u0d3f\u0d32\u0d40\u0d31\u0d4d\u0d31\u0d4d \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d15","Open next customer":"\u0d05\u0d1f\u0d41\u0d24\u0d4d\u0d24 \u0d09\u0d2a\u0d2d\u0d4b\u0d15\u0d4d\u0d24\u0d3e\u0d35\u0d3f\u0d28\u0d46 \u0d24\u0d41\u0d31\u0d15\u0d4d\u0d15\u0d41\u0d15","Copy message":"\u0d38\u0d28\u0d4d\u0d26\u0d47\u0d36\u0d02 \u0d15\u0d4b\u0d2a\u0d4d\u0d2a\u0d3f \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d15","Download contacts (.vcf)":"\u0d15\u0d4b\u0d7a\u0d1f\u0d3e\u0d15\u0d4d\u0d31\u0d4d\u0d31\u0d41\u0d15\u0d7e \u0d21\u0d57\u0d7a\u0d32\u0d4b\u0d21\u0d4d \u0d1a\u0d46\u0d2f\u0d4d\u0d2f\u0d41\u0d15 (.vcf)"});
S.push(["Show more (","\u0d15\u0d42\u0d1f\u0d41\u0d24\u0d7d \u0d15\u0d3e\u0d23\u0d3f\u0d15\u0d4d\u0d15\u0d41\u0d15 ("],[" left)"," \u0d2c\u0d3e\u0d15\u0d4d\u0d15\u0d3f)"]);
Object.assign(D,{"No backup downloaded yet.":"ഇതുവരെ ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്തിട്ടില്ല.","Download today’s backup":"ഇന്നത്തെ ബാക്കപ്പ് ഡൗൺലോഡ് ചെയ്യുക"});
RX.push([/^Last backup was (\d+) days ago\.$/,"$1 ദിവസം മുമ്പാണ് അവസാന ബാക്കപ്പ്."]);
Object.assign(D,{"Download a backup automatically once a day (when the admin opens the site)":"അഡ്മിൻ സൈറ്റ് തുറക്കുമ്പോൾ ദിവസത്തിൽ ഒരിക്കൽ ബാക്കപ്പ് സ്വയം ഡൗൺലോഡ് ചെയ്യുക"});
function exTxt(e){if(e<ymd)return" (expired)";if(e<=soonD){var n=Math.round((new Date(e+"T00:00:00")-new Date(ymd+"T00:00:00"))/864e5);return n===0?" (today)":" (in "+n+" days)"}return""}
function fmt(s){var d=new Date(s+"T00:00:00");return isNaN(d)?s:d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
function parseDate(s){var m;s=(s||"").trim();if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/))return m[1]+"-"+("0"+m[2]).slice(-2)+"-"+("0"+m[3]).slice(-2);if(m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})$/)){var y=m[3].length===2?"20"+m[3]:m[3];return y+"-"+("0"+m[2]).slice(-2)+"-"+("0"+m[1]).slice(-2)}return""}
function allProvs(){var o=DEF.concat(provs);cust.forEach(function(c){var v=(c.prov||"").trim();if(v)o.push(v)});var seen={};return o.filter(function(x){var k=String(x).trim().toLowerCase();if(!k||seen[k])return false;seen[k]=1;return true})}
function fillProv(v){var s=$("f_prov");s.innerHTML="";var o=document.createElement("option");o.value="";o.textContent="No provider";s.appendChild(o);allProvs().forEach(function(p){var e=document.createElement("option");e.value=p;e.textContent=p;s.appendChild(e)});s.value=v||""}
function render(){
  rollExp();
  var sc=cust.filter(pm);
  var q=$("q").value.trim().toLowerCase(),tot=sc.length,paid=0,col=0;
  sc.forEach(function(c){if(status(c)==="paid"){paid++;col+=+c.amt||0}});
  var pt=$("ptabs");pt.innerHTML="";
  [""].concat(allProvs()).concat(cust.some(function(c){return !(c.prov||"").trim()})?["__none"]:[]).forEach(function(p){var b=document.createElement("button");b.textContent=p==="__none"?"No provider":p||"All";b.style.fontWeight="600";if(prov===p)b.className="on";b.onclick=function(){prov=p;render()};pt.appendChild(b)});
  var ab=document.createElement("button");ab.textContent="+ Provider";ab.onclick=function(){$("p_name").value="";$("pdlg").showModal()};if(role==="admin")pt.appendChild(ab);
  var act=0,exs=0,soon=0,pz=0,dc=0,yp=0;
  sc.forEach(function(c){if(c.cs==="disc"){dc++;return}if(c.cs==="paused"){pz++;return}if(status(c)!=="paid")yp++;if(c.exp&&c.exp<ymd)exs++;else{act++;if(c.exp&&c.exp<=soonD)soon++}});
  $("dsc").textContent=prov?pn():"All providers";fillAreas();bkCheck();
  $("t1").textContent=act;$("t2").textContent=soon;$("t3").textContent=exs;$("t4").textContent=yp;$("t7").textContent=pz;$("t8").textContent=dc;$("t5").textContent=paid;$("t6").textContent=col.toLocaleString();
  var tabs=[["all","All"],["due","Due"],["over","Overdue"],["paid","Paid"],["soon","Expiring"],["exp","Expired"]];
  $("tabs").innerHTML="";
  tabs.forEach(function(t){var b=document.createElement("button");b.textContent=t[1];if(filter===t[0])b.className="on";b.onclick=function(){filter=t[0];render()};$("tabs").appendChild(b)});
  var rows=(q?cust:sc).filter(function(c){
    var s=status(c);if(areaF&&c.area!==areaF)return false;if(wkF&&wkOf(c.day)!==+wkF)return false;if(filter==="soon"){if(!(c.exp&&c.exp>=ymd&&c.exp<=soonD))return false}else if(filter==="exp"){if(!(c.exp&&c.exp<ymd))return false}else if(filter!=="all"&&s!==filter)return false;
    if(!q)return true;var hay=[c.name,c.phone,c.box,c.addr,c.mac].join(" ").toLowerCase(),qq=q.replace(/[^a-z0-9]/g,"");return hay.indexOf(q)>-1||(qq.length>0&&hay.replace(/[^a-z0-9]/g,"").indexOf(qq)>-1)||dateMatch(c,q);
  }).sort(function(a,b){if(sortM==="new"||sortM==="old"){var dd=addedTs(b)-addedTs(a);if(dd)return sortM==="new"?dd:-dd}return (a.name||"").localeCompare(b.name||"")});
  var fk=[prov,filter,areaF,q,sortM,wkF].join("|");if(fk!==lastFk){lastFk=fk;lim=100}shown=rows;bulkBar();var L=$("list");L.innerHTML="";
  if(!rows.length){var e=document.createElement("div");e.className="empty";e.textContent=cust.length?"No customers match.":"No customers yet. Tap + Add to start.";L.appendChild(e);return}
  rows.slice(0,lim).forEach(function(c){
    var s=status(c),d=document.createElement("div");d.className="c";if(c.exp&&c.exp<ymd){d.style.borderLeft="5px solid var(--er)"}else if(c.exp&&c.exp<=soonD){d.style.borderLeft="5px solid var(--wn)";d.style.background="var(--wnb)"}
    var r=document.createElement("div");r.className="r";
    var l=document.createElement("div");
    var n=document.createElement("div");n.className="n";n.textContent=c.name||"(no name)";
    var m=document.createElement("div");m.className="m";
    m.textContent=[!prov?c.prov||"No provider":"",c.area,c.phone,c.mac?"MAC "+c.mac:"",c.box?"Box "+c.box:"",c.addr].filter(Boolean).join(" · ");
    var m2=document.createElement("div");m2.className="m";
    m2.textContent=(c.amt?c.amt+" / month":"")+(c.pkg?" ("+c.pkg+")":"")+" · due on the "+c.day+" (week "+wkOf(c.day)+")"+(c.start?" · since "+fmt(c.start):"")+(c.exp?" · expires "+fmt(c.exp)+exTxt(c.exp):"")+(c.cs?" · "+(c.cs==="disc"?"DISCONNECTED":"PAUSED"):"")+(addedTs(c)?" · added "+fmt(ds(new Date(addedTs(c)))):"")+(c.rn?" · renewed "+c.rn+"x":"")+(c.note?" · "+c.note:"");
    l.appendChild(n);l.appendChild(m);l.appendChild(m2);
    var tg=document.createElement("span");tg.className="tag "+(c.cs?"due":s);tg.textContent=c.cs?(c.cs==="disc"?"Disconnected":"Paused"):{paid:"Paid",due:"Due",over:"Overdue"}[s];
    if(selMode&&role==="admin"){var cbx=document.createElement("input");cbx.type="checkbox";cbx.style.cssText="width:22px;height:22px;margin-right:8px;vertical-align:middle";cbx.checked=!!sel[c.id];cbx.onchange=function(){if(cbx.checked)sel[c.id]=1;else delete sel[c.id];bulkBar()};n.insertBefore(cbx,n.firstChild)}
    var av=document.createElement("div");av.className="av "+(c.cs?"due":s);av.textContent=String(c.name||"?").trim().split(/\s+/).slice(0,2).map(function(w){return w.charAt(0)}).join("").toUpperCase();r.appendChild(av);r.appendChild(l);r.appendChild(tg);d.appendChild(r);
    var a=document.createElement("div");a.className="a";
    var pb=document.createElement("button");pb.className=s==="paid"?"":"p";pb.textContent=s==="paid"?"Undo paid":"Mark paid";
    pb.onclick=function(){togglePaid(c)};
    var eb=document.createElement("button");eb.textContent="Edit";eb.onclick=function(){openDlg(c)};
    var db=document.createElement("button");db.textContent="Delete";db.onclick=function(){if(!db.dataset.s){db.dataset.s="1";db.textContent="Tap again to delete";return}remove(c)};
    var oc=(c.cp||[]).filter(function(x){return !x.r}).length,oldc=(c.cp||[]).some(function(x){return !x.r&&x.ts&&Date.now()-x.ts>1728e5});
    function mk(t,f){var b=document.createElement("button");b.textContent=t;b.onclick=f;a.appendChild(b);return b}
    a.appendChild(pb);
    if(s==="paid")mk("Receipt",function(){rcpt(c)});else mk("Pay QR",function(){payQR(c)});
    if(c.exp&&c.exp<=soonD){var rb=mk("Renew",function(){if(!rb.dataset.s){rb.dataset.s="1";rb.textContent="Tap again to renew";return}renew(c)})}
    var cb=mk(oc?"Complaints ("+oc+")"+(oldc?" overdue":""):"Complaint",function(){cmp(c)});if(oldc){cb.style.borderColor="var(--er)";cb.style.color="var(--er)"}
    if(role==="admin"){if(c.cs)mk(c.cs==="disc"?"Reconnect":"Resume",function(){setCs(c,"")});else{mk("Pause",function(){setCs(c,"paused")});mk("Disconnect",function(){setCs(c,"disc")})}a.appendChild(eb);a.appendChild(db)}
    d.appendChild(a);L.appendChild(d);
  });
  if(rows.length>lim){var mb=document.createElement("button");mb.textContent="Show more ("+(rows.length-lim)+" left)";mb.style.cssText="width:100%;margin:6px 0 12px";mb.onclick=function(){lim+=200;render()};L.appendChild(mb)}
}

function persist(c){
  if(store){store.doc(c.id).set(c).catch(function(){$("st").textContent="Could not save. Check your connection."})}
  else lsSave();
}
function togglePaid(c){
  var p=(c.paid||[]).slice(),i=p.indexOf(ym);
  if(i>-1)p.splice(i,1);else p.push(ym);
  log(c,i>-1?"Marked unpaid":"Marked paid");c.pd=c.pd||{};if(i>-1)delete c.pd[ym];else c.pd[ym]=ymd;c.paid=p;persist(c);render();
}
function remove(c){
  log(c,"Deleted customer");var bc=Object.assign({},c,{deletedOn:ymd});if(bstore)bstore.doc(c.id).set(bc);else{bin.push(bc);lsBinSave()}cust=cust.filter(function(x){return x.id!==c.id});
  if(store)store.doc(c.id).delete();else lsSave();
  render();
}
function openDlg(c,inl){
  editId=c?c.id:null;$("dt").textContent=c?"Edit customer":"Add customer";
  $("f_name").value=c?c.name:"";$("f_phone").value=c?c.phone||"":"";$("f_box").value=c?c.box||"":"";
  $("f_addr").value=c?c.addr||"":"";fillProv(c?c.prov||"":(prov==="__none"?"":prov));fillPkg(c?c.pkg||"":"");$("f_area").value=c?c.area||"":"";$("f_mac").value=c?c.mac||"":"";dupOk=false;$("de").textContent="";wkMark();$("f_start").value=c?c.start||"":"";$("f_exp").value=c?c.exp||"":"";expEd=!!(c&&c.exp&&c.start&&c.exp!==autoExp(c.start));expTouched=false;$("f_amt").value=c?c.amt||"":"";$("f_day").value=c?c.day:5;$("f_note").value=c?c.note||"":"";
  if(inl){formTo("inline")}else{formTo("dlg");$("dlg").showModal()}
}
$("add").onclick=function(){openDlg(null)};
var expEd=false;
$("f_exp").oninput=function(){expEd=true;expTouched=true};
$("f_start").oninput=function(){if(!expEd||!$("f_exp").value)$("f_exp").value=autoExp($("f_start").value)};
$("cx").onclick=function(){if($("cform").parentNode.id==="aform")openDlg(null,true);else $("dlg").close()};
$("q").oninput=render;
$("sv").onclick=function(){
  var name=$("f_name").value.trim();if(!name){$("f_name").focus();return}
  var day=Math.min(31,Math.max(1,parseInt($("f_day").value,10)||1));
  var ex=cust.filter(function(x){return x.id===editId})[0];
  var ph=$("f_phone").value.trim(),mc=$("f_mac").value.trim().toUpperCase();var dp=cust.filter(function(x){return x!==ex&&x.id!==editId&&((ph&&x.phone===ph)||(mc&&x.mac===mc))})[0];if(dp&&!dupOk){$("de").textContent="Possible duplicate: "+dp.name+" already has this phone or MAC ID. Tap Save again to save anyway.";dupOk=true;return}dupOk=false;$("de").textContent="";
  var c={id:ex?ex.id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name:name,phone:$("f_phone").value.trim(),box:$("f_box").value.trim(),addr:$("f_addr").value.trim(),amt:parseFloat($("f_amt").value)||0,day:day,note:$("f_note").value.trim(),prov:$("f_prov").value,area:$("f_area").value.trim(),mac:$("f_mac").value.trim().toUpperCase(),pkg:$("f_pkg").value,xm:expTouched?(($("f_exp").value&&$("f_exp").value!==autoExp($("f_start").value))?1:0):(ex?ex.xm||0:0),ad:ex?(ex.ad||addedTs(ex)):Date.now(),pd:ex?ex.pd||{}:{},cp:ex?ex.cp||[]:[],rn:ex?ex.rn||0:0,start:$("f_start").value,exp:$("f_exp").value,paid:ex?ex.paid||[]:[]};
  if(ex)cust[cust.indexOf(ex)]=c;else cust.push(c);
  log(c,ex?"Edited customer":"Added customer");persist(c);$("dlg").close();render();if(!ex&&$("pgA").style.display!=="none")$("am").textContent="Added "+c.name+". Add another, or open Customer Search to find them.";if(!ex&&$("cform").parentNode.id==="aform"){openDlg(null,true);window.scrollTo(0,0)}
};

function splitRow(l){var o=[],cur="",q=false;for(var i=0;i<l.length;i++){var ch=l[i];if(ch==='"'){if(q&&l[i+1]==='"'){cur+='"';i++}else q=!q}else if(ch===","&&!q){o.push(cur);cur=""}else cur+=ch}o.push(cur);return o}
$("imp").onclick=function(){fillIprov();$("itxt").value="";$("ires").textContent="";$("idlg").showModal()};
$("icx").onclick=function(){$("idlg").close()};
var HM={name:0,customername:0,customer:0,phone:1,phoneno:1,mobile:1,mobileno:1,contact:1,contactno:1,box:2,boxno:2,connectionno:2,boxconnectionno:2,stbno:2,address:3,amount:4,monthlyamount:4,rate:4,price:4,fee:4,dueday:5,dueon:5,billday:5,notes:6,remarks:6,plannotes:6,provider:7,operator:7,network:7,startdate:8,connectiondate:8,connectionstartdate:8,installdate:8,start:8,expirydate:9,expiry:9,enddate:9,validtill:9,area:10,route:10,arearoute:10,package:11,plan:11,paidmonths:12,macid:13,mac:13,macaddress:13};
function cellS(v){if(v instanceof Date){var d=new Date(v.getTime()+432e5);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}return v==null?"":String(v).trim()}
function xlsRows(rows){var h=(rows[0]||[]).map(function(x){return String(x==null?"":x).toLowerCase().replace(/[^a-z0-9]/g,"")}),map=null,st=0;if(h.filter(function(x){return HM.hasOwnProperty(x)}).length>=2&&h.some(function(x){return HM.hasOwnProperty(x)&&HM[x]===0})){map=h.map(function(x){return HM.hasOwnProperty(x)?HM[x]:-1});st=1}var out=[];for(var i=st;i<rows.length;i++){var r=rows[i]||[],o=[];for(var k=0;k<14;k++)o.push("");r.forEach(function(v,j){if(map){if(map[j]>=0)o[map[j]]=cellS(v)}else if(j<14)o[j]=cellS(v)});if(o.join("")==="")continue;out.push(o.map(function(x){return x.replace(/[\t\r\n]+/g," ")}).join("\t"))}return out.join("\n")}
$("ifile").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();if(/\.xlsx?$/i.test(f.name)){if(!window.XLSX){$("ires").textContent="The Excel reader could not load. Save the sheet as CSV and choose that file instead.";return}r.onload=function(){try{var wb=XLSX.read(r.result,{type:"array",cellDates:true}),ws=wb.Sheets[wb.SheetNames[0]],rows=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:""}),t=xlsRows(rows);$("itxt").value=t;$("ires").textContent="Read "+(t?t.split("\n").length:0)+" rows from the first sheet. Check them, then tap Import."}catch(e){$("ires").textContent="Could not read that Excel file."}};r.readAsArrayBuffer(f)}else{r.onload=function(){$("itxt").value=String(r.result)};r.readAsText(f)}};
$("itpl").onclick=function(){if(!window.XLSX){$("ires").textContent="The Excel tools could not load.";return}var ws=XLSX.utils.aoa_to_sheet([["Name","Phone","Box no.","Address","Amount","Due day","Notes","Provider","Start date","Expiry date","Area","Package","Paid months","MAC ID"],["Example Customer","9876543210","B1001","House 12, Main Road",350,5,"","Asianet","2026-01-15","2027-01-15","Town","Basic","","AA:BB:CC:DD:EE:FF"]]),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Customers");save("customers-template.xlsx",XLSX.write(wb,{type:"array",bookType:"xlsx"}))};
$("iok").onclick=function(){
  var lines=$("itxt").value.split(/\r?\n/).filter(function(l){return l.trim()}),n=0,skip=0,dup=0,np=0;
  lines.forEach(function(l,i){
    var p=(l.indexOf("\t")>-1?l.split("\t"):splitRow(l)).map(function(x){return x.trim()});
    if(i===0&&/^(customer\s*)?name$/i.test(p[0]))return;
    if(!p[0]){skip++;return}
    var key=(p[0]+"|"+(p[1]||"")).toLowerCase();
    if(cust.some(function(x){return ((x.name||"")+"|"+(x.phone||"")).toLowerCase()===key})){dup++;return}
    var c={id:"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,6)+n,name:p[0],phone:p[1]||"",box:p[2]||"",addr:p[3]||"",amt:parseFloat((p[4]||"").replace(/[^0-9.]/g,""))||0,day:Math.min(31,Math.max(1,parseInt(p[5],10)||5)),note:p[6]||"",prov:canonProv(p[7]||$("i_prov").value||(prov==="__none"?"":prov)||""),start:parseDate(p[8]),exp:parseDate(p[9])||autoExp(parseDate(p[8])),area:p[10]||"",mac:(p[13]||"").toUpperCase(),pkg:p[11]||"",ad:Date.now()+n,pd:{},cp:[],rn:0,paid:(p[12]||"").split(/[;\s]+/).filter(function(x){return /^\d{4}-\d{2}$/.test(x)})};
    cust.push(c);persist(c);n++;if(!c.prov)np++;
  });
  render();
  $("ires").textContent="Imported "+n+" customers"+(dup?", "+dup+" duplicates skipped":"")+(skip?", "+skip+" rows skipped (no name)":"")+"."+(np?" "+np+" have no provider. Open the No provider tab to assign them.":"");
  if(n)$("itxt").value="";
};
function lsProvs(){try{return JSON.parse(localStorage.getItem(PK)||"[]")}catch(e){return[]}}
$("pcx").onclick=function(){$("pdlg").close()};
$("psv").onclick=function(){var n=$("p_name").value.trim();if(!n)return;if(allProvs().indexOf(n)<0){provs.push(n);if(pstore)pstore.doc("p"+Date.now().toString(36)).set({name:n});else{try{localStorage.setItem(PK,JSON.stringify(provs))}catch(e){}}}prov=n;$("pdlg").close();render()};
function startLocal(){bin=lsBin();acts=lsActs();cfg=Object.assign({},cfg,lsCfg());applyCfg();pkgs=lsPk();provs=lsProvs();cust=lsLoad();$("st").textContent="Saved on this device only.";render()}
function boot(){
render();
var timer=setTimeout(function(){if(!store&&!cust.length)startLocal()},10000);
if(window.claude&&claude.use){
  claude.use("db").then(function(db){
    if(!db){startLocal();return}
    clearTimeout(timer);
    store=db.collection("customers");
    pstore=db.collection("providers");
    pkstore=db.collection("packages");
    bstore=db.collection("bin");
    bstore.onSnapshot(function(s){bin=s.docs.map(function(d){return d.data()});if($("bdlg").open)brRender()});
    astore=db.collection("activity");
    astore.orderBy("t","desc").limit(150).onSnapshot(function(s){acts=s.docs.map(function(d){return d.data()});if($("adlg").open)acRender()});
    cfgdoc=db.collection("settings").doc("cfg");
    cfgdoc.onSnapshot(function(s){if(s.exists){cfg=Object.assign({},cfg,s.data());applyCfg()}});
    pkstore.onSnapshot(function(s){pkgs=s.docs.map(function(d){return Object.assign({id:d.id},d.data())});pkRender();fillPkg($("f_pkg").value)});
    pstore.onSnapshot(function(s){provs=s.docs.map(function(d){return d.data().name}).filter(Boolean);render()});
    store.onSnapshot(function(snap){
      cust=snap.docs.map(function(d){return d.data()});
      $("st").textContent="";rDeb();
    },function(){store=null;startLocal()});
  }).catch(startLocal);
}else startLocal();
}
var adoc=null,AK="cable_auth_v1",SK="cable_session_v1",auth=null,started=false;
function lsA(){try{return JSON.parse(localStorage.getItem(AK)||"null")}catch(e){return null}}
function sha(s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(function(h){return Array.from(new Uint8Array(h)).map(function(x){return("0"+x.toString(16)).slice(-2)}).join("")})}
function rnd(){return Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}
function saveAuth(a){auth=a;if(adoc)return adoc.set(a);try{localStorage.setItem(AK,JSON.stringify(a))}catch(e){}return Promise.resolve()}
function loadAuth(cb){
  var done=false;
  function fin(a,d,off){if(done)return;done=true;adoc=d||null;cb(a,off)}
  setTimeout(function(){fin(lsA(),null,1)},10000);
  if(window.claude&&claude.use){
    claude.use("db").then(function(db){
      if(!db){fin(lsA(),null,1);return}
      var d=db.collection("settings").doc("auth");
      d.get().then(function(s){fin(s.exists?s.data():null,d)}).catch(function(){fin(lsA(),null,1)});
    }).catch(function(){fin(lsA(),null,1)});
  }else fin(lsA(),null);
}
function err(s){$("ge").textContent=s}
function G(t,m,fields,btns){
  greetSet();$("gt").textContent=t;$("gm").textContent=m;$("ge").textContent="";
  var f=$("gf");f.innerHTML="";
  fields.forEach(function(x){var l=document.createElement("label");l.textContent=x[1];var i=document.createElement("input");i.id=x[0];i.type=x[2]||"text";i.autocomplete=x[3]||"off";f.appendChild(l);f.appendChild(i)});
  var b=document.createElement("div");b.className="a";b.style.marginTop="14px";
  btns.forEach(function(x){var e=document.createElement("button");e.textContent=x[0];if(x[2])e.className="p";e.onclick=x[1];b.appendChild(e)});
  f.appendChild(b);$("gate").style.display="flex";
}
function doSetup(){
  var u=$("s_u").value.trim(),p=$("s_p").value,r=$("s_r").value.trim();
  if(!u||p.length<6||!r){err("Enter a username, a password of at least 6 characters and a recovery word.");return}
  var salt=rnd();
  Promise.all([sha(salt+"|"+p),sha(salt+"|"+r.toLowerCase())]).then(function(h){return saveAuth({u:u.toLowerCase(),salt:salt,ph:h[0],rh:h[1]})}).then(startApp).catch(function(){err("Could not save. Please try again.")});
}
function doLogin(){
  if(window.FB){window.__fbManual=1;FB.auth.signInWithEmailAndPassword($("l_u").value.trim(),$("l_p").value).catch(function(){err("Wrong email or password.")});return}
  var u=$("l_u").value.trim().toLowerCase(),p=$("l_p").value;
  var st=(auth.staff||[]).filter(function(x){return x.u===u})[0];
  if(st&&u!==auth.u){sha(st.salt+"|"+p).then(function(h){if(h===st.ph){role="staff";me=u;sumP=1;startApp()}else err("Wrong username or password.")});return}
  sha(auth.salt+"|"+p).then(function(h){if(u===auth.u&&h===auth.ph){role="admin";me=u;sumP=1;startApp()}else err("Wrong username or password.")});
}
function doReset(){
  var r=$("f_r").value.trim().toLowerCase(),p=$("f_p").value;
  if(!r||p.length<6){err("Enter your recovery word and a new password of at least 6 characters.");return}
  Promise.all([sha(auth.salt+"|"+r),sha(auth.salt+"|"+p)]).then(function(h){
    if(h[0]!==auth.rh){err("That recovery word does not match.");return}
    return saveAuth(Object.assign({},auth,{ph:h[1]})).then(function(){showGate("login");$("gm").textContent="Password changed. Please log in."});
  });
}
function showGate(mode){
  if(mode==="offline")G("Can’t reach the shared data","This page could not load the shared login and customer data. Check your internet connection and that the page has been shared with you, then try again.",[],[["Try again",function(){location.reload()},1]]);
  else if(mode==="setup")G("Create your login","First time here. Choose a username and password for this tracker, plus a recovery word you can use to reset the password if you forget it.",[["s_u","Username","text","username"],["s_p","Password (at least 6 characters)","password","new-password"],["s_r","Recovery word (something only you know)"]],[["Create login",doSetup,1]]);
  else if(mode==="forgot"&&window.FB)G("Reset password","Enter your email and we will send you a link to choose a new password.",[["f_e","Email","text","username"]],[["Send reset email",doFbReset,1],["Back",function(){showGate("login")}]]);
  else if(mode==="forgot")G("Reset password","Enter the recovery word you set when you created the login.",[["f_r","Recovery word"],["f_p","New password (at least 6 characters)","password","new-password"]],[["Reset password",doReset,1],["Back",function(){showGate("login")}]]);
  else G("Log in","",[["l_u",window.FB?"Email":"Username","text","username"],["l_p","Password","password","current-password"]],[["Log in",doLogin,1],["Forgot password?",function(){showGate("forgot")}]]);
}
function startApp(){
  try{sessionStorage.setItem(SK,role);sessionStorage.setItem("cable_me",me)}catch(e){}
  $("gate").style.display="none";$("app").style.display="";applyRole();if(started)render();
  if(started)return;started=true;
  function tick(){
    var n=new Date();if(Date.now()-lastAct>6e5&&$("app").style.display!=="none"){doLogout()}
    $("clk").textContent=n.toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"});
    if(n.toDateString()!==now.toDateString()){now=n;ym=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0");ymd=ds(n);soonD=ds(new Date(n.getTime()+(+cfg.soon||30)*864e5));$("mon").textContent=n.toLocaleString("en",{month:"long",year:"numeric"});render()}
  }
  tick();setInterval(tick,1000);boot();
}
function doFbReset(){var e=$("f_e").value.trim();if(!e){err("Enter your email.");return}FB.auth.sendPasswordResetEmail(e).then(function(){$("gm").textContent="If that email has an account, a reset link has been sent."}).catch(function(){err("Could not send the email. Check the address.")})}
function fbGate(){
  var seen=false;setTimeout(function(){if(!seen)showGate("login")},5000);
  FB.auth.onAuthStateChanged(function(u){seen=true;
    if(u){role=(u.email||"").toLowerCase()===String(FB.adminEmail||"").toLowerCase()?"admin":"staff";me=u.email||role;if(!started&&window.__fbManual)sumP=1;startApp()}
    else{if(started){location.reload();return}document.querySelectorAll("dialog[open]").forEach(function(d){d.close()});$("app").style.display="none";showGate("login")}
  });
}
$("gate").onkeydown=function(e){if(e.key==="Enter"){var p=$("gate").querySelector("button.p");if(p)p.click()}};
$("lo").onclick=function(){if(window.FB){FB.auth.signOut();return}try{sessionStorage.removeItem(SK)}catch(e){}$("app").style.display="none";showGate("login")};
if(window.FB){fbGate()}else loadAuth(function(a,off){
  if(off){showGate("offline");return}
  auth=a;
  var ins=false;try{var rr=sessionStorage.getItem(SK);ins=rr==="admin"||rr==="staff";if(ins){role=rr;me=sessionStorage.getItem("cable_me")||rr}}catch(e){}
  if(!a)showGate("setup");else if(ins)startApp();else showGate("login");
});
window.__fvOk=true;
})();
