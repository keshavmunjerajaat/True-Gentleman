function addToCart(product,size){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

const existing =
cart.find(
item =>
item.productId === product.id &&
item.size === size
);

if(existing){

existing.qty++;

}else{

cart.push({

productId:product.id,
name:product.name,
price:product.price,
size:size,
image:product.image,
qty:1

});

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added To Cart");

}


function loadCart(){

const cartItems =
document.getElementById("cartItems");

const cartTotal =
document.getElementById("cartTotal");

if(!cartItems) return;

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

let total = 0;

cartItems.innerHTML = "";

if(cart.length === 0){

cartItems.innerHTML =
"<h3>Your cart is empty.</h3>";

return;
}

cart.forEach((item,index)=>{

total +=
item.price * item.qty;

cartItems.innerHTML += `

<div class="cart-item">

<div class="cart-item-info">

<h3>${item.name}</h3>

<p>Size: ${item.size}</p>

<p>₹${item.price}</p>

<p>Qty: ${item.qty}</p>

</div>

<div>

<button onclick="increaseQty(${index})">
+
</button>

<button onclick="decreaseQty(${index})">
-
</button>

</div>

</div>

`;

});

cartTotal.innerHTML =
`Total: ₹${total}`;

}


function increaseQty(index){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart[index].qty++;

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

loadCart();

}


function decreaseQty(index){

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

cart[index].qty--;

if(cart[index].qty <= 0){

cart.splice(index,1);

}

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

loadCart();

}

loadCart();