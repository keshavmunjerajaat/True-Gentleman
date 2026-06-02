function checkLogin(){

const currentUser =
JSON.parse(
localStorage.getItem(
"currentUser"
)
);

return currentUser;
}