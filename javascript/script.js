// Sulap di skill.html //

let judul = document.getElementById('h1');
let Tombol = document.getElementById('tombol');
let input = document.getElementById('inputan');

Tombol.addEventListener("click", peringatan)

function peringatan() {
    if(input.value.trim() === ""){
        alert("Isi sesuatu!")
    } else {
        judul.innerText = "Selamat datang, " + input.value + "!" + " Keren ga?";
    }
}

// -------------------------- //