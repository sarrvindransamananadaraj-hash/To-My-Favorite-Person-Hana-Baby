// =========================
// SCREEN NAVIGATION
// =========================


const screens = document.querySelectorAll(".screen");


function showScreen(id){


    const current =
    document.querySelector(".screen.active");


    if(current){

        current.style.opacity="0";

    }



    setTimeout(()=>{


        screens.forEach(screen=>{

            screen.classList.remove("active");

        });



        const next =
        document.getElementById(id);



        next.classList.add("active");


        next.style.opacity="1";


    },800);


}



// =========================
// WELCOME BUTTON
// =========================


const openButton = document.getElementById("openButton");


openButton.addEventListener("click", () => {


    showScreen("envelopeScreen");


});



// =========================
// ENVELOPE CLICK ANIMATION
// =========================


const envelope = document.querySelector(".envelope");


envelope.addEventListener("click", () => {


    envelope.classList.add("open");


    setTimeout(() => {

        showScreen("loadingScreen");


    },1500);



    setTimeout(() => {

        showScreen("letterScreen");

        startTyping();


    },4000);


});
// =========================
// LOVE LETTER TYPING EFFECT
// =========================


const letterText = `

My dearest Hana ❤️


From the moment you came into my life,
you became someone incredibly special to me.


Thank you for every smile,
every memory,
and every little moment we share together.


You are my happiness,
my comfort,
and the person I always want to make smile.


I hope this little website reminds you
how much you mean to me.


I love you always ❤️


`;


let letterIndex = 0;


function startTyping(){


    const letterBox =
    document.getElementById("loveLetter");


    letterBox.innerHTML = "";

    letterIndex = 0;



    function type(){


        if(letterIndex < letterText.length){


            letterBox.innerHTML += 
            letterText.charAt(letterIndex);


            letterIndex++;


            setTimeout(type,40);


        } else {

            setTimeout(() => {

                showScreen("photoScreen");
                startPhotoSection();

            },3000);


        }


    }


    type();


}
// =========================
// PHOTO SLIDESHOW
// =========================


const photos = [

    "./photos/photo1.jpg",

    "./photos/photo2.jpg",

    "./photos/photo3.jpg"

];


let currentPhoto = 0;


const memoryPhoto =
document.getElementById("memoryPhoto");



function changePhoto(){


    currentPhoto++;


    if(currentPhoto >= photos.length){

        currentPhoto = 0;

    }



    memoryPhoto.style.opacity = "0";



    setTimeout(() => {


        memoryPhoto.src =
        photos[currentPhoto];


        memoryPhoto.style.opacity = "1";


    },500);


}






// =========================
// RELATIONSHIP TIMER
// START DATE: 25 AUGUST 2025
// =========================


const startDate =
new Date("August 25, 2025 00:00:00");



function updateTimer(){


    const now =
    new Date();



    const difference =
    now - startDate;



    const days =
    Math.floor(
        difference /
        (1000 * 60 * 60 * 24)
    );



    const hours =
    Math.floor(
        (difference /
        (1000 * 60 * 60))
        % 24
    );



    const minutes =
    Math.floor(
        (difference /
        (1000 * 60))
        % 60
    );



    const seconds =
    Math.floor(
        (difference /
        1000)
        % 60
    );



    document.getElementById("days")
    .textContent = days;



    document.getElementById("hours")
    .textContent = hours;



    document.getElementById("minutes")
    .textContent = minutes;



    document.getElementById("seconds")
    .textContent = seconds;


}



setInterval(updateTimer,1000);


updateTimer();



// =========================
// AUTOMATIC JOURNEY FLOW
// =========================


setTimeout(() => {


    if(
        document
        .getElementById("timerScreen")
        .classList.contains("active")
    ){

        return;

    }


},1000);
// Check typing completion
const originalType = startTyping;


// =========================
// PHOTO SCREEN FLOW
// =========================


let photoStarted = false;


function startPhotoSection(){


    if(photoStarted) return;


    photoStarted = true;


    setInterval(changePhoto,4000);



    setTimeout(() => {

        showScreen("timerScreen");


        startTimerSection();


    },12000);


}



// =========================
// TIMER FLOW
// =========================


function startTimerSection(){


    setTimeout(() => {


        showScreen("heartScreen");



        setTimeout(() => {


            showScreen("finalScreen");


        },6000);



    },10000);


}



// =========================
// MOBILE TOUCH SUPPORT
// =========================


document
.querySelectorAll("button,.envelope")
.forEach(element => {


    element.addEventListener(
        "touchstart",
        () => {

            element.style.transform =
            "scale(0.95)";

        }
    );



    element.addEventListener(
        "touchend",
        () => {

            element.style.transform =
            "scale(1)";

        }
    );


});



// =========================
// FINAL READY
// =========================


console.log(
"❤️ Hana's Love Website Loaded Successfully ❤️"
);

// =========================
// CLICK SPARKLES
// =========================


document.addEventListener("click", function(e){


    const sparkle =
    document.createElement("div");


    sparkle.innerHTML = "✨";


    sparkle.style.position = "fixed";

    sparkle.style.left =
    e.clientX + "px";

    sparkle.style.top =
    e.clientY + "px";

    sparkle.style.fontSize =
    "25px";


    sparkle.style.pointerEvents =
    "none";


    document.body.appendChild(sparkle);



    setTimeout(() => {

        sparkle.remove();

    },1000);


});