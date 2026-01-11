let hr = document.getElementById("h");
let min = document.getElementById("m");
let sec = document.getElementById("s");

function displaytime(){
    let date = new Date();
    
    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();

    let hrotation = 30 * hh + mm/2;
    let minrotation = 6 * mm;
    let secrotation = 6 * ss;

    hr.style.transform = `rotate(${hrotation}deg)`;
    min.style.transform = `rotate(${minrotation}deg)`;
    sec.style.transform = `rotate(${secrotation}deg)`;
}

setInterval(displaytime, 1000);