
const loginBtn = document.getElementById("loginBtn");
const password = document.getElementById("password");
const error = document.getElementById("error");


const loginPage = document.getElementById("loginPage");
const mainPage = document.getElementById("mainPage");


const gift1 = document.getElementById("gift1");
const gift2 = document.getElementById("gift2");


const birthdayPage = document.getElementById("birthdayPage");
const letterPage = document.getElementById("letterPage");


const back1 = document.getElementById("back1");
const back2 = document.getElementById("back2");



/* Password Check */

loginBtn.onclick = function(){

    if(password.value === "160706"){

        loginPage.classList.add("hidden");

        mainPage.classList.remove("hidden");

    }

    else{

        error.innerHTML="❌ Wrong Password";

    }

};





/* Gift 1 */

gift1.onclick=function(){


    mainPage.classList.add("hidden");

    birthdayPage.classList.remove("hidden");



    // Fireworks Confetti

    confetti({

        particleCount:250,
        spread:150,
        origin:{
            y:0.6
        }

    });



    setTimeout(()=>{

        confetti({

            particleCount:150,
            spread:180

        });


    },1000);



};





/* Gift 2 */


gift2.onclick=function(){


    mainPage.classList.add("hidden");

    letterPage.classList.remove("hidden");


};






/* Back Button Gift 1 */


back1.onclick=function(){


    birthdayPage.classList.add("hidden");

    mainPage.classList.remove("hidden");


};






/* Back Button Letter */


back2.onclick=function(){


    letterPage.classList.add("hidden");

    mainPage.classList.remove("hidden");


};







/* Floating Hearts */


function createHeart(){


    let heart=document.createElement("div");


    heart.className="heart";


    heart.innerHTML="💖";


    heart.style.left =
    Math.random()*100+"vw";


    heart.style.fontSize =
    (15 + Math.random()*25)+"px";



    heart.style.animationDuration =
    (4 + Math.random()*3)+"s";



    document.body.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },7000);


}



setInterval(createHeart,500);