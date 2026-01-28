let hr = document.getElementById("h");
let min = document.getElementById("m");
let sec = document.getElementById("s");
let dotsContainer = document.getElementById("dots");

// Generate minute markers
for (let i = 1; i <= 60; i++) {
    let dot = document.createElement("div");
    dot.className = i % 5 === 0 ? "dot big" : "dot";
    dot.style.setProperty("--i", i);
    dotsContainer.appendChild(dot);
}

function displaytime() {
    let date = new Date();
    
    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();
    let ms = date.getMilliseconds();

    // Smoother rotations
    let hrotation = (30 * hh) + (mm / 2);
    let minrotation = (6 * mm) + (ss / 10);
    let secrotation = (6 * ss) + (ms * 0.006); // 6 degrees / 1000ms = 0.006 degrees per ms

    hr.style.transform = `rotate(${hrotation}deg)`;
    min.style.transform = `rotate(${minrotation}deg)`;
    sec.style.transform = `rotate(${secrotation}deg)`;

    requestAnimationFrame(displaytime);
}

// Start the animation
requestAnimationFrame(displaytime);
