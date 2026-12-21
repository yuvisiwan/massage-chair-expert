const cfg=window.SITE_CONFIG||{};
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
const consent=localStorage.getItem('analytics-consent');
const cookie=document.querySelector('#cookie');
if(cookie&&consent===null)cookie.hidden=false;
gtag('consent','default',{analytics_storage:consent==='yes'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
if(cfg.ga4Id&&cfg.ga4Id.startsWith('G-')){
  const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.ga4Id);document.head.append(tag);
  gtag('js',new Date());gtag('config',cfg.ga4Id);
}
const accept=document.querySelector('#accept'),decline=document.querySelector('#decline');
if(accept)accept.addEventListener('click',()=>{localStorage.setItem('analytics-consent','yes');gtag('consent','update',{analytics_storage:'granted'});if(cookie)cookie.hidden=true});
if(decline)decline.addEventListener('click',()=>{localStorage.setItem('analytics-consent','no');if(cookie)cookie.hidden=true});
document.querySelectorAll('[data-track="call"]').forEach(a=>a.addEventListener('click',()=>{if(localStorage.getItem('analytics-consent')==='yes')gtag('event','click_to_call',{page_location:location.href,button_location:a.dataset.location||'link'})}));
document.querySelectorAll('[data-track="whatsapp"]').forEach(a=>a.addEventListener('click',()=>{if(localStorage.getItem('analytics-consent')==='yes')gtag('event','click_whatsapp',{page_location:location.href,button_location:a.dataset.location||'link'})}));
