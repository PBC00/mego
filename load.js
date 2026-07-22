const noBtn = document.getElementById("noBtn");


if(noBtn){


function escapeNo(e){

e.preventDefault();


let x = Math.random() * 
(window.innerWidth - 100);


let y = Math.random() *
(window.innerHeight - 50);



noBtn.style.position="fixed";

noBtn.style.left=x+"px";

noBtn.style.top=y+"px";


}



noBtn.addEventListener("click", escapeNo);


noBtn.addEventListener("touchstart", escapeNo);


}

document.addEventListener("DOMContentLoaded", function(){


const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");



if(envelope && letter){


    envelope.onclick = function(){


        console.log("Envelope opened");


        envelope.classList.add("open");


        setTimeout(function(){


            letter.style.display="block";


            letter.classList.add("show");


        },800);



    };


}



});