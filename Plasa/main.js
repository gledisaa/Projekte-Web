let slider = document.querySelector(".slider");
let images = [
    "url(images/slide1.jpeg)",
    "url(images/slide2.jpeg)",
    "url(images/slide3.jpeg)"
];

let x = 0;

function slide(nr){
    if (nr == 1) {
        if(x == 3){
            x = 0;
        }
        else x++;
        
        slider.style.backgroundImage = images[x];
    }
    else {
        if(x == 0){
            x = 3;
        }
        else x--;

        slider.style.backgroundImage = images[x];
    }
}