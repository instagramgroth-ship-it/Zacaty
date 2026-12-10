const GA_ID = "";      // G-XXXXXXXXXX
const ADS_ID = "";     // ca-pub-XXXXXXXXXXXXXXXX
function load(src){const s=document.createElement('script');s.async=true;s.src=src;s.crossOrigin='anonymous';document.head.appendChild(s)}
if(GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID);load('https://www.googletagmanager.com/gtag/js?id='+GA_ID)}
if(ADS_ID)load('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ADS_ID);
