
let hero = document.querySelector(".slider");

function ndrysho(nr) {
    if (nr == 1) {
        hero.style.backgroundImage = "url(images/slide1.webp)";
    }
    else if (nr == 2) {
        hero.style.backgroundImage = "url(images/slide2.webp)";
    }
    else if (nr == 3) {
        hero.style.backgroundImage = "url(images/slide3.webp)";
    }
    else {
        hero.style.backgroundImage = "url(images/slide4.webp)";
    }
}

function posht(){
    window.scrollBy(
        {
            top:700,
            behavior:"smooth"
        }
    );
}