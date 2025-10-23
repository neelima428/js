// async function register() {
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=> {
//       console.log("User registered");
//       resolve()
//     },1000);
//   })
// }
// async function login() {
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=> {
//       console.log("User logged In");
//       resolve()
//     },1000);
//   })
// }
// async function fetchData() {
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=> {
//       console.log(" Fetched User Data");
//       resolve()
//     },1000)
//   })
// }
// async function displayData() {
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=> {
//       console.log("User Data Display");
//       resolve()
//     },1000)
//   })
// }
// async function user()
// {
//   await register();

//   await login();

//   await fetchData();

//   await displayData();
// }
// user();

function register(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("User Registered");
            resolve()
        },1000);
    })
}
function login(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("User logged In");
            resolve()
        },1000);
    })
}
function FetchData(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Fetched user data");
            resolve()
        },1000);
    })
}
function displayData(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("User displayData");
            resolve()
        },1000);
    })
}
register()
.then(()=>login())
.then(()=>FetchData())
.then(()=>displayData())
.catch(()=>console.log("error"))
.finally(()=>console.log("final block is executed"))

