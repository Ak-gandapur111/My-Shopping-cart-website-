
const buttons = document.querySelectorAll(".buttons");
const nav = document.querySelector(".nav");
const header = document.querySelector(".header");
const counterpage = document.querySelector(".counter-page");
const opencounter = document.querySelector(".open-counter");
const countnow = document.querySelector(".count-now")


console.log(counterpage)
let count = 0;
const ul = document.querySelector("ul")
console.log(buttons)
const humburgar = document.querySelector
(".hum-burgar");

humburgar.addEventListener("click", () => {
   
ul.classList.toggle("flex")
 console.log("asas")
})
const liall = document.querySelectorAll(".li a");
console.log(liall)
liall.forEach((e) => {
    e.addEventListener("click", () => { 
        ul.classList.remove("flex")
    })
})
buttons.forEach((e) => {
    e.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn")) {
            const textinner = `
            <div class="calculate-section">
            <div class="counter">
            </div>
        </div>`;

            nav.innerHTML = "";
            nav.innerHTML = textinner;
            opencounter.style.display = "block"

        }

        if (e.target.classList.contains("plus")) {
            count++;
            const elementforcal = e.target.parentNode.previousElementSibling;
            const productarray = JSON.parse(localStorage.getItem("countkey")) || []
            productarray.push(elementforcal.outerHTML);
            localStorage.setItem("countkey", JSON.stringify(productarray))

        }
        else if (e.target.classList.contains("subtract")) {
            count--;
            const productarray = JSON.parse(localStorage.getItem("countkey")) || []
            productarray.pop()
            localStorage.setItem("countkey", JSON.stringify(productarray))
        }

        const counter = document.querySelector(".counter")
        counter.innerHTML = count;

    })

})

const cart1 = document.querySelector("#cart1");
const cartimg1 = `<img src="bat1.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">10% Discount</li>
<li class="js-li price">2$</li>
`
cart1.innerHTML = cartimg1;

const cart2 = document.querySelector("#cart2");
const cartimg2 = `<img src="bat2.jpg" alt="" class="all-img">
<li class="js-li">Bat and bolls</li>
<li class="js-li">14% Discount</li>
<li class="js-li price">10$</li>
`
cart2.innerHTML = cartimg2;

const cart3 = document.querySelector("#cart3");
const cartimg3 = `<img src="bat3.jpg" alt="" class="all-img">
<li class="js-li">Bat and bolls</li>
<li class="js-li">17% Discount</li>
<li class="js-li price">18$</li>
`
cart3.innerHTML = cartimg3;

const cart4 = document.querySelector("#cart4");
const cartimg4 = `<img src="clothes.jpg" alt="" class="all-img">
<li class="js-li">Clothes</li>
<li class="js-li">19% Discount</li>
<li class="js-li price">39$</li>
`
cart4.innerHTML = cartimg4;

const cart5 = document.querySelector("#cart5");
const cartimg5 = `<img src="coat1.jpg" alt="" class="all-img">
<li class="js-li">Coats</li>
<li class="js-li">7% Discount</li>
<li class="js-li price">20$</li>
`
cart5.innerHTML = cartimg5;

const cart6 = document.querySelector("#cart6");
const cartimg6 = `<img src="hockey1.jpg" alt="" class="all-img">
<li class="js-li">Hockey</li>
<li class="js-li">90% Discount</li>
<li class="js-li price">price:19$</li>
`
cart6.innerHTML = cartimg6;

const cart7 = document.querySelector("#cart7");
const cartimg7 = `<img src="bat1.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">14% Discount</li>
<li class="js-li price">10$</li>
`
cart7.innerHTML = cartimg7;

const cart8 = document.querySelector("#cart8");
const cartimg8 = `<img src="bat3.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart8.innerHTML = cartimg8;


const cart9 = document.querySelector("#cart9");
const cartimg9 = `<img src="hockey1.jpg" alt="" class="all-img">
<li class="js-li">Hockey</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">70$</li>
`
cart9.innerHTML = cartimg9;


const cart10 = document.querySelector("#cart10");
const cartimg10 = `<img src="bat2.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart10.innerHTML = cartimg10;


const cart11 = document.querySelector("#cart11");
const cartimg11 = `<img src="clothes.jpg" alt="" class="all-img">
<li class="js-li">Clothes</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">50$</li>
`
cart11.innerHTML = cartimg11;


const cart12 = document.querySelector("#cart12");
const cartimg12 = `<img src="hockey1.jpg" alt="" class="all-img">
<li class="js-li">Hockey</li>
<li class="js-li">9% Discount</li>
<li class="js-li price">20$</li>
`
cart12.innerHTML = cartimg12;


const cart13 = document.querySelector("#cart13");
const cartimg13 = `<img src="coat1.jpg" alt="" class="all-img">
<li class="js-li">Coats</li>
<li class="js-li">9% Discount</li>
<li class="js-li price">10$</li>
`
cart13.innerHTML = cartimg13;


const cart14 = document.querySelector("#cart14");
const cartimg14 = `<img src="bat3.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart14.innerHTML = cartimg14;


const cart15 = document.querySelector("#cart15");
const cartimg15 = `<img src="bat1.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">18% Discount</li>
<li class="js-li price">55$</li>
`
cart15.innerHTML = cartimg15;


const cart16 = document.querySelector("#cart16");
const cartimg16 = `<img src="clothes.jpg" alt="" class="all-img">
<li class="js-li">Clothes</li>
<li class="js-li">80% Discount</li>
<li class="js-li">59$</li>
`
cart16.innerHTML = cartimg16;


const cart17 = document.querySelector("#cart17");
const cartimg17 = `<img src="hockey1.jpg" alt="" class="all-img">
<li class="js-li">Hockey</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart17.innerHTML = cartimg17;


const cart18 = document.querySelector("#cart18");
const cartimg18 = `<img src="bat3.jpg" alt="" class="all-img">
<li class="js-li">Bat</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">69$</li>
`
cart18.innerHTML = cartimg18;


const cart19 = document.querySelector("#cart19");
const cartimg19 = `<img src="clothes.jpg" alt="" class="all-img">
<li class="js-li">clothes</li>
<li class="js-li">19% Discount</li>
<li class="js-li price">76$</li>
`
cart19.innerHTML = cartimg19;


const cart20 = document.querySelector("#cart20");
const cartimg20 = `<img src="coat1.jpg" alt="" class="all-img">
<li class="js-li">Coats</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart20.innerHTML = cartimg20;

const cart21 = document.querySelector("#cart21");
const cartimg21 = `<img src="bat2.jpg" alt="" class="all-img">
<li class="js-li">Coats</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart21.innerHTML = cartimg21;

const cart22 = document.querySelector("#cart22");
const cartimg22 = `<img src="coat1.jpg" alt="" class="all-img">
<li class="js-li">Coats</li>
<li class="js-li">11% Discount</li>
<li class="js-li price">76$</li>
`
cart22.innerHTML = cartimg22;

const cart23 = document.querySelector("#cart23");
const cartimg23 = `<img src="bat1.jpg" alt="" class="all-img">
<li class="js-li">bats</li>
<li class="js-li">10% Discount</li>
<li class="js-li price">19$</li>
`
cart23.innerHTML = cartimg23;

const cart24 = document.querySelector("#cart24");
const cartimg24 = `<img src="hockey1.jpg" alt="" class="all-img">
<li class="js-li">Hockey</li>
<li class="js-li">19% Discount</li>
<li class="js-li price">15$</li>
`
cart24.innerHTML = cartimg24;
let product = [];
const url = 'https://fakestoreapi.com/products';
fetch(url)
    .then(response => response.json())
    .then(data => {
        product = data;
        console.log(product)
    });


const submitt = document.querySelector(".submitt-search");
const inputsearch = document.querySelector(".input-search");
submitt.addEventListener("click", () => {
    const searchvalue = inputsearch.value.toLowerCase();
    const filter = product.filter((e) => {
        return e.title.toLowerCase().includes(searchvalue)
    })
    console.log(filter)
    let carting = "";
    filter.forEach((e) => {
        carting = `<img src="${e.image}" alt="" class ="all-img">
        <li class="js-li">${e.title}</li>
      <li class="js-li price">${e.price}$</li>`
    })
    cart1.innerHTML = carting;

})


