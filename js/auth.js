// SIGNUP

const signupForm =
document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const users =
JSON.parse(
localStorage.getItem("users")
) || [];

const email =
document.getElementById("email").value;

const exists =
users.find(
u => u.email === email
);

if(exists){
alert("Email already exists");
return;
}

const user = {

id: Date.now().toString(),

name:
document.getElementById("name").value,

email,

password:
document.getElementById("password").value,

orders:[]
};

users.push(user);

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert("Account Created");

window.location =
"login.html";

});

}


// LOGIN

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

const users =
JSON.parse(
localStorage.getItem("users")
) || [];

const user =
users.find(
u =>
u.email === email &&
u.password === password
);

if(user){

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

window.location =
"dashboard.html";

}else{

alert("Invalid Credentials");

}

});

}