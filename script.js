const buton = document.getElementById("buton");
const nume = document.getElementById("nume"); 
const descriere = document.getElementById("descriere");
const educatie = document.getElementById("educatie");
const pasiuni = document.getElementById("pasiuni");
const pagina = document.getElementById("pagina");

buton.addEventListener("click", function () {
    nume.textContent = "Ing. Negrut Octavian";
    descriere.textContent = "DevOps Engineer";
    educatie.innerHTML = "<h2>Realizari</h2> <p>Absolvent ETTI</p>";
    pasiuni.innerHTML = "<h2>Experiente</h2> <p>Concursuri relevante</p>";

    poza.src = "images/poza2.jpg";
    poza.alt = "pozapoza";
    poza.style.opacity = "1";
    poza.style.border = "5px, solid, green";

    pagina.style.backgroundColor = "#ccc";
    pagina.style.fontFamily = "Arial, Helvetica, sans-seris";
});

const anNastere = document.getElementById("anNastere");
const ancurent = new Date().getFullYear();
const varsta = ancurent - parseInt(anNastere.textContent);

anNastere.onmouseover = function () {
    anNastere.textContent = varsta + "ani";
};

annastere.onmouseout = function () {
    anNastere.textContent = varsta + "ani";
};