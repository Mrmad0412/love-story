/* ===========================
LOADING SCREEN
=========================== */

window.onload = function () {

    setTimeout(function () {

        document
            .getElementById("loading")
            .classList
            .add("hidden");

        document
            .getElementById("passwordPage")
            .classList
            .remove("hidden");

    }, 2500);

};


/* ===========================
PASSWORD CHECK
=========================== */

function checkPassword() {

    let password = document
        .getElementById("password")
        .value
        .trim();

    if (password === "12/12/2009") {

        document
            .getElementById("passwordPage")
            .classList
            .add("hidden");

        document
            .getElementById("accessPage")
            .classList
            .remove("hidden");

        typeWriter();

    } else {

        alert("Wrong Password ❤️");

    }

}


/* ===========================
TYPEWRITER EFFECT
=========================== */

const message =
"Access Granted..... You have already entered my heart, Cutie 🙈😘";

let index = 0;

function typeWriter() {

    const text = document.getElementById("typing");

    text.innerHTML = "";

    index = 0;

    const timer = setInterval(function () {

        text.innerHTML += message.charAt(index);

        index++;

        if (index >= message.length) {

            clearInterval(timer);

            document
                .getElementById("nextButton")
                .classList
                .remove("hidden");

        }

    }, 45);

}


/* ===========================
OPEN GIFT PAGE
=========================== */

function openGiftPage() {

    document
        .getElementById("accessPage")
        .classList
        .add("hidden");

    document
        .getElementById("giftPage")
        .classList
        .remove("hidden");

}


/* ===========================
NAUGHTY NO BUTTON
=========================== */

function moveNo() {

    const btn = document.getElementById("noBtn");

    btn.style.position = "absolute";

    btn.style.left = Math.random() * 75 + "%";

    btn.style.top = Math.random() * 75 + "%";

}


/* ===========================
OPEN CARDS
=========================== */

function openCards() {

    document
        .getElementById("giftPage")
        .classList
        .add("hidden");

    document
        .getElementById("cardPage")
        .classList
        .remove("hidden");

}
/* ===========================
KISS CARD
=========================== */

function showKiss() {

    document.getElementById("cardPage").classList.add("hidden");

    alert("💋 Muuuaaahhh... A Big Kiss For My Cutie ❤️😘");

    document.getElementById("lovePage").classList.remove("hidden");

    setTimeout(function () {

        document.getElementById("lovePage").classList.add("hidden");

        document.getElementById("proposalPage").classList.remove("hidden");

    }, 18000);

}


/* ===========================
HUG CARD
=========================== */

function showHug(){

    document.getElementById("cardPage").classList.add("hidden");

    alert("🤗 A Tight Warm Hug From Your Patidev ❤️");

    document.getElementById("lovePage").classList.remove("hidden");

    setTimeout(function(){

        document.getElementById("lovePage").classList.add("hidden");

        document.getElementById("proposalPage").classList.remove("hidden");

    },18000);

}

/* ===========================
LOVE LETTER
=========================== */

function showLetter(){

    document.getElementById("cardPage").classList.add("hidden");

    document.getElementById("letterPage").classList.remove("hidden");

}

/* ===========================
CONTINUE
=========================== */

function openLovePage(){

    document
    .getElementById("letterPage")
    .classList
    .add("hidden");


    document
    .getElementById("lovePage")
    .classList
    .remove("hidden");


    setTimeout(function(){

        document
        .getElementById("bestGF")
        .classList
        .remove("hidden");

    },18000);



    setTimeout(function(){

        document
        .getElementById("lovePage")
        .classList
        .add("hidden");


        document
        .getElementById("proposalPage")
        .classList
        .remove("hidden");

    },21000);

}
/* ===========================
FINAL PROPOSAL
=========================== */

function acceptLove(){

    document
    .getElementById("proposalPage")
    .classList
    .add("hidden");


    document
    .getElementById("endingPage")
    .classList
    .remove("hidden");


    createHearts();

}


/* ===========================
LAST NO BUTTON
=========================== */

function moveLastNo(){

    let btn = document.getElementById("lastNo");

    btn.style.position = "absolute";

    btn.style.left = (Math.random()*75) + "%";

    btn.style.top = (Math.random()*75) + "%";

}


/* ===========================
FLOATING HEARTS
=========================== */

function createHearts(){

    setInterval(function(){

        let heart = document.createElement("div");

        heart.className = "floatingHeart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random()*100 + "vw";

        heart.style.fontSize =
        (18 + Math.random()*30) + "px";


        document.body.appendChild(heart);


        setTimeout(function(){

            heart.remove();

        },6000);


    },250);

}


/* ===========================
ENDING HEARTS
=========================== */

setInterval(function(){

    let ending =
    document.getElementById("endingPage");


    if(ending.classList.contains("hidden")){

        return;

    }


    let heart =
    document.createElement("div");


    heart.className = "floatingHeart";

    heart.innerHTML = "💖";

    heart.style.left =
    Math.random()*100 + "vw";


    heart.style.fontSize =
    (20 + Math.random()*25) + "px";


    document.body.appendChild(heart);


    setTimeout(function(){

        heart.remove();

    },6000);


},400);