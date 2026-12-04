(function(){
  var c=window.FIREBASE_CONFIG;
  if(!c||!c.apiKey||c.apiKey.indexOf("PASTE")===0||!window.firebase)return;
  firebase.initializeApp(c);
  var fs=firebase.firestore();
  try{fs.settings({ignoreUndefinedProperties:true})}catch(e){}
  try{fs.enablePersistence({synchronizeTabs:true}).catch(function(){})}catch(e){}
  window.FB={auth:firebase.auth(),adminEmail:String(window.ADMIN_EMAIL||"").toLowerCase()};
  window.claude={use:function(n){return Promise.resolve(n==="db"?fs:null)}};
})();
