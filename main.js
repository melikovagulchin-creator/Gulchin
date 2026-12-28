let giris = document.getElementById("giris");

let pencere = document.getElementById("pencere");
let bagla = document.getElementById("bagla");
let legv = document.getElementById("legv");

giris.onclick = function(){
    pencere.showModal();
}

bagla.onclick = function(){
    pencere.close();
}

legv.onclick = function(){
 pencere.close();
}
let axtaris = document.querySelector(".axtaris input");

document.getElementById("axtar").onclick = function(){
    axtaris.focus();
    axtaris.setCustomValidity(axtaris.value.trim() ? "Trail search is unavailable in this demo." : "Enter a park, peak, or trail name.");
    axtaris.reportValidity();
}


axtaris.oninput = function(){
    axtaris.setCustomValidity("");
}

document.getElementById("daxil").onclick = function(){
alert("Demo only. Sign in is unavailable.");
}

pencere.onclose = function(){
     document.getElementById("sifre").value = "";
}
