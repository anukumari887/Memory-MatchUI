let timer = document.querySelector(".time h1");
let start = document.querySelector(".wrapper button")
let count = 10;
let stop;

let wrapper = document.querySelector(".wrapper");
let section1 = document.querySelector("section1");



start.addEventListener("click", () => {
     setTimeout(() => {
          wrapper.style.top = "-100%";
           if (stop) return; // already running

    stop = setInterval(() => {
        timer.innerHTML = count;

        if(count <= 5){
          timer.style.color = "red"
        }
        if (count <= 0) {
            clearInterval(stop);
             timer.innerHTML = "Time's up";
             timer.style.fontSize = "25px"
            stop = null;
            
            return;
        }

        count--;
    }, 1000);

     }, 0);
   
});

let moves = document.querySelector(".moves h1");
let touch = 0;

let m1 = document.querySelector(".m1");

let flag1 = true;
m1.addEventListener("click", () => {
         touch++;
         console.log(touch);
         moves.textContent = touch;
    if(flag1){
         m1.style.transform = "scaleX(-1)"
         m1.style.backgroundImage = "url('https://i.pinimg.com/736x/2a/e3/b2/2ae3b24ff4cbfef081a47ea521417e6f.jpg')"
         m1.style.backgroundSize = "cover";
         m1.style.backgroundPosition = "center";
         m1.style.backgroundRepeat = "no-repeat";
         flag1 = false;
    }
    else{
         m1.style.transform = "scaleX(1)"
          m1.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m1.style.backgroundSize = "cover";
         m1.style.backgroundPosition = "center";
         m1.style.backgroundRepeat = "no-repeat";
         flag1 = true
    }
})


let m2 = document.querySelector(".m2");

let flag2 = true;
m2.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag2){
         m2.style.transform = "scaleX(-1)"
         m2.style.backgroundImage = "url('https://i.pinimg.com/736x/86/be/be/86bebe424f78971ad1859dfdd42a85c3.jpg')"
         m2.style.backgroundSize = "cover";
         m2.style.backgroundPosition = "center";
         m2.style.backgroundRepeat = "no-repeat";
         flag2 = false;
    }
    else{
         m2.style.transform = "scaleX(1)"
          m2.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m2.style.backgroundSize = "cover";
         m2.style.backgroundPosition = "center";
         m2.style.backgroundRepeat = "no-repeat";
         flag2 = true
    }
})


let m3 = document.querySelector(".m3");

let flag3 = true;
m3.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag3){
         m3.style.transform = "scaleX(-1)"
         m3.style.backgroundImage = "url('https://i.pinimg.com/736x/2e/b1/28/2eb1284fd594d839760b4363cb0e9d51.jpg')"
         m3.style.backgroundSize = "cover";
         m3.style.backgroundPosition = "center";
         m3.style.backgroundRepeat = "no-repeat";
         flag3 = false;
    }
    else{
         m3.style.transform = "scaleX(1)"
          m3.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m3.style.backgroundSize = "cover";
         m3.style.backgroundPosition = "center";
         m3.style.backgroundRepeat = "no-repeat";
         flag3 = true
    }
})


let m4 = document.querySelector(".m4");

let flag4 = true;
m4.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag4){
         m4.style.transform = "scaleX(-1)"
         m4.style.backgroundImage = "url('https://i.pinimg.com/736x/46/23/b3/4623b327d0d37a465b2c51f106824445.jpg')"
         m4.style.backgroundSize = "cover";
         m4.style.backgroundPosition = "center";
         m4.style.backgroundRepeat = "no-repeat";
         flag4 = false;
    }
    else{
         m4.style.transform = "scaleX(1)"
          m4.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m4.style.backgroundSize = "cover";
         m4.style.backgroundPosition = "center";
         m4.style.backgroundRepeat = "no-repeat";
         flag4 = true
    }
})


let m5 = document.querySelector(".m5");

let flag5 = true;
m5.addEventListener("click", () => {
        touch++;
         moves.textContent = touch;
    if(flag5){
         m5.style.transform = "scaleX(-1)"
         m5.style.backgroundImage = "url('https://i.pinimg.com/736x/e5/d4/ff/e5d4ff171d1252f3e056f99ad99af8b6.jpg')"
         m5.style.backgroundSize = "cover";
         m5.style.backgroundPosition = "center";
         m5.style.backgroundRepeat = "no-repeat";
         flag5 = false;
    }
    else{
         m5.style.transform = "scaleX(1)"
          m5.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m5.style.backgroundSize = "cover";
         m5.style.backgroundPosition = "center";
         m5.style.backgroundRepeat = "no-repeat";
         flag5 = true
    }
})

let m6 = document.querySelector(".m6");

let flag6 = true;
m6.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag6){
         m6.style.transform = "scaleX(-1)"
         m6.style.backgroundImage = "url('https://i.pinimg.com/1200x/f8/b9/c0/f8b9c0ccd2d831b92519db433a8eaefc.jpg')"
         m6.style.backgroundSize = "cover";
         m6.style.backgroundPosition = "center";
         m6.style.backgroundRepeat = "no-repeat";
         flag6 = false;
    }
    else{
         m6.style.transform = "scaleX(1)"
          m6.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m6.style.backgroundSize = "cover";
         m6.style.backgroundPosition = "center";
         m6.style.backgroundRepeat = "no-repeat";
         flag6 = true
    }
})


let m7 = document.querySelector(".m7");

let flag7 = true;
m7.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag7){
         m7.style.transform = "scaleX(-1)"
         m7.style.backgroundImage = "url('https://i.pinimg.com/736x/d5/e2/88/d5e2887d38d706106afa4e669d3c42d6.jpg')"
         m7.style.backgroundSize = "cover";
         m7.style.backgroundPosition = "center";
         m7.style.backgroundRepeat = "no-repeat";
         flag7 = false;
    }
    else{
         m7.style.transform = "scaleX(1)"
          m7.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m7.style.backgroundSize = "cover";
         m7.style.backgroundPosition = "center";
         m7.style.backgroundRepeat = "no-repeat";
         flag7 = true
    }
})


let m8 = document.querySelector(".m8");

let flag8 = true;
m8.addEventListener("click", () => {
        touch++;
        moves.textContent = touch;
    if(flag8){
         m8.style.transform = "scaleX(-1)"
         m8.style.backgroundImage = "url('https://i.pinimg.com/1200x/bc/21/ad/bc21ad2539bec6e47efa699caea9e9a2.jpg')"
         m8.style.backgroundSize = "cover";
         m8.style.backgroundPosition = "center";
         m8.style.backgroundRepeat = "no-repeat";
         flag8 = false;
    }
    else{
         m8.style.transform = "scaleX(1)"
          m8.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m8.style.backgroundSize = "cover";
         m8.style.backgroundPosition = "center";
         m8.style.backgroundRepeat = "no-repeat";
         flag8 = true
    }
})


let m9 = document.querySelector(".m9");

let flag9 = true;
m9.addEventListener("click", () => {
     touch++;
       moves.textContent = touch;
    if(flag9){
         m9.style.transform = "scaleX(-1)"
         m9.style.backgroundImage = "url('https://i.pinimg.com/1200x/dd/c2/7f/ddc27f98347eb45780a3966bafc659f0.jpg')"
         m9.style.backgroundSize = "cover";
         m9.style.backgroundPosition = "center";
         m9.style.backgroundRepeat = "no-repeat";
         flag9 = false;
    }
    else{
         m9.style.transform = "scaleX(1)"
          m9.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m9.style.backgroundSize = "cover";
         m9.style.backgroundPosition = "center";
         m9.style.backgroundRepeat = "no-repeat";
         flag9 = true
    }
})


let m10 = document.querySelector(".m10");

let flag10 = true;
m10.addEventListener("click", () => {
     touch++;
     moves.textContent = touch;
    if(flag10){
         m10.style.transform = "scaleX(-1)"
         m10.style.backgroundImage = "url('https://i.pinimg.com/736x/e5/d4/ff/e5d4ff171d1252f3e056f99ad99af8b6.jpg')"
         m10.style.backgroundSize = "cover";
         m10.style.backgroundPosition = "center";
         m10.style.backgroundRepeat = "no-repeat";
         flag10 = false;
    }
    else{
         m10.style.transform = "scaleX(1)"
          m10.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m10.style.backgroundSize = "cover";
         m10.style.backgroundPosition = "center";
         m10.style.backgroundRepeat = "no-repeat";
         flag10 = true
    }
})


let m11 = document.querySelector(".m11");

let flag11 = true;
m11.addEventListener("click", () => {
     touch++;
      moves.textContent = touch;
    if(flag11){
         m11.style.transform = "scaleX(-1)"
         m11.style.backgroundImage = "url('https://i.pinimg.com/1200x/bc/21/ad/bc21ad2539bec6e47efa699caea9e9a2.jpg ')"
         m11.style.backgroundSize = "cover";
         m11.style.backgroundPosition = "center";
         m11.style.backgroundRepeat = "no-repeat";
         flag11 = false;
    }
    else{
         m11.style.transform = "scaleX(1)"
          m11.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m11.style.backgroundSize = "cover";
         m11.style.backgroundPosition = "center";
         m11.style.backgroundRepeat = "no-repeat";
         flag11 = true
    }
})

let m12 = document.querySelector(".m12");

let flag12 = true;
m12.addEventListener("click", () => {
     touch++;
     moves.textContent = touch;
    if(flag12){
         m12.style.transform = "scaleX(-1)"
         m12.style.backgroundImage = "url('https://i.pinimg.com/736x/86/be/be/86bebe424f78971ad1859dfdd42a85c3.jpg')"
         m12.style.backgroundSize = "cover";
         m12.style.backgroundPosition = "center";
         m12.style.backgroundRepeat = "no-repeat";
         flag12 = false;
    }
    else{
         m12.style.transform = "scaleX(1)"
          m12.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m12.style.backgroundSize = "cover";
         m12.style.backgroundPosition = "center";
         m12.style.backgroundRepeat = "no-repeat";
         flag12 = true
    }
})


let m13 = document.querySelector(".m13");

let flag13 = true;
m13.addEventListener("click", () => {
     touch++;
     moves.textContent = touch;
    if(flag13){
         m13.style.transform = "scaleX(-1)"
         m13.style.backgroundImage = "url('https://i.pinimg.com/736x/2e/b1/28/2eb1284fd594d839760b4363cb0e9d51.jpg')"
         m13.style.backgroundSize = "cover";
         m13.style.backgroundPosition = "center";
         m13.style.backgroundRepeat = "no-repeat";
         flag13 = false;
    }
    else{
         m13.style.transform = "scaleX(1)"
          m13.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m13.style.backgroundSize = "cover";
         m13.style.backgroundPosition = "center";
         m13.style.backgroundRepeat = "no-repeat";
         flag13 = true
    }
})


let m14 = document.querySelector(".m14");

let flag14 = true;
m14.addEventListener("click", () => {
     touch++;
      moves.textContent = touch;
    if(flag14){
         m14.style.transform = "scaleX(-1)"
         m14.style.backgroundImage = "url('https://i.pinimg.com/1200x/dd/c2/7f/ddc27f98347eb45780a3966bafc659f0.jpg')"
         m14.style.backgroundSize = "cover";
         m14.style.backgroundPosition = "center";
         m14.style.backgroundRepeat = "no-repeat";
         flag14 = false;
    }
    else{
         m14.style.transform = "scaleX(1)"
          m14.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m14.style.backgroundSize = "cover";
         m14.style.backgroundPosition = "center";
         m14.style.backgroundRepeat = "no-repeat";
         flag14 = true
    }
})


let m15 = document.querySelector(".m15");

let flag15 = true;
m15.addEventListener("click", () => {
     touch++;
   moves.textContent = touch;
    if(flag15){
         m15.style.transform = "scaleX(-1)"
         m15.style.backgroundImage = "url('https://i.pinimg.com/736x/2a/e3/b2/2ae3b24ff4cbfef081a47ea521417e6f.jpg')"
         m15.style.backgroundSize = "cover";
         m15.style.backgroundPosition = "center";
         m15.style.backgroundRepeat = "no-repeat";
         flag15 = false;
    }
    else{
         m15.style.transform = "scaleX(1)"
          m15.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m15.style.backgroundSize = "cover";
         m15.style.backgroundPosition = "center";
         m15.style.backgroundRepeat = "no-repeat";
         flag15 = true
    }
})


let m16 = document.querySelector(".m16");

let flag16 = true;
m16.addEventListener("click", () => {
     touch++;
        moves.textContent = touch;
    if(flag16){
         m16.style.transform = "scaleX(-1)"
         m16.style.backgroundImage = "url('https://i.pinimg.com/736x/d5/e2/88/d5e2887d38d706106afa4e669d3c42d6.jpg')"
         m16.style.backgroundSize = "cover";
         m16.style.backgroundPosition = "center";
         m16.style.backgroundRepeat = "no-repeat";
         flag16 = false;
    }
    else{
         m16.style.transform = "scaleX(1)"
          m16.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m16.style.backgroundSize = "cover";
         m16.style.backgroundPosition = "center";
         m16.style.backgroundRepeat = "no-repeat";
         flag16 = true
    }
})


let m17 = document.querySelector(".m17");

let flag17 = true;
m17.addEventListener("click", () => {
     touch++;
       moves.textContent = touch;
    if(flag17){
         m17.style.transform = "scaleX(-1)"
         m17.style.backgroundImage = "url('https://i.pinimg.com/1200x/f8/b9/c0/f8b9c0ccd2d831b92519db433a8eaefc.jpg')"
         m17.style.backgroundSize = "cover";
         m17.style.backgroundPosition = "center";
         m17.style.backgroundRepeat = "no-repeat";
         flag17 = false;
    }
    else{
         m17.style.transform = "scaleX(1)"
          m17.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m17.style.backgroundSize = "cover";
         m17.style.backgroundPosition = "center";
         m17.style.backgroundRepeat = "no-repeat";
         flag17 = true
    }
})

let m18 = document.querySelector(".m18");

let flag18 = true;
m18.addEventListener("click", () => {
     touch++;
      moves.textContent = touch;
    if(flag18){
         m18.style.transform = "scaleX(-1)"
         m18.style.backgroundImage = "url('https://i.pinimg.com/736x/46/23/b3/4623b327d0d37a465b2c51f106824445.jpg')"
         m18.style.backgroundSize = "cover";
         m18.style.backgroundPosition = "center";
         m18.style.backgroundRepeat = "no-repeat";
         flag18 = false;
    }
    else{
         m18.style.transform = "scaleX(1)"
          m18.style.backgroundImage = "url('https://i.pinimg.com/736x/c3/37/3c/c3373cb39cba20ad8c3168a66ecaffd6.jpg')"
         m18.style.backgroundSize = "cover";
         m18.style.backgroundPosition = "center";
         m18.style.backgroundRepeat = "no-repeat";
         flag6 = true
    }
})


let firstCard = null;
let secondCard = null;
let lockBoard = false;

const cards = document.querySelectorAll(".match");

cards.forEach(card => {
    card.addEventListener("click", flipCard);
});

function flipCard() {
    if (lockBoard || this === firstCard) return;

    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    lockBoard = true;

    checkMatch();
}

function checkMatch() {
    const isMatch = firstCard.dataset.id === secondCard.dataset.id;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    resetBoard();
}

function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetBoard();
    }, 1000);
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}
