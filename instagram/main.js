let likes = document.getElementById("likes");
let nrLikes = document.getElementById("nrLikes");
let nrAktual = 511;
let uBeLike = false;
let uBeSave = false;

function like() {
    if (uBeLike == false) {
        likes.style.color = "red";
        nrAktual++;
        nrLikes.innerHTML = nrAktual;
        uBeLike = true;
    }
    else {
        likes.style.color = "black";
        nrAktual--;
        nrLikes.innerHTML = nrAktual;
        uBeLike = false;
    }
}

let saves = document.getElementById("bookmark");

function save() {
    if(uBeSave == false){
        saves.style.color = "yellow";
        uBeSave = true;
    }
    else {
        saves.style.color = "black";
        uBeSave = false;
    }
}

let comment = document.querySelector(".comment");

function komento(){
    comment.classList.toggle("shfaq");
}

let komenti = document.getElementById("komenti");
let komentet = document.querySelector(".komentet");

function postoje(){
    let mesazhi = komenti.value;
    komentet.innerHTML += mesazhi +"<br>";
    komenti.value = "";
}
