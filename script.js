// ======================================
// ELEMENTS
// ======================================

const cover = document.getElementById("cover");
const bookContainer = document.getElementById("bookContainer");
const startBtn = document.getElementById("startBtn");
const music = document.getElementById("bgmusic");

const pages = document.querySelectorAll(".page");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const revealButtons = document.querySelectorAll(".revealBtn");

let currentPage = 0;

// ======================================
// OPEN BOOK
// ======================================

startBtn.addEventListener("click", () => {

    cover.style.display = "none";
    bookContainer.style.display = "block";

    pages[0].classList.add("active");

    music.play().catch(() => {
        console.log("Music autoplay blocked.");
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ======================================
// SHOW PAGE
// ======================================

function showPage(index){

    pages.forEach(page=>{
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === pages.length - 1;

}

showPage(currentPage);

// ======================================
// NEXT
// ======================================

nextBtn.addEventListener("click",()=>{

    if(currentPage < pages.length-1){

        currentPage++;

        showPage(currentPage);

        sparkle();

    }

});

// ======================================
// PREVIOUS
// ======================================

prevBtn.addEventListener("click",()=>{

    if(currentPage > 0){

        currentPage--;

        showPage(currentPage);

        sparkle();

    }

});

// ======================================
// REVEAL MESSAGE
// ======================================

revealButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const message =
        button.nextElementSibling;

        if(message.style.display=="block"){

            message.style.display="none";

            button.innerText="Unlock Memory ❤️";

        }

        else{

            message.style.display="block";

            button.innerText="Hide Memory";

            createHearts();

            typeWriter(message.querySelector("p"));

        }

    });

});

// ======================================
// TYPEWRITER EFFECT
// ======================================

function typeWriter(element){

    const original = element.dataset.text || element.innerText;

    element.dataset.text = original;

    element.innerText = "";

    let i=0;

    const typing = setInterval(()=>{

        element.innerHTML += original.charAt(i);

        i++;

        if(i>=original.length){

            clearInterval(typing);

        }

    },25);

}

// ======================================
// FLOATING HEARTS
// ======================================

function createHearts(){

    for(let i=0;i<20;i++){

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"vw";

        heart.style.top="100vh";

        heart.style.fontSize=(20+Math.random()*20)+"px";

        heart.style.animationDuration=(3+Math.random()*3)+"s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },6000);

    }

}

// ======================================
// SPARKLE EFFECT
// ======================================

function sparkle(){

    for(let i=0;i<12;i++){

        let star=document.createElement("div");

        star.innerHTML="✨";

        star.style.position="fixed";

        star.style.left=Math.random()*100+"vw";

        star.style.top=Math.random()*100+"vh";

        star.style.fontSize="24px";

        star.style.pointerEvents="none";

        star.style.animation="fadeOut 2s forwards";

        document.body.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },2000);

    }

}

// ======================================
// FADEOUT ANIMATION
// ======================================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fadeOut{

0%{

opacity:1;

transform:scale(1);

}

100%{

opacity:0;

transform:scale(3);

}

}

`;

document.head.appendChild(style);

// ======================================
// KEYBOARD SUPPORT
// ======================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

});

// ======================================
// PHOTO ZOOM
// ======================================

const photos=document.querySelectorAll(".memory");

photos.forEach(photo=>{

    photo.addEventListener("click",()=>{

        if(photo.style.transform==="scale(1.6)"){

            photo.style.transform="scale(1)";

            photo.style.zIndex="1";

        }

        else{

            photo.style.transform="scale(1.6)";

            photo.style.transition=".6s";

            photo.style.zIndex="999";

        }

    });

});

// ======================================
// FINAL SURPRISE
// ======================================

if(pages.length>0){

    const lastPage=pages[pages.length-1];

    const surprise=document.createElement("button");

    surprise.innerHTML="🎁 One Last Surprise";

    surprise.style.marginTop="30px";

    surprise.onclick=function(){

        alert("❤️ Happy Raksha Bandhan ❤️\n\nThank you for filling my childhood with countless beautiful memories.\n\nNo matter where life takes us,\nYou will always be my first best friend.\n\nLove You Forever ❤️");

    };

    lastPage.appendChild(surprise);

}
