document.addEventListener("DOMContentLoaded",()=>{
    const cookieBanner=document.getElementById("cookie-banner");
    const acceptButton=document.getElementById("accept-cookies");
    const rejectButton=document.getElementById("reject-cookies");

if(!localStorage.getItem("cookiesAccepted")){
    cookieBanner.style.display="flex";
}

acceptButton.addEventListener("click",()=>{
    localStorage.setItem("cookiesAccepted","true");
    cookieBanner.style.display="none";
});
rejectButton.addEventListener("click",()=>{
    localStorage.setItem("cookiesAccepted","false");
    cookieBanner.style.display="none";
});
});

PDCookieConsent.config({
    "defaultlang"   :"es",
    "brand"         :{
    "dev"           : true,
    "name"          :"Manel Rubio",
    "url"           :"https://v4ztft1w-5500.uks1.devtunnels.ms/Homepage.html",
    "websiteOwner"  :"Scream It Loud"
    },

    "cookiePolicyLink":"https://v4ztft1w-5500.uks1.devtunnels.ms/Homepage.html/politica-cookies",
    "hideModalIn":[
       "https://v4ztft1w-5500.uks1.devtunnels.ms/politicadecookies.html",
        "https://v4ztft1w-5500.uks1.devtunnels.ms/Homepage.html/aviso-legal",
        "https://v4ztft1w-5500.uks1.devtunnels.ms/Homepage.html/politica-privacidad"
    ],
    "showBadges":true,
    "styles":{
        "primaryButton": {
            "bgColor" : "#fab36b",
            "txtColor" :"#000000",

        },
        "secondaryButton": {
            "bgColor" : "#bfbfbf",
            "txtColor": "#000000",
        },
        "cookieButton": {
            "activedColor":"#f88410",
            "disabledColor": "#fbcc9d"
        }

    }

});

PDCookieConsent.blocklist([
    {
    "domain": "https://www.youtube.com/embed/videoseries?si=0O6w-aZh6n7QOGBL&amp;list=OLAK5uy_kSJfZkxM8kTVv1y9OQPvgLzQB0B5KB7Tc",
    "name"  :  "Youtube",
    "actived" :true,
    "editable": false,
    "visible" : false,
    },
    {
        "domain" : "https://www.youtube.com/embed/IAJCGVvaSns?si=L9ihwSwo9P7-s5xQ",
        "name"   : "Youtube",
        "actived" : true,
        "editable" : false,
        "visible"  : false, 
    },
    {
        "domain" : "https://www.youtube.com/embed/S-vpCvZhMQQ?si=RmqgXireIgUYm98g",
        "name"   : "Youtube",
        "actived" :true,
        "editable" : false,
        "visible"  : false,

    }
]);

