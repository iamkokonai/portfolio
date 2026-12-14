/* Яндекс Метрика. Впишите номер счётчика в METRIKA_ID, и статистика заработает.
   Цели (создайте их в Метрике как «JavaScript-событие» с такими идентификаторами):
   whatsapp — нажатие на любую кнопку WhatsApp
   telegram — нажатие на ссылку Telegram
   phone, email — нажатие на телефон и почту */
(function(){
  var METRIKA_ID=115066851;
  var goal=function(){};
  if(METRIKA_ID){
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
    for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
    (window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+METRIKA_ID,'ym');
    ym(METRIKA_ID,'init',{ssr:true,webvisor:true,clickmap:true,ecommerce:'dataLayer',referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
    goal=function(g){try{ym(METRIKA_ID,'reachGoal',g)}catch(e){}};
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me')>-1)goal('whatsapp');
    else if(h.indexOf('t.me')>-1)goal('telegram');
    else if(h.indexOf('tel:')===0)goal('phone');
    else if(h.indexOf('mailto:')===0)goal('email');
  },true);
})();
