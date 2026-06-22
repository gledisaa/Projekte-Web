
// let studenti = {
//     emri:"disa",
//     mosha:19,
//     gjinia:'F',

//     fle: function (){
//         document.write("disa fle gjum");
//     }
// }

// document.write(studenti.emri);
// document.write(studenti.mosha);
// studenti.fle();

let shprehjet = [
    {
        thenia:"create more than you consume",
        autori:"anonymous"
    },
    {
        thenia:"carpe diem",
        autori:"anonymous"
    },
    {
        thenia:"chose peace",
        autori:"anonymous"
    },
    {
        thenia:"to travel is to live",
        autori:"anonymous"
    },
    {
        thenia:"is it better to speak or to die?",
        autori:"anonymous"
    },
    {
        thenia:"stay light dream bright",
        autori:"anonymous"
    },
    {
        thenia:"it is what it is",
        autori:"anonymous"
    },
    {
        thenia:"be a unicorn",
        autori:"anonymous"
    },
    {
        thenia:"dont be jelaous be inspired",
        autori:"anonymous"
    },
    {
        thenia:"home is where your mom is",
        autori:"anonymous"
    }
];



function gjenero(){
    
    
    let n = Math.floor(Math.random()*shprehjet.length);
    console.log(n);

    let thinia = document.getElementById("thenia");
    let autori = document.getElementById("autori");

    autori.innerHTML= ""+shprehjet[n].autori;
    thenia.innerHTML = ""+shprehjet[n].thenia;
}