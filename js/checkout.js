const checkoutForm =
document.getElementById(
"checkoutForm"
);

if(checkoutForm){

checkoutForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const currentUser =
JSON.parse(
localStorage.getItem(
"currentUser"
)
);

if(!currentUser){

alert(
"Please login first."
);

window.location =
"login.html";

return;
}

const users =
JSON.parse(
localStorage.getItem(
"users"
)
) || [];

const cart =
JSON.parse(
localStorage.getItem(
"cart"
)
) || [];

if(cart.length === 0){

alert("Cart Empty");

return;
}

const total =
cart.reduce(
(sum,item)=>
sum +
(item.price * item.qty),
0
);

const order = {

orderId:
"ORD" + Date.now(),

date:
new Date()
.toLocaleDateString(),

shipping:{
fullName:
document.getElementById(
"fullName"
).value,

address:
document.getElementById(
"address"
).value,

city:
document.getElementById(
"city"
).value,

zip:
document.getElementById(
"zip"
).value
},

items:cart,

total

};

const userIndex =
users.findIndex(
u =>
u.id === currentUser.id
);

users[userIndex]
.orders
.push(order);

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(
users[userIndex]
)
);

localStorage.removeItem(
"cart"
);

alert(
"Order Placed Successfully"
);

window.location =
"dashboard.html";

});
}