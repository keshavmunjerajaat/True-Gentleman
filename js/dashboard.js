const currentUser =
JSON.parse(
localStorage.getItem(
"currentUser"
)
);

if(!currentUser){

window.location =
"login.html";

}

const profile =
document.getElementById(
"profile"
);

if(profile){

profile.innerHTML = `

<p>
<strong>Name:</strong>
${currentUser.name}
</p>

<p>
<strong>Email:</strong>
${currentUser.email}
</p>

`;

}

const orders =
document.getElementById(
"orders"
);

if(orders){

if(
!currentUser.orders ||
currentUser.orders.length === 0
){

orders.innerHTML =
"<p>No Orders Yet</p>";

}else{

currentUser.orders
.reverse()
.forEach(order=>{

orders.innerHTML += `

<div class="order">

<h3>
${order.orderId}
</h3>

<p>
Date:
${order.date}
</p>

<p>
Total:
₹${order.total}
</p>

<p>
Items:
${order.items.length}
</p>

</div>

`;

});

}

}

const logoutBtn =
document.getElementById(
"logoutBtn"
);

if(logoutBtn){

logoutBtn.addEventListener(
"click",
function(){

localStorage.removeItem(
"currentUser"
);

window.location =
"login.html";

}
);

}