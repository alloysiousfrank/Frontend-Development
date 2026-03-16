let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){

let count=document.getElementById("cartCount");

if(count){
count.innerText=cart.length;
}

}

function addToCart(name,price){

cart.push({name,price});

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(name+" added to cart");

}

function loadCart(){

let list=document.getElementById("cartItems");

let total=document.getElementById("totalPrice");

if(list){

list.innerHTML="";

let sum=0;

cart.forEach(item=>{

let li=document.createElement("li");

li.textContent=item.name+" - $"+item.price;

list.appendChild(li);

sum+=item.price;

});

if(total){
total.innerText="Total: $"+sum;
}

}

}

function purchase(e){

e.preventDefault();

alert("Purchase successful!");

localStorage.removeItem("cart");

window.location.href="index.html";

}

window.onload=function(){

updateCartCount();
loadCart();

}