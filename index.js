var brd = document.getElementById("brd");
var pp = document.getElementById("pp");
var art = document.getElementById("art");
var glr = document.getElementById("glr");
var vid = document.getElementById("vid");
var beranda = document.getElementById("beranda");
var profile = document.getElementById("profile");
var artikel = document.getElementById("artikel");
var galery = document.getElementById("galery");
var video = document.getElementById("video");
brd.addEventListener("click", function(){
    beranda.style.display="block";
    profile.style.display="none";
    artikel.style.display="none";
    galery.style.display="none";
    video.style.display="none";
})
pp.addEventListener("click", function(){
    beranda.style.display="none";
    profile.style.display="block";
    artikel.style.display="none";
    galery.style.display="none";
    video.style.display="none";
})
art.addEventListener("click", function(){
    beranda.style.display="none";
    profile.style.display="none";
    artikel.style.display="block";
    galery.style.display="none";
    video.style.display="none";
})
glr.addEventListener("click", function(){
    beranda.style.display="none";
    profile.style.display="none";
    artikel.style.display="none";
    galery.style.display="block";
    video.style.display="none";
})
vid.addEventListener("click", function(){
    beranda.style.display="none";
    profile.style.display="none";
    artikel.style.display="none";
    galery.style.display="none";
    video.style.display="block";
})
/**bagian tombol galery */
var pertama = document.getElementById("pertama");
var kedua = document.getElementById("kedua");
var ketiga = document.getElementById("ketiga");
var keempat = document.getElementById("keempat");
var kelima = document.getElementById("kelima");
/**bagian tombol galery */
var satu = document.getElementById("satu");
var dua = document.getElementById("dua");
var tiga = document.getElementById("tiga");
var empat = document.getElementById("empat");
var lima = document.getElementById("lima");
pertama.addEventListener("click", function(){
    satu.style.display="block";
    dua.style.display="none";
    tiga.style.display="none";
    empat.style.display="none";
    lima.style.display="none";
})
kedua.addEventListener("click", function(){
   satu.style.display="none";
   dua.style.display="block";
    tiga.style.display="none";
    empat.style.display="none";
    lima.style.display="none";
})
ketiga.addEventListener("click", function(){
    satu.style.display="none";
    dua.style.display="none";
    tiga.style.display="block";
    empat.style.display="none";
    lima.style.display="none";
})
kelima.addEventListener("click", function(){
    satu.style.display="none";
    dua.style.display="none";
    tiga.style.display="none";
    empat.style.display="none";
    lima.style.display="block";
})