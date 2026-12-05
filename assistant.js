/* Voice guide for the Customer & Payment Manager.
   Works offline from the app's own help content. Uses the browser's speech
   recognition (microphone) and speech synthesis (spoken answers).
   Follows the app language (English / Malayalam). */
(function(){
try{
var $=function(i){return document.getElementById(i)};
function LG(){try{return localStorage.getItem("cable_lang_v1")==="ml"?"ml":"en"}catch(e){return"en"}}
function X(a){return a[LG()==="ml"?1:0]}
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,syn=window.speechSynthesis;
var muted=false;try{muted=localStorage.getItem("fv_va_mute")==="1"}catch(e){}
function T(id){var e=$(id);return e?e.textContent.trim():"0"}
function P(){var e=$("dsc");return e?e.textContent.trim():""}

/* ---------- interface text [English, Malayalam] ---------- */
var UI={
title:["Voice guide","വോയ്സ് ഗൈഡ്"],
ph:["Ask a question or tap the mic","ചോദ്യം ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ മൈക്ക് അമർത്തൂ"],
hi:["Hi! I am your voice guide. Tap the mic and ask me anything about this app, or pick a question below.","നമസ്കാരം! ഞാൻ നിങ്ങളുടെ വോയ്സ് ഗൈഡ് ആണ്. മൈക്ക് അമർത്തി ഈ ആപ്പിനെക്കുറിച്ച് എന്തും ചോദിക്കാം, അല്ലെങ്കിൽ താഴെയുള്ള ഒരു ചോദ്യം തിരഞ്ഞെടുക്കാം."],
on:["You are on the %s tab.","നിങ്ങൾ ഇപ്പോൾ %s ടാബിലാണ്."],
listen:["Listening… speak now","കേൾക്കുന്നു… സംസാരിക്കൂ"],
nosr:["Voice input does not work in this browser. Please type your question, or open the site in Chrome.","ഈ ബ്രൗസറിൽ ശബ്ദം വഴി ചോദിക്കാൻ കഴിയില്ല. ചോദ്യം ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ Chrome ൽ സൈറ്റ് തുറക്കൂ."],
perm:["The microphone is blocked. Allow microphone access for this site in your browser settings, or type your question.","മൈക്രോഫോൺ തടഞ്ഞിരിക്കുന്നു. ബ്രൗസർ ക്രമീകരണത്തിൽ ഈ സൈറ്റിന് മൈക്രോഫോൺ അനുവദിക്കൂ, അല്ലെങ്കിൽ ചോദ്യം ടൈപ്പ് ചെയ്യൂ."],
nolang:["This browser cannot listen in this language. Please type your question.","ഈ ബ്രൗസറിന് ഈ ഭാഷയിൽ കേൾക്കാൻ കഴിയില്ല. ചോദ്യം ടൈപ്പ് ചെയ്യൂ."],
brave:["Brave blocks voice input. Please type your question, or use Chrome or Edge for voice.","Brave ശബ്ദ ഇൻപുട്ട് തടയുന്നു. ചോദ്യം ടൈപ്പ് ചെയ്യൂ, അല്ലെങ്കിൽ ശബ്ദത്തിന് Chrome അല്ലെങ്കിൽ Edge ഉപയോഗിക്കൂ."],
nospeech:["I did not hear anything. Tap the mic and try again.","ഒന്നും കേട്ടില്ല. മൈക്ക് അമർത്തി വീണ്ടും ശ്രമിക്കൂ."],
srerr:["Voice input had a problem. Check your internet connection and try again, or type your question.","ശബ്ദ ഇൻപുട്ടിൽ പ്രശ്നം വന്നു. ഇന്റർനെറ്റ് പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കൂ, അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യൂ."],
dunno:["Sorry, I did not understand that. Try asking in a different way, for example: how do I mark a customer as paid? Or pick a question below.","ക്ഷമിക്കണം, മനസ്സിലായില്ല. മറ്റൊരു രീതിയിൽ ചോദിക്കൂ, ഉദാഹരണത്തിന്: ഉപഭോക്താവ് അടച്ചതായി എങ്ങനെ രേഖപ്പെടുത്താം? അല്ലെങ്കിൽ താഴെയുള്ള ഒരു ചോദ്യം തിരഞ്ഞെടുക്കൂ."],
na:["That option is only available to the admin.","ഇത് അഡ്മിന് മാത്രമേ ലഭ്യമാകൂ."],
novoice:["Your device has no Malayalam voice, so I will show the answers as text only.","നിങ്ങളുടെ ഉപകരണത്തിൽ മലയാളം ശബ്ദം ഇല്ല, അതിനാൽ ഉത്തരങ്ങൾ എഴുത്തായി മാത്രം കാണിക്കും."],
open:["Open voice guide","വോയ്സ് ഗൈഡ് തുറക്കുക"],
close:["Close","അടയ്ക്കുക"],
mic:["Speak","സംസാരിക്കുക"],
stopm:["Stop listening","കേൾക്കുന്നത് നിർത്തുക"],
send:["Send","അയയ്ക്കുക"],
spOn:["Voice answers are on. Tap to turn off.","ശബ്ദ ഉത്തരങ്ങൾ ഓണാണ്. ഓഫ് ചെയ്യാൻ അമർത്തുക."],
spOff:["Voice answers are off. Tap to turn on.","ശബ്ദ ഉത്തരങ്ങൾ ഓഫാണ്. ഓൺ ചെയ്യാൻ അമർത്തുക."],
langBtn:["മലയാളം","English"],
langTip:["Switch the app to Malayalam","ആപ്പ് ഇംഗ്ലീഷിലേക്ക് മാറ്റുക"]
};
function u(k){return X(UI[k])}
function openT(n){return LG()==="ml"?n+" തുറക്കുന്നു.":"Opening "+n+"."}
function goT(n){return LG()==="ml"?n+" ലേക്ക് പോവുക":"Take me to "+n}

var TABN=[["Dashboard","ഡാഷ്ബോർഡ്"],["Customer Search","ഉപഭോക്തൃ തിരയൽ"],["Add Customer","ഉപഭോക്താവിനെ ചേർക്കുക"],["Reports & Export","റിപ്പോർട്ടും എക്സ്പോർട്ടും"],["Messages","സന്ദേശങ്ങൾ"],["Settings","ക്രമീകരണങ്ങൾ"],["Collection","പിരിവ്"]];
var PAGES=["pgD","pgS","pgA","pgR","pgM","pgG","pgC"];
function curTab(){for(var i=0;i<PAGES.length;i++){var e=$(PAGES[i]);if(e&&e.style.display!=="none")return i+1}return 1}

/* ---------- knowledge base ---------- */
var HERE={
1:["You are on the Dashboard. The cards show Active, Expiring soon, Expired, Yet to pay, Paused and Disconnected customers. Tap a card to see the names, or tap the download button on it to save that list. Packages, Staff, Activity and Bin are below the cards.","ഇത് ഡാഷ്ബോർഡ് ആണ്. സജീവം, ഉടൻ കാലാവധി തീരുന്നവ, കാലാവധി കഴിഞ്ഞവ, അടയ്ക്കാനുള്ളവർ, താൽക്കാലികമായി നിർത്തിയവ, വിച്ഛേദിച്ചവ എന്നിവയുടെ കാർഡുകൾ ഇവിടെ കാണാം. പേരുകൾ കാണാൻ കാർഡ് തൊടുക, ആ ലിസ്റ്റ് സേവ് ചെയ്യാൻ അതിലെ ഡൗൺലോഡ് ബട്ടൺ അമർത്തുക. കാർഡുകൾക്ക് താഴെ പാക്കേജുകൾ, സ്റ്റാഫ്, പ്രവർത്തനങ്ങൾ, ബിൻ എന്നിവയുണ്ട്."],
2:["You are on Customer Search. Type a name, phone number, MAC ID or date, or tap Scan. Use the filters and the chips like Due, Overdue and Paid to narrow the list. Each customer has buttons such as Mark paid, Receipt, Pay QR, Renew and Edit.","ഇത് ഉപഭോക്തൃ തിരയൽ ആണ്. പേര്, ഫോൺ നമ്പർ, MAC ID അല്ലെങ്കിൽ തീയതി ടൈപ്പ് ചെയ്യുക, അല്ലെങ്കിൽ സ്കാൻ അമർത്തുക. ഫിൽട്ടറുകളും ചിപ്പുകളും ഉപയോഗിച്ച് പട്ടിക ചുരുക്കാം. ഓരോ ഉപഭോക്താവിനും അടച്ചതായി രേഖപ്പെടുത്തുക, രസീത്, QR പേയ്മെന്റ്, പുതുക്കുക, എഡിറ്റ് തുടങ്ങിയ ബട്ടണുകൾ ഉണ്ട്."],
3:["You are on Add Customer. Fill in the form and tap Save, or tap Import in bulk to add many customers at once.","ഇത് ഉപഭോക്താവിനെ ചേർക്കുക ടാബ് ആണ്. ഫോം പൂരിപ്പിച്ച് സേവ് അമർത്തുക, അല്ലെങ്കിൽ ഒരുപാട് പേരെ ഒരുമിച്ച് ചേർക്കാൻ ഒരുമിച്ച് ഇമ്പോർട്ട് ചെയ്യുക അമർത്തുക."],
4:["You are on Reports and Export. See the monthly report here, and tap Export customers to save a backup file.","ഇത് റിപ്പോർട്ടും എക്സ്പോർട്ടും ടാബ് ആണ്. ഇവിടെ പ്രതിമാസ റിപ്പോർട്ട് കാണാം, ബാക്കപ്പ് ഫയൽ സേവ് ചെയ്യാൻ ഉപഭോക്താക്കളെ എക്സ്പോർട്ട് ചെയ്യുക അമർത്തുക."],
5:["You are on Messages. Choose a message type and an area, then tap Open next customer to send it on WhatsApp.","ഇത് സന്ദേശങ്ങൾ ടാബ് ആണ്. സന്ദേശത്തിന്റെ തരവും പ്രദേശവും തിരഞ്ഞെടുത്ത്, WhatsApp ൽ അയയ്ക്കാൻ അടുത്ത ഉപഭോക്താവിനെ തുറക്കുക അമർത്തുക."],
6:["You are on Settings. Change the design, business name, UPI ID, warning days, receipt message, password and automatic backup here.","ഇത് ക്രമീകരണങ്ങൾ ടാബ് ആണ്. ഡിസൈൻ, സ്ഥാപനത്തിന്റെ പേര്, UPI ID, മുന്നറിയിപ്പ് ദിവസങ്ങൾ, രസീതിലെ സന്ദേശം, പാസ്‌വേഡ്, സ്വയം ബാക്കപ്പ് എന്നിവ ഇവിടെ മാറ്റാം."],
7:["You are on Collection. The cards show how many customers paid and how much was collected this month. Pick a month to see who paid and download the list.","ഇത് പിരിവ് ടാബ് ആണ്. ഈ മാസം എത്ര പേർ അടച്ചു, എത്ര പിരിച്ചു എന്ന് കാർഡുകൾ കാണിക്കും. ഒരു മാസം തിരഞ്ഞെടുത്ത് ആരൊക്കെ അടച്ചു എന്ന് കാണാം, ലിസ്റ്റ് ഡൗൺലോഡ് ചെയ്യാം."]
};
var KB=[];
function I(id,k,q,a,go,gl){KB.push({id:id,k:k,q:q,a:a,go:go,gl:gl})}

I("what",["what can you do","who are you","your name","how do you work","guide me","voice guide","help","നീ ആര്","നിങ്ങൾ ആര്","എന്തൊക്കെ ചെയ്യാ","എന്ത് ചെയ്യാ","സഹായം","സഹായിക്ക"],
 ["What can you do?","നിനക്ക് എന്തൊക്കെ ചെയ്യാൻ കഴിയും?"],
 ["I am your voice guide. Ask me how to do anything in this app, like adding a customer, marking a payment, sending WhatsApp messages or taking a backup. I can also tell you the current numbers, like how many customers are expiring. Say open and a tab name, like open Collection, and I will take you there.","ഞാൻ നിങ്ങളുടെ വോയ്സ് ഗൈഡ് ആണ്. ഉപഭോക്താവിനെ ചേർക്കുന്നത്, പേയ്മെന്റ് രേഖപ്പെടുത്തുന്നത്, WhatsApp സന്ദേശം അയയ്ക്കുന്നത്, ബാക്കപ്പ് എടുക്കുന്നത് തുടങ്ങി ഈ ആപ്പിലെ എന്തും എന്നോട് ചോദിക്കാം. ഉടൻ കാലാവധി തീരുന്നവർ എത്ര എന്നതുപോലുള്ള ഇപ്പോഴത്തെ എണ്ണവും പറഞ്ഞുതരാം. പിരിവ് തുറക്കൂ എന്ന് പറഞ്ഞാൽ ഞാൻ അവിടേക്ക് കൊണ്ടുപോകാം."]);
I("here",["where am i","this page","this screen","this tab","what is this","what can i do here","ഇവിടെ","ഇവിടെ എന്ത്","ഇവിടെ എന്ത് ചെയ്യാ","ഈ പേജ്","ഈ സ്ക്രീൻ","ഈ ടാബ്"],
 ["What can I do here?","ഇവിടെ എന്തൊക്കെ ചെയ്യാം?"],function(){return HERE[curTab()]});
I("hi",["hello","hi","hey","good morning","good evening","നമസ്കാരം","ഹലോ","ഹായ്"],["Hello","നമസ്കാരം"],
 ["Hello! How can I help you today?","നമസ്കാരം! ഇന്ന് ഞാൻ എങ്ങനെ സഹായിക്കണം?"]);
I("thanks",["thank","thanks","നന്ദി","താങ്ക്സ്"],["Thanks","നന്ദി"],
 ["You are welcome. Ask me anything else any time.","സന്തോഷം. എപ്പോൾ വേണമെങ്കിലും വേറെ എന്തും ചോദിക്കാം."]);
I("dash",["dashboard","cards","summary","ഡാഷ്ബോർഡ്","കാർഡ്"],["What do the cards mean?","കാർഡുകളുടെ അർത്ഥം എന്താണ്?"],
 ["The Dashboard cards are Active customers, Expiring soon, Expired, Yet to pay, Paused and Disconnected. Tap a card to see exactly which customers are in it, then tap a customer to open them. The numbers follow the provider tab you have selected.","ഡാഷ്ബോർഡിലെ കാർഡുകൾ: സജീവ ഉപഭോക്താക്കൾ, ഉടൻ കാലാവധി തീരുന്നവ, കാലാവധി കഴിഞ്ഞവ, അടയ്ക്കാനുള്ളവർ, താൽക്കാലികമായി നിർത്തിയവ, വിച്ഛേദിച്ചവ. ഒരു കാർഡ് തൊട്ടാൽ അതിൽ ആരൊക്കെയുണ്ടെന്ന് കാണാം; ഒരാളെ തൊട്ടാൽ അയാളെ തുറക്കും. നിങ്ങൾ തിരഞ്ഞെടുത്ത പ്രൊവൈഡർ ടാബിന് അനുസരിച്ചാണ് എണ്ണം."],"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("cardsdl",["download list","download the list","download button","download active","download expired","download paused","download yet to pay","download disconnected","download customers","list download","save list","ലിസ്റ്റ് ഡൗൺലോഡ്","പട്ടിക ഡൗൺലോഡ്","ഡൗൺലോഡ് ബട്ടൺ"],
 ["How do I download a list?","ഒരു ലിസ്റ്റ് എങ്ങനെ ഡൗൺലോഡ് ചെയ്യാം?"],
 ["On the Dashboard, every card has a download button. Tap it to save that group, like Expired or Yet to pay, as a CSV file that opens in Excel. If a provider tab is selected, only that provider's customers are included.","ഡാഷ്ബോർഡിലെ ഓരോ കാർഡിലും ഒരു ഡൗൺലോഡ് ബട്ടൺ ഉണ്ട്. അത് അമർത്തിയാൽ ആ വിഭാഗം, ഉദാഹരണത്തിന് കാലാവധി കഴിഞ്ഞവ അല്ലെങ്കിൽ അടയ്ക്കാനുള്ളവർ, എക്സലിൽ തുറക്കാവുന്ന CSV ഫയലായി സേവ് ആകും. ഒരു പ്രൊവൈഡർ ടാബ് തിരഞ്ഞെടുത്തിട്ടുണ്ടെങ്കിൽ ആ പ്രൊവൈഡറുടെ ഉപഭോക്താക്കൾ മാത്രമേ ഉണ്ടാകൂ."],"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("active",["active","സജീവ"],["How many active customers?","എത്ര സജീവ ഉപഭോക്താക്കൾ ഉണ്ട്?"],
 function(){var n=T("t1"),p=P();return[n+" active customers ("+p+"). Active means not paused, not disconnected and not expired. Tap the Active card to see the names, or its download button to save the list.","സജീവ ഉപഭോക്താക്കൾ "+n+" ("+p+"). താൽക്കാലികമായി നിർത്തിയവരോ വിച്ഛേദിച്ചവരോ കാലാവധി കഴിഞ്ഞവരോ അല്ലാത്തവരാണ് സജീവം. പേരുകൾ കാണാൻ സജീവ കാർഡ് തൊടുക, ലിസ്റ്റ് സേവ് ചെയ്യാൻ അതിലെ ഡൗൺലോഡ് ബട്ടൺ അമർത്തുക."]},"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("expiring",["expiring","expire soon","about to expire","expires soon","soon to expire","ഉടൻ കാലാവധി","കാലാവധി തീരു","കാലാവധി അടുത്ത"],["How many are expiring soon?","എത്ര പേരുടെ കാലാവധി ഉടൻ തീരും?"],
 function(){var n=T("t2"),p=P();return[n+" customers are expiring soon ("+p+"), within the number of days set in Settings. The bell at the top shows the same people. You can renew them from Customer Search.","ഉടൻ കാലാവധി തീരുന്നവർ "+n+" ("+p+"), ക്രമീകരണങ്ങളിൽ നൽകിയ ദിവസങ്ങൾക്കുള്ളിൽ. മുകളിലെ മണിയിലും ഇതേ ആളുകളെ കാണാം. ഉപഭോക്തൃ തിരയലിൽ നിന്ന് അവരെ പുതുക്കാം."]},"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("expired",["expired","already expired","കാലാവധി കഴിഞ്ഞ","എക്സ്പയർ"],["How many have expired?","എത്ര പേരുടെ കാലാവധി കഴിഞ്ഞു?"],
 function(){var n=T("t3"),p=P();return[n+" customers have expired ("+p+"). Their expiry date has passed. You can renew them from Customer Search.","കാലാവധി കഴിഞ്ഞവർ "+n+" ("+p+"). അവരുടെ കാലാവധി തീയതി കഴിഞ്ഞിരിക്കുന്നു. ഉപഭോക്തൃ തിരയലിൽ നിന്ന് അവരെ പുതുക്കാം."]},"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("yetpay",["yet to pay","unpaid","not paid","pending","dues","who has not paid","overdue","അടയ്ക്കാനുള്ള","അടയ്ക്കാത്ത","കുടിശ്ശിക"],["Who is yet to pay?","ആരാണ് ഇനിയും അടയ്ക്കാനുള്ളത്?"],
 function(){var n=T("t4"),p=P();return[n+" customers are yet to pay this month ("+p+"). Tap the Yet to pay card to see who they are, then message them or mark them paid when they pay.","ഈ മാസം ഇനിയും അടയ്ക്കാനുള്ളവർ "+n+" ("+p+"). അവർ ആരൊക്കെയെന്ന് കാണാൻ അടയ്ക്കാനുള്ളവർ കാർഡ് തൊടുക; അവർ അടയ്ക്കുമ്പോൾ അടച്ചതായി രേഖപ്പെടുത്തുക."]},"mt1",["Dashboard","ഡാഷ്ബോർഡ്"]);
I("paused",["paused","pause","hold","താൽക്കാലിക"],["How do I pause a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ താൽക്കാലികമായി നിർത്താം?"],
 function(){var n=T("t7");return["Tap Pause on the customer's card in Customer Search. Paused customers are counted in their own Paused card, and right now that is "+n+". They are left out of Active, Expired and Yet to pay.","ഉപഭോക്തൃ തിരയലിൽ ഉപഭോക്താവിന്റെ കാർഡിലെ താൽക്കാലികമായി നിർത്തുക അമർത്തുക. അവരെ താൽക്കാലികമായി നിർത്തിയവ എന്ന കാർഡിൽ മാത്രമാണ് കണക്കാക്കുന്നത്, ഇപ്പോൾ അത് "+n+" ആണ്. സജീവം, കാലാവധി കഴിഞ്ഞവ, അടയ്ക്കാനുള്ളവർ എന്നിവയിൽ അവർ ഉണ്ടാകില്ല."]},"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("disc",["disconnected","disconnect","വിച്ഛേദ"],["How do I disconnect a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ വിച്ഛേദിക്കാം?"],
 function(){var n=T("t8");return["Tap Disconnect on the customer's card in Customer Search. Disconnected customers are counted in their own Disconnected card, and right now that is "+n+". They are left out of Active, Expired and Yet to pay.","ഉപഭോക്തൃ തിരയലിൽ ഉപഭോക്താവിന്റെ കാർഡിലെ വിച്ഛേദിക്കുക അമർത്തുക. അവരെ വിച്ഛേദിച്ചവ എന്ന കാർഡിൽ മാത്രമാണ് കണക്കാക്കുന്നത്, ഇപ്പോൾ അത് "+n+" ആണ്. സജീവം, കാലാവധി കഴിഞ്ഞവ, അടയ്ക്കാനുള്ളവർ എന്നിവയിൽ അവർ ഉണ്ടാകില്ല."]},"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("add",["add customer","add a customer","new customer","create customer","register customer","add new","ഉപഭോക്താവിനെ ചേർക്ക","ഉപഭോക്താവിനെ എങ്ങനെ ചേർക്ക","പുതിയ ഉപഭോക്താ","പുതിയ കസ്റ്റമർ"],["How do I add a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ ചേർക്കാം?"],
 ["To add a customer, open the Add Customer tab, fill in the name, phone, provider, monthly amount, due day and connection start date, then tap Save. The expiry date fills in by itself, and the form clears for the next customer.","ഉപഭോക്താവിനെ ചേർക്കാൻ ഉപഭോക്താവിനെ ചേർക്കുക ടാബ് തുറന്ന്, പേര്, ഫോൺ, പ്രൊവൈഡർ, പ്രതിമാസ തുക, അടയ്ക്കേണ്ട ദിവസം, കണക്ഷൻ ആരംഭിച്ച തീയതി എന്നിവ നൽകി സേവ് അമർത്തുക. കാലാവധി തീയതി സ്വയം വരും, അടുത്ത ആൾക്കായി ഫോം ക്ലിയർ ആകും."],"mt3",["Add Customer","ഉപഭോക്താവിനെ ചേർക്കുക"]);
I("import",["bulk","import","template","upload excel","many customers","ഇമ്പോർട്ട്","ഒരുമിച്ച് ചേർ","ടെംപ്ലേറ്റ്"],["How do I import in bulk?","ഒരുമിച്ച് എങ്ങനെ ഇമ്പോർട്ട് ചെയ്യാം?"],
 ["Open Add Customer and tap Import in bulk. Download the Excel template, fill it in, choose the file and tap Import. Customers with the same name and phone that are already saved are skipped. You can also paste rows copied from Excel.","ഉപഭോക്താവിനെ ചേർക്കുക ടാബിൽ ഒരുമിച്ച് ഇമ്പോർട്ട് ചെയ്യുക അമർത്തുക. എക്സൽ ടെംപ്ലേറ്റ് ഡൗൺലോഡ് ചെയ്ത് പൂരിപ്പിച്ച്, ഫയൽ തിരഞ്ഞെടുത്ത് ഇമ്പോർട്ട് അമർത്തുക. അതേ പേരും ഫോൺ നമ്പറും ഉള്ളവരെ വീണ്ടും ചേർക്കില്ല. എക്സലിൽ നിന്ന് കോപ്പി ചെയ്ത വരികൾ പേസ്റ്റ് ചെയ്യുകയും ആകാം."],["mt3","imp"],["Import in bulk","ഒരുമിച്ച് ഇമ്പോർട്ട്"]);
I("search",["search","find customer","find a customer","look up","lookup","തിരയ","കണ്ടെത്ത","സെർച്ച്"],["How do I find a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ കണ്ടെത്താം?"],
 ["Open Customer Search and type a name, phone number, MAC ID or date. You can also tap Scan to find a customer by scanning their box. Use the area, week and sort filters, and the chips like Due, Overdue, Paid, Expiring and Expired to narrow the list.","ഉപഭോക്തൃ തിരയൽ ടാബിൽ പേര്, ഫോൺ നമ്പർ, MAC ID അല്ലെങ്കിൽ തീയതി ടൈപ്പ് ചെയ്യുക. സ്കാൻ അമർത്തി ബോക്സ് സ്കാൻ ചെയ്തും കണ്ടെത്താം. പ്രദേശം, ആഴ്ച, ക്രമം ഫിൽട്ടറുകളും, അടയ്ക്കാനുള്ളത്, കുടിശ്ശിക, അടച്ചു, കാലാവധി തീരുന്നവ, കാലാവധി കഴിഞ്ഞവ എന്നീ ചിപ്പുകളും ഉപയോഗിച്ച് പട്ടിക ചുരുക്കാം."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("markpaid",["mark paid","mark as paid","mark a customer as paid","paid","payment received","received payment","got payment","അടച്ചതായി","അടച്ചു","പണം അടച്ച"],["How do I mark a customer as paid?","ഒരു ഉപഭോക്താവ് അടച്ചതായി എങ്ങനെ രേഖപ്പെടുത്താം?"],
 ["Open Customer Search, find the customer and tap Mark paid on their card. If you tapped it by mistake, the same button changes to Undo paid. To mark many customers at once, tap Select.","ഉപഭോക്തൃ തിരയലിൽ ഉപഭോക്താവിനെ കണ്ടെത്തി അവരുടെ കാർഡിലെ അടച്ചതായി രേഖപ്പെടുത്തുക അമർത്തുക. തെറ്റി അമർത്തിയാൽ അതേ ബട്ടൺ അടച്ചത് തിരുത്തുക എന്നാകും. ഒരുപാട് പേരെ ഒരുമിച്ച് ചെയ്യാൻ തിരഞ്ഞെടുക്കുക അമർത്തുക."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("receipt",["receipt","print","bill","രസീത്","റസീപ്റ്റ്","റിസീപ്റ്റ്","പ്രിന്റ്"],["How do I print a receipt?","രസീത് എങ്ങനെ പ്രിന്റ് ചെയ്യാം?"],
 ["On the customer's card in Customer Search, tap Receipt. You can then print it or save it. The message at the bottom of the receipt can be changed in Settings.","ഉപഭോക്തൃ തിരയലിൽ ഉപഭോക്താവിന്റെ കാർഡിലെ രസീത് അമർത്തുക. പിന്നെ പ്രിന്റ് ചെയ്യുകയോ സേവ് ചെയ്യുകയോ ചെയ്യാം. രസീതിന്റെ അടിയിലെ സന്ദേശം ക്രമീകരണങ്ങളിൽ മാറ്റാം."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("qr",["qr","upi","scan to pay","pay qr","online payment","gpay","google pay","phonepe","ക്യുആർ","ക്യു ആർ","ക്യൂആർ","യുപിഐ"],["How does Pay QR work?","QR പേയ്മെന്റ് എങ്ങനെയാണ് പ്രവർത്തിക്കുന്നത്?"],
 ["Tap Pay QR on the customer's card to show a UPI code for their amount. After you see the money in your UPI app, tap Mark as paid. Set your UPI ID in Settings first.","ഉപഭോക്താവിന്റെ കാർഡിലെ QR പേയ്മെന്റ് അമർത്തിയാൽ അവരുടെ തുകയ്ക്കുള്ള UPI കോഡ് കാണാം. പണം നിങ്ങളുടെ UPI ആപ്പിൽ വന്നത് കണ്ട ശേഷം അടച്ചതായി രേഖപ്പെടുത്തുക അമർത്തുക. ആദ്യം ക്രമീകരണങ്ങളിൽ UPI ID നൽകണം."],"mt6",["Settings","ക്രമീകരണങ്ങൾ"]);
I("renew",["renew","renewal","extend","renew customer","renew expired","പുതുക്ക"],["How do I renew a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ പുതുക്കാം?"],
 ["Renew shows on customers who are expiring or expired. Tap it twice to confirm. To renew many at once, tap Select, tick the customers and choose Renew.","കാലാവധി അടുത്തവർക്കും കഴിഞ്ഞവർക്കും പുതുക്കുക ബട്ടൺ കാണും. സ്ഥിരീകരിക്കാൻ രണ്ടു തവണ അമർത്തുക. ഒരുപാട് പേരെ ഒരുമിച്ച് പുതുക്കാൻ തിരഞ്ഞെടുക്കുക അമർത്തി ആളുകളെ ടിക്ക് ചെയ്ത് പുതുക്കുക തിരഞ്ഞെടുക്കുക."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("delete",["delete","remove customer","bin","recycle","restore","deleted","ഡിലീറ്റ്","ബിൻ","ഒഴിവാക്ക","തിരികെയെടുക്ക"],["How do I delete or restore a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ ഡിലീറ്റ് ചെയ്യാം, തിരികെയെടുക്കാം?"],
 ["On the customer's card tap Delete twice to confirm. Deleted customers go to the Bin on the Dashboard, where you can restore them or delete them forever.","ഉപഭോക്താവിന്റെ കാർഡിലെ ഡിലീറ്റ് രണ്ടു തവണ അമർത്തുക. ഡിലീറ്റ് ചെയ്തവർ ഡാഷ്ബോർഡിലെ ബിന്നിൽ ഉണ്ടാകും; അവിടെ നിന്ന് തിരികെയെടുക്കുകയോ ശാശ്വതമായി ഒഴിവാക്കുകയോ ചെയ്യാം."],"bbin",["the Bin","ബിൻ"]);
I("edit",["edit","change customer","update customer","correct","modify","എഡിറ്റ്","തിരുത്ത"],["How do I edit a customer?","ഒരു ഉപഭോക്താവിനെ എങ്ങനെ എഡിറ്റ് ചെയ്യാം?"],
 ["Tap Edit on the customer's card in Customer Search, change the details and tap Save.","ഉപഭോക്തൃ തിരയലിൽ ഉപഭോക്താവിന്റെ കാർഡിലെ എഡിറ്റ് അമർത്തി വിവരങ്ങൾ മാറ്റി സേവ് അമർത്തുക."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("complaint",["complaint","complain","issue","ticket","പരാതി"],["How do I log a complaint?","ഒരു പരാതി എങ്ങനെ രേഖപ്പെടുത്താം?"],
 ["Tap Complaint on the customer's card to see their complaints and add a new one. Complaints that stay open for more than two days show up in today's summary when you log in.","ഉപഭോക്താവിന്റെ കാർഡിലെ പരാതി അമർത്തി പരാതികൾ കാണുകയും പുതിയത് ചേർക്കുകയും ചെയ്യാം. രണ്ട് ദിവസത്തിലധികം തുറന്നിരിക്കുന്ന പരാതികൾ ലോഗിൻ ചെയ്യുമ്പോൾ ഇന്നത്തെ സംഗ്രഹത്തിൽ കാണാം."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("select",["select","multiple","many at once","bulk action","തിരഞ്ഞെടുക്ക"],["How do I change many customers at once?","ഒരുപാട് ഉപഭോക്താക്കളെ ഒരുമിച്ച് എങ്ങനെ മാറ്റാം?"],
 ["In Customer Search tap Select, then tick the customers or tap Select all shown, which follows your current filters. Then choose Mark paid, Renew, Set area, Set provider or Delete selected.","ഉപഭോക്തൃ തിരയലിൽ തിരഞ്ഞെടുക്കുക അമർത്തി ആളുകളെ ടിക്ക് ചെയ്യുക, അല്ലെങ്കിൽ കാണുന്നവയെല്ലാം തിരഞ്ഞെടുക്കുക അമർത്തുക. പിന്നെ അടച്ചതായി രേഖപ്പെടുത്തുക, പുതുക്കുക, പ്രദേശം നൽകുക, പ്രൊവൈഡർ നൽകുക, അല്ലെങ്കിൽ തിരഞ്ഞെടുത്തവ ഡിലീറ്റ് ചെയ്യുക തിരഞ്ഞെടുക്കുക."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("collection",["collection","collected","collect","who paid","how much money","income","പിരിവ്","പിരിച്ച","കളക്ഷൻ"],["Who paid this month?","ഈ മാസം ആരൊക്കെ അടച്ചു?"],
 function(){var a=T("t5"),b=T("t6");return["This month "+a+" customers have paid and "+b+" has been collected. In the Collection tab you can pick any month to see who paid, and download that list as a CSV file.","ഈ മാസം "+a+" ഉപഭോക്താക്കൾ അടച്ചു, ആകെ "+b+" പിരിച്ചു. പിരിവ് ടാബിൽ ഏത് മാസവും തിരഞ്ഞെടുത്ത് ആരൊക്കെ അടച്ചു എന്ന് കാണാം, ആ പട്ടിക CSV ആയി ഡൗൺലോഡ് ചെയ്യാം."]},"mt7",["Collection","പിരിവ്"]);
I("reports",["report","chart","monthly","റിപ്പോർട്ട്","ചാർട്ട്"],["What is the monthly report?","പ്രതിമാസ റിപ്പോർട്ട് എന്താണ്?"],
 ["Open Reports and Export. The monthly report shows paid and pending amounts for any month, by provider, with a chart for the year.","റിപ്പോർട്ടും എക്സ്പോർട്ടും ടാബ് തുറക്കുക. ഏത് മാസത്തെയും അടച്ചതും ബാക്കിയുമായ തുക പ്രൊവൈഡർ അടിസ്ഥാനത്തിൽ കാണാം, വർഷത്തെ ചാർട്ടും ഉണ്ട്."],"mt4",["Reports & Export","റിപ്പോർട്ടും എക്സ്പോർട്ടും"]);
I("backup",["backup","back up","export","download all","save all","ബാക്കപ്പ്","എക്സ്പോർട്ട്","ബാക്അപ്പ്"],["How do I take a backup?","ബാക്കപ്പ് എങ്ങനെ എടുക്കാം?"],
 ["Open Reports and Export and tap Export customers. It saves everyone in a CSV file that opens in Excel, and you can bring it back with Import in bulk. Do this every few days. Settings also has an option for an automatic daily backup.","റിപ്പോർട്ടും എക്സ്പോർട്ടും ടാബിൽ ഉപഭോക്താക്കളെ എക്സ്പോർട്ട് ചെയ്യുക അമർത്തുക. എല്ലാവരെയും എക്സലിൽ തുറക്കാവുന്ന CSV ഫയലായി സേവ് ചെയ്യും, ഒരുമിച്ച് ഇമ്പോർട്ട് ചെയ്യുക വഴി തിരികെ കൊണ്ടുവരാം. ഇത് ഏതാനും ദിവസം കൂടുമ്പോൾ ചെയ്യുക. ക്രമീകരണങ്ങളിൽ ദിവസവും സ്വയം ബാക്കപ്പ് എടുക്കാനുള്ള ഓപ്ഷനും ഉണ്ട്."],"mt4",["Reports & Export","റിപ്പോർട്ടും എക്സ്പോർട്ടും"]);
I("whatsapp",["whatsapp","message","broadcast","outage","festival","greeting","wish","onam","vishu","eid","christmas","diwali","സന്ദേശ","വാട്സ്ആപ്പ്","വാട്ട്സ്ആപ്പ്","ഓണം","വിഷു","സിഗ്നൽ തടസ്സം","ആശംസ"],["How do I send a WhatsApp message?","WhatsApp സന്ദേശം എങ്ങനെ അയയ്ക്കാം?"],
 ["Open the Messages tab. Choose Outage or a festival greeting, pick the area and edit the message if you like. Tap Open next customer to send it on WhatsApp one by one. To reach many people at once, download the contacts, create a broadcast list in WhatsApp, then copy the message and paste it.","സന്ദേശങ്ങൾ ടാബ് തുറക്കുക. സിഗ്നൽ തടസ്സം അല്ലെങ്കിൽ ഉത്സവ ആശംസ തിരഞ്ഞെടുത്ത്, പ്രദേശം തിരഞ്ഞെടുക്കുക, വേണമെങ്കിൽ സന്ദേശം എഡിറ്റ് ചെയ്യുക. അടുത്ത ഉപഭോക്താവിനെ തുറക്കുക അമർത്തി ഓരോരുത്തർക്കായി WhatsApp ൽ അയയ്ക്കാം. ഒരുപാട് പേർക്ക് ഒരുമിച്ച് അയക്കാൻ കോൺടാക്റ്റുകൾ ഡൗൺലോഡ് ചെയ്ത്, WhatsApp ൽ ബ്രോഡ്കാസ്റ്റ് ലിസ്റ്റ് ഉണ്ടാക്കി, സന്ദേശം കോപ്പി ചെയ്ത് പേസ്റ്റ് ചെയ്യുക."],"mt5",["Messages","സന്ദേശങ്ങൾ"]);
I("settings",["settings","setting","upi id","business name","design","theme","colour","color","password","auto backup","automatic backup","ക്രമീകരണ","സെറ്റിംഗ്സ്","ഡിസൈൻ","പാസ്വേഡ്","പാസ്‌വേഡ്"],["What can I change in Settings?","ക്രമീകരണങ്ങളിൽ എന്തൊക്കെ മാറ്റാം?"],
 ["In Settings you can change the design, business name, UPI ID, how many days before expiry to warn, the receipt message and your password, and turn the automatic daily backup on or off. Tap a design to change the look of the whole site.","ക്രമീകരണങ്ങളിൽ ഡിസൈൻ, സ്ഥാപനത്തിന്റെ പേര്, UPI ID, കാലാവധിക്ക് എത്ര ദിവസം മുമ്പ് മുന്നറിയിപ്പ് വേണം, രസീതിലെ സന്ദേശം, പാസ്‌വേഡ് എന്നിവ മാറ്റാം, ദിവസേനയുള്ള സ്വയം ബാക്കപ്പ് ഓണോ ഓഫോ ആക്കാം. ഒരു ഡിസൈൻ തൊട്ടാൽ സൈറ്റിന്റെ രൂപം മുഴുവൻ മാറും."],"mt6",["Settings","ക്രമീകരണങ്ങൾ"]);
I("mac",["mac","scan","barcode","nuid","nsc","box number","സ്കാൻ","ബാർകോഡ്","മാക്"],["How do I scan the MAC ID?","MAC ID എങ്ങനെ സ്കാൻ ചെയ്യാം?"],
 ["Tap Scan beside the MAC ID and point the camera at the box label. For Kerala Vision it reads the barcode next to NUID. For Asianet it reads the NSC barcode. If that does not scan, put the line starting with NSC inside the dashed box, tap Read printed number, and check it against the label.","MAC ID യുടെ അടുത്തുള്ള സ്കാൻ അമർത്തി ക്യാമറ ബോക്സിലെ ലേബലിലേക്ക് പിടിക്കുക. Kerala Vision ന് NUID ന് അടുത്തുള്ള ബാർകോഡ് വായിക്കും; Asianet ന് NSC ബാർകോഡ് വായിക്കും. സ്കാൻ ആകുന്നില്ലെങ്കിൽ NSC എന്ന് തുടങ്ങുന്ന വരി ഡാഷ് ഇട്ട ബോക്സിനുള്ളിൽ വച്ച് അച്ചടിച്ച നമ്പർ വായിക്കുക അമർത്തി, ലേബലുമായി ഒത്തുനോക്കുക."]);
I("bell",["bell","notification","alert","നോട്ടിഫിക്കേഷൻ","അറിയിപ്പ്","മണി"],["What is the bell for?","മണി എന്തിനാണ്?"],
 ["The red number on the bell at the top is how many customers are expiring soon. Tap the bell to see their names, expiry dates and due week, and share the list on WhatsApp.","മുകളിലെ മണിയിലെ ചുവന്ന സംഖ്യ ഉടൻ കാലാവധി തീരുന്ന ഉപഭോക്താക്കളുടെ എണ്ണമാണ്. മണി അമർത്തിയാൽ പേര്, കാലാവധി തീയതി, അടയ്ക്കേണ്ട ആഴ്ച എന്നിവ കാണാം, പട്ടിക WhatsApp ൽ പങ്കിടുകയും ചെയ്യാം."],"bn",["Notifications","അറിയിപ്പുകൾ"]);
I("dark",["dark mode","dark","night mode","light mode","ഡാർക്ക്","ഇരുട്ട്"],["How do I use dark mode?","ഡാർക്ക് മോഡ് എങ്ങനെ ഉപയോഗിക്കാം?"],
 ["The Dark mode button at the top right switches the colours between light and dark.","മുകളിൽ വലതുവശത്തെ ഡാർക്ക് മോഡ് ബട്ടൺ നിറങ്ങൾ ലൈറ്റും ഡാർക്കും ആയി മാറ്റും."],"th",["dark mode","ഡാർക്ക് മോഡ്"]);
I("big",["bigger","big text","larger","font size","text size","zoom","small text","വലിയ അക്ഷര","അക്ഷര വലിപ്പം"],["How do I make the text bigger?","അക്ഷരങ്ങൾ എങ്ങനെ വലുതാക്കാം?"],
 ["Tap the A plus button at the top to make the text bigger. Tap it again to go back to normal size.","മുകളിലെ A+ ബട്ടൺ അമർത്തിയാൽ അക്ഷരങ്ങൾ വലുതാകും. സാധാരണ വലിപ്പത്തിലേക്ക് മടങ്ങാൻ വീണ്ടും അമർത്തുക."],"bg",["bigger text","വലിയ അക്ഷരങ്ങൾ"]);
I("lang",["language","malayalam","english","മലയാളം","ഇംഗ്ലീഷ്","ഭാഷ"],["How do I change the language?","ഭാഷ എങ്ങനെ മാറ്റാം?"],
 ["Tap the Malayalam or English button at the top to change the language of the whole app. I listen and speak in the same language as the app.","മുകളിലെ മലയാളം അല്ലെങ്കിൽ English ബട്ടൺ അമർത്തിയാൽ ആപ്പിന്റെ മുഴുവൻ ഭാഷയും മാറും. ആപ്പിന്റെ അതേ ഭാഷയിലാണ് ഞാൻ കേൾക്കുകയും സംസാരിക്കുകയും ചെയ്യുന്നത്."],"lg",["the other language","മറ്റേ ഭാഷ"]);
I("providers",["provider","asianet","kerala vision","കേരള വിഷൻ","ഏഷ്യാനെറ്റ്","പ്രൊവൈഡർ"],["What are the provider buttons?","പ്രൊവൈഡർ ബട്ടണുകൾ എന്തിനാണ്?"],
 ["The provider buttons under the tabs, like All, Kerala Vision and Asianet, decide whose customers the numbers and lists show. Tap Plus Provider to add a new one. The No provider button appears when some customers have none.","ടാബുകൾക്ക് താഴെയുള്ള പ്രൊവൈഡർ ബട്ടണുകൾ, അതായത് എല്ലാം, Kerala Vision, Asianet, ഏത് ഉപഭോക്താക്കളുടെ എണ്ണവും പട്ടികയും കാണിക്കണമെന്ന് തീരുമാനിക്കുന്നു. പുതിയത് ചേർക്കാൻ പ്രൊവൈഡർ ചേർക്കുക അമർത്തുക. ചിലർക്ക് പ്രൊവൈഡർ ഇല്ലെങ്കിൽ പ്രൊവൈഡർ ഇല്ല എന്ന ബട്ടൺ വരും."]);
I("packages",["package","plan","price","പാക്കേജ്","പ്ലാൻ"],["How do I add a package?","പാക്കേജ് എങ്ങനെ ചേർക്കാം?"],
 ["Packages are plans with a monthly price. Open Packages on the Dashboard, type the name and price and tap Add package. You can then pick it when you add or edit a customer.","പ്രതിമാസ വിലയുള്ള പ്ലാനുകളാണ് പാക്കേജുകൾ. ഡാഷ്ബോർഡിലെ പാക്കേജുകൾ തുറന്ന് പേരും വിലയും നൽകി പാക്കേജ് ചേർക്കുക അമർത്തുക. പിന്നീട് ഉപഭോക്താവിനെ ചേർക്കുമ്പോഴോ എഡിറ്റ് ചെയ്യുമ്പോഴോ അത് തിരഞ്ഞെടുക്കാം."],"bpk",["Packages","പാക്കേജുകൾ"]);
I("staff",["staff","employee","worker","limited access","സ്റ്റാഫ്","ജീവനക്കാർ"],["What can staff logins do?","സ്റ്റാഫ് ലോഗിനുകൾക്ക് എന്തൊക്കെ ചെയ്യാം?"],
 ["Staff logins have limited access. They can view customers, mark payments, print receipts, renew and log complaints, but they cannot add, edit or delete customers, import, export or see reports. Open Staff on the Dashboard to add one.","സ്റ്റാഫ് ലോഗിനുകൾക്ക് പരിമിതമായ അനുമതിയേ ഉള്ളൂ. അവർക്ക് ഉപഭോക്താക്കളെ കാണാനും പേയ്മെന്റ് രേഖപ്പെടുത്താനും രസീത് പ്രിന്റ് ചെയ്യാനും പുതുക്കാനും പരാതി ചേർക്കാനും കഴിയും, എന്നാൽ ഉപഭോക്താക്കളെ ചേർക്കാനോ എഡിറ്റ് ചെയ്യാനോ ഡിലീറ്റ് ചെയ്യാനോ ഇമ്പോർട്ടോ എക്സ്പോർട്ടോ ചെയ്യാനോ റിപ്പോർട്ടുകൾ കാണാനോ കഴിയില്ല. ഒരെണ്ണം ചേർക്കാൻ ഡാഷ്ബോർഡിലെ സ്റ്റാഫ് തുറക്കുക."],"bst",["Staff","സ്റ്റാഫ്"]);
I("activity",["activity","history","audit","who changed","പ്രവർത്തന","ആക്ടിവിറ്റി"],["Who changed what?","ആര് എന്ത് മാറ്റി?"],
 ["Activity shows who changed what and when. Open it from the Dashboard.","ആര് എന്ത് എപ്പോൾ മാറ്റി എന്ന് പ്രവർത്തനങ്ങളിൽ കാണാം. ഡാഷ്ബോർഡിൽ നിന്ന് അത് തുറക്കുക."],"bac",["Activity","പ്രവർത്തനങ്ങൾ"]);
I("filters",["area","route","week filter","filter","sort","പ്രദേശം","ഏരിയ","ഫിൽട്ടർ"],["How do I use the filters?","ഫിൽട്ടറുകൾ എങ്ങനെ ഉപയോഗിക്കാം?"],
 ["In Customer Search, the area filter picks a route, the week filter shows customers due in week 1 to 4, and the sort box orders the list by name, latest added or oldest added.","ഉപഭോക്തൃ തിരയലിൽ പ്രദേശം ഫിൽട്ടർ ഒരു റൂട്ട് തിരഞ്ഞെടുക്കും, ആഴ്ച ഫിൽട്ടർ 1 മുതൽ 4 വരെ ആഴ്ചകളിൽ അടയ്ക്കേണ്ടവരെ കാണിക്കും, ക്രമം ബോക്സ് പേര്, പുതിയതായി ചേർത്തവർ, പഴയവർ എന്ന ക്രമത്തിൽ പട്ടിക ഒരുക്കും."],"mt2",["Customer Search","ഉപഭോക്തൃ തിരയൽ"]);
I("dueday",["due day","due date","due week","day of the month","അടയ്ക്കേണ്ട ദിവസം","ആഴ്ച"],["What is the due day?","അടയ്ക്കേണ്ട ദിവസം എന്താണ്?"],
 ["Due day is the day of the month when the customer should pay. Type the day, or tap 1st to 4th week: the 1st week is days 1 to 7, the 2nd is 8 to 14, the 3rd is 15 to 21 and the 4th is 22 to month end.","അടയ്ക്കേണ്ട ദിവസം എന്നത് മാസത്തിലെ ഏത് ദിവസമാണ് ഉപഭോക്താവ് അടയ്ക്കേണ്ടത് എന്നതാണ്. ദിവസം ടൈപ്പ് ചെയ്യുക, അല്ലെങ്കിൽ 1 മുതൽ 4 വരെ ആഴ്ച അമർത്തുക: 1-ാം ആഴ്ച 1 മുതൽ 7 വരെ, 2-ാം ആഴ്ച 8 മുതൽ 14 വരെ, 3-ാം ആഴ്ച 15 മുതൽ 21 വരെ, 4-ാം ആഴ്ച 22 മുതൽ മാസാവസാനം വരെ."]);
I("login",["forgot password","forgotten password","reset password","forgot","cannot log in","can't log in","login","log in","sign in","മറന്ന","പാസ്വേഡ് മറന്ന","ലോഗിൻ"],["I forgot my password","പാസ്‌വേഡ് മറന്നുപോയി"],
 ["On the login screen, tap Forgot password to reset it. Log in with the shared username or email and password. Once you are in, you can change your password in Settings.","ലോഗിൻ സ്ക്രീനിൽ പാസ്‌വേഡ് മറന്നോ? അമർത്തി റീസെറ്റ് ചെയ്യാം. പങ്കിട്ട ഉപയോക്തൃനാമം അല്ലെങ്കിൽ ഇമെയിലും പാസ്‌വേഡും ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക. ഉള്ളിൽ കയറിയ ശേഷം ക്രമീകരണങ്ങളിൽ പാസ്‌വേഡ് മാറ്റാം."]);
I("logout",["log out","logout","sign out","ലോഗ് ഔട്ട്","ലോഗൗട്ട്"],["How do I log out?","ലോഗ് ഔട്ട് എങ്ങനെ ചെയ്യാം?"],
 ["Tap Log out at the top right of the page.","പേജിന്റെ മുകളിൽ വലതുവശത്തുള്ള ലോഗ് ഔട്ട് അമർത്തുക."]);
I("trouble",["not working","error","stuck","refresh","files do not match","does not load","broken","പ്രശ്നം","ശരിയാകുന്നില്ല","പ്രവർത്തിക്കുന്നില്ല","എറർ"],["Something is not working","എന്തോ ശരിയാകുന്നില്ല"],
 ["Refresh the page first. If it says files do not match, upload all the website files again and refresh. Keep a recent backup from Reports and Export. If it still does not work, tap Contact to call or email us.","ആദ്യം പേജ് റിഫ്രഷ് ചെയ്യുക. ഫയലുകൾ പൊരുത്തപ്പെടുന്നില്ല എന്ന് കാണിച്ചാൽ എല്ലാ വെബ്‌സൈറ്റ് ഫയലുകളും വീണ്ടും അപ്‌ലോഡ് ചെയ്ത് റിഫ്രഷ് ചെയ്യുക. റിപ്പോർട്ടും എക്സ്പോർട്ടും ടാബിൽ നിന്ന് പുതിയ ബാക്കപ്പ് സൂക്ഷിക്കുക. എന്നിട്ടും ശരിയായില്ലെങ്കിൽ ബന്ധപ്പെടുക അമർത്തി ഞങ്ങളെ വിളിക്കുകയോ ഇമെയിൽ ചെയ്യുകയോ ചെയ്യുക."],"cnt",["Contact","ബന്ധപ്പെടുക"]);
I("contact",["contact","support","call you","phone number","email you","ബന്ധപ്പെട","കോൺടാക്റ്റ്","സപ്പോർട്ട്"],["How do I contact support?","സപ്പോർട്ടിനെ എങ്ങനെ ബന്ധപ്പെടാം?"],
 ["Tap Contact at the top to call us or send us an email.","ഞങ്ങളെ വിളിക്കാനോ ഇമെയിൽ അയയ്ക്കാനോ മുകളിലെ ബന്ധപ്പെടുക അമർത്തുക."],"cnt",["Contact","ബന്ധപ്പെടുക"]);
I("helpdlg",["full help","help page","manual","instructions","tutorial","സഹായ പേജ്","മാനുവൽ"],["Open the full Help page","പൂർണ്ണ സഹായ പേജ് തുറക്കുക"],
 ["Here is the full Help page. You can read it in English or Malayalam.","ഇതാ പൂർണ്ണ സഹായ പേജ്. ഇത് ഇംഗ്ലീഷിലോ മലയാളത്തിലോ വായിക്കാം."],"hlp",["Help","സഹായം"]);

var SUG={1:["here","dash","cardsdl","expiring","backup"],2:["here","search","markpaid","receipt","renew"],3:["here","add","import","dueday","mac"],4:["here","backup","reports"],5:["here","whatsapp","what"],6:["here","settings","qr","lang"],7:["here","collection","cardsdl","backup"]};
var BYID={};KB.forEach(function(it){BYID[it.id]=it});

/* ---------- matching ---------- */
function norm(s){return String(s||"").toLowerCase().replace(/[\u200b-\u200d\ufeff]/g,"").replace(/[?.!,;:]/g," ").replace(/\s+/g," ").trim()}
KB.forEach(function(it){it.n=it.k.map(function(kw){var n=norm(kw);return{t:n,re:/^[a-z]+$/.test(n)&&n.length<=4?new RegExp("\\b"+n+"\\b"):null}})});
function has(q,kw){return kw.re?kw.re.test(q):q.indexOf(kw.t)>-1}
function match(list){var best=null,bs=0;list.forEach(function(t){var q=norm(t);if(!q)return;KB.forEach(function(it){var s=0;it.n.forEach(function(kw){if(has(q,kw))s+=kw.t.length});if(s>bs){bs=s;best=it}})});return best}
var CMD=/\b(open|go to|goto|take me|show me|navigate|switch|launch)\b|തുറക്ക|തുറക്കൂ|കാണിക്ക|പോകൂ|പോവുക|കൊണ്ടുപോ|മാറ്റൂ|മാറ്റുക/;
var HOW=/\bhow\b|എങ്ങനെ|എന്താണ്/;
function isCmd(list){var q=norm(list[0]);return CMD.test(q)&&!HOW.test(q)}

/* ---------- spoken output ---------- */
var noVoiceShown=false;
function pickVoice(l){var v=syn&&syn.getVoices?syn.getVoices():[];var want=l==="ml"?"ml":"en";var exact=l==="ml"?"ml-in":"en-in";var f=null;v.forEach(function(x){var c=String(x.lang||"").toLowerCase().replace("_","-");if(c===exact&&!f)f=x});if(f)return f;v.forEach(function(x){var c=String(x.lang||"").toLowerCase().replace("_","-");if(c.indexOf(want)===0&&!f)f=x});return f}
function stopSpeak(){try{if(syn)syn.cancel()}catch(e){}}
function speak(t){if(muted||!syn||!window.SpeechSynthesisUtterance)return;try{var l=LG(),v=pickVoice(l);if(l==="ml"&&!v&&syn.getVoices().length&&!noVoiceShown){noVoiceShown=true;addMsg("bot",u("novoice"));return}syn.cancel();var s=new SpeechSynthesisUtterance(t);s.lang=l==="ml"?"ml-IN":"en-IN";if(v)s.voice=v;s.rate=.95;syn.speak(s)}catch(e){}}

/* ---------- interface ---------- */
var SV={
mic:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
on:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
off:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
x:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
send:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l16-8-6 16-2-7-8-1z"/></svg>'
};
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e}

var fab=el("button","va-fab",SV.mic);fab.type="button";fab.style.display="none";
var panel=el("div","va-panel");panel.hidden=true;panel.setAttribute("role","dialog");
var hd=el("div","va-h"),ttl=el("b");
var bLang=el("button");bLang.type="button";
var bSp=el("button");bSp.type="button";
var bX=el("button","",SV.x);bX.type="button";
hd.appendChild(ttl);hd.appendChild(bLang);hd.appendChild(bSp);hd.appendChild(bX);
var log=el("div","va-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");
var chips=el("div","va-chips");
var st=el("div","va-st");
var row=el("div","va-row");
var inp=el("input");inp.type="text";inp.autocomplete="off";
var bMic=el("button","va-mic",SV.mic);bMic.type="button";
var bSend=el("button","va-send",SV.send);bSend.type="button";
row.appendChild(inp);row.appendChild(bSend);row.appendChild(bMic);
panel.appendChild(hd);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(st);panel.appendChild(row);
document.body.appendChild(fab);document.body.appendChild(panel);

function addMsg(who,text,it){var m=el("div","va-m "+(who==="me"?"va-me":"va-bot"));m.textContent=text;if(who==="bot"&&it&&it.go){var g=el("button","va-go");g.type="button";g.textContent=goT(X(it.gl));g.onclick=function(){runGo(it)};m.appendChild(g)}log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
function ans(it){var a=typeof it.a==="function"?it.a():it.a;return X(a)}
function reply(text,it){addMsg("bot",text,it);speak(text)}
function runGo(it){var ids=[].concat(it.go),f=$(ids[0]);if(!f||getComputedStyle(f).display==="none"){reply(u("na"));return false}var i=0;(function step(){var e=$(ids[i]);if(e)e.click();i++;if(i<ids.length)setTimeout(step,300)})();closePanel(true);return true}

function respond(it,cmd){
 if(!it){reply(u("dunno"));return}
 if(cmd&&it.go){var nm=X(it.gl);var f=$([].concat(it.go)[0]);if(!f||getComputedStyle(f).display==="none"){reply(u("na"));return}var t=openT(nm);addMsg("bot",t);speak(t);runGo(it);return}
 reply(ans(it),it)}
function ask(list){list=list.filter(function(t){return String(t||"").trim()});if(!list.length)return;addMsg("me",list[0].trim());respond(match(list),isCmd(list));drawChips()}
function askIt(it){addMsg("me",X(it.q));respond(it,false);drawChips()}

function drawChips(){chips.innerHTML="";(SUG[curTab()]||SUG[1]).forEach(function(id){var it=BYID[id];if(!it)return;var b=el("button","va-chip");b.type="button";b.textContent=X(it.q);b.onclick=function(){askIt(it)};chips.appendChild(b)})}
function labels(){ttl.textContent=u("title");inp.placeholder=u("ph");inp.setAttribute("aria-label",u("ph"));fab.setAttribute("aria-label",u("open"));fab.title=u("open");bX.setAttribute("aria-label",u("close"));bX.title=u("close");bSend.setAttribute("aria-label",u("send"));bSend.title=u("send");bLang.textContent=u("langBtn");bLang.title=u("langTip");panel.setAttribute("aria-label",u("title"));spLabel();micLabel()}
function spLabel(){bSp.innerHTML=muted?SV.off:SV.on;var t=muted?u("spOff"):u("spOn");bSp.setAttribute("aria-label",t);bSp.title=t}
function micLabel(){var t=listening?u("stopm"):u("mic");bMic.setAttribute("aria-label",t);bMic.title=t}

var opened=false;
function openPanel(){panel.hidden=false;fab.style.display="none";labels();if(!opened||!log.children.length){opened=true;log.innerHTML="";addMsg("bot",u("hi")+" "+u("on").replace("%s",X(TABN[curTab()-1])));if(!SR)addMsg("bot",u("nosr"))}drawChips();setTimeout(function(){log.scrollTop=log.scrollHeight},0)}
function closePanel(keepSpeech){stopListen();if(!keepSpeech)stopSpeak();panel.hidden=true;sync()}
function sync(){var app=$("app"),vis=app&&app.style.display!=="none";if(!vis&&!panel.hidden){panel.hidden=true;stopListen();stopSpeak()}fab.style.display=vis&&panel.hidden?"flex":"none"}

/* ---------- microphone ---------- */
var rec=null,listening=false;
function setListening(v){listening=v;bMic.className="va-mic"+(v?" on":"");st.textContent=v?u("listen"):"";micLabel()}
function stopListen(){if(rec){try{rec.abort()}catch(e){}rec=null}setListening(false)}
function startListen(){
 if(!SR){reply(u("nosr"));return}
 stopSpeak();
 var r;try{r=new SR()}catch(e){reply(u("nosr"));return}
 rec=r;r.lang=LG()==="ml"?"ml-IN":"en-IN";r.interimResults=true;r.maxAlternatives=3;r.continuous=false;
 var got=false;
 r.onstart=function(){setListening(true)};
 r.onresult=function(ev){var res=ev.results[ev.results.length-1];inp.value=res[0].transcript;if(res.isFinal){got=true;var alts=[];for(var i=0;i<res.length;i++)alts.push(res[i].transcript);inp.value="";ask(alts)}};
 r.onerror=function(ev){got=true;var e=ev&&ev.error;if(e==="aborted")return;addMsg("bot",e==="not-allowed"||e==="service-not-allowed"?u("perm"):e==="no-speech"?u("nospeech"):e==="language-not-supported"?u("nolang"):(e==="network"&&navigator.brave)?u("brave"):u("srerr"))};
 r.onend=function(){setListening(false);rec=null;if(!got&&inp.value.trim()){var t=inp.value;inp.value="";ask([t])}};
 try{r.start()}catch(e){setListening(false);rec=null}
}

/* ---------- wiring ---------- */
fab.onclick=openPanel;
bX.onclick=function(){closePanel(false)};
bMic.onclick=function(){if(listening)stopListen();else startListen()};
bSend.onclick=function(){var t=inp.value;inp.value="";ask([t])};
inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();bSend.onclick()}});
bSp.onclick=function(){muted=!muted;try{localStorage.setItem("fv_va_mute",muted?"1":"")}catch(e){}if(muted)stopSpeak();spLabel()};
bLang.onclick=function(){var b=$("lg");if(b)b.click()};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden&&!document.querySelector("dialog[open]"))closePanel(false)});
["lg","lg2"].forEach(function(i){var b=$(i);if(b)b.addEventListener("click",function(){setTimeout(function(){labels();drawChips()},80)})});
if(syn&&syn.addEventListener)try{syn.addEventListener("voiceschanged",function(){})}catch(e){}
var app=$("app");if(app)new MutationObserver(sync).observe(app,{attributes:true,attributeFilter:["style"]});
if(!SR)bMic.style.display="none";
labels();sync();
}catch(err){try{console.error("Voice guide could not start:",err)}catch(e){}}
})();
