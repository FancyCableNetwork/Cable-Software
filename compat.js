/* Browser compatibility helpers (Firefox, Safari, Edge, Brave, Opera).
   Loaded before script.js. Each fix only switches on when the browser needs it. */
(function(){
try{
  /* 1. Month picker: Firefox and desktop Safari have no <input type="month">.
        Swap it for a dropdown of months that behaves the same for script.js. */
  var probe=document.createElement("input");probe.setAttribute("type","month");
  if(probe.type!=="month"){
    var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
    ["c_m","r_m"].forEach(function(id){
      var old=document.getElementById(id);
      if(!old||old.tagName==="SELECT")return;
      var s=document.createElement("select");
      s.id=id;s.className=old.className;
      if(old.getAttribute("style"))s.setAttribute("style",old.getAttribute("style"));
      var d=new Date(),base=d.getFullYear()*12+d.getMonth(),i,n,y,m;
      for(i=12;i>=-72;i--){
        n=base+i;y=Math.floor(n/12);m=n%12;
        var o=document.createElement("option");
        o.value=y+"-"+(m<9?"0":"")+(m+1);
        o.textContent=MN[m]+" "+y;
        s.appendChild(o);
      }
      s.value=d.getFullYear()+"-"+(d.getMonth()<9?"0":"")+(d.getMonth()+1);
      old.parentNode.replaceChild(s,old);
    });
  }
  /* 2. Dialog support for very old browsers (Safari before 15.4). */
  var DP=window.HTMLDialogElement&&window.HTMLDialogElement.prototype;
  if(!DP||!DP.showModal){
    document.documentElement.className+=" nodlg";
    var P=DP||HTMLElement.prototype;
    P.showModal=P.show=function(){this.setAttribute("open","")};
    P.close=function(){if(!this.hasAttribute("open"))return;this.removeAttribute("open");try{this.dispatchEvent(new Event("close"))}catch(e){}};
  }
}catch(e){try{console.error("compat.js:",e)}catch(x){}}
})();
