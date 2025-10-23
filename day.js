// ##arow function...
// short hand of the main function
// function wish()
// {
//     console.log("good morning")
// }
// wish()

// const neelima=(e,d)=>e+d
// console.log(neelima(9,8))

// let gayathri=(e,d)=>e+d
// console.log(gayathri(9,8))

// function function1(name,call){
//     console.log("haii"+name);
//     console.log(call(name))
// }
// const function2 = name => "hello"+name;
// const function3 = name => "goodbye"+name;
// function1("neelima",function2);
// function1("manju",function3);
// function function1(a,b,call){
//          console.log(a*b);
//          console.log(call(a/b));
// }
// const function2 =(a,b)=>a/b;
// function1(4,3,function2)
// neelima=(e,d)=>e+d
// console.log(neelima(9,8))
// manju=(a,b)=>a+b
// console.log(manju(98,56))
// neelima= () =>7+7
// console.log(neelima())
// manju=(e,d)=>e+9
// console.log(manju(1))
// function function1(name,roll,branch){
//     console.log("neelima"+ roll)
//     console.log(call(name))
// }
// const function2= name =>roll+name
// const function3= name =>branch+name
// function1="22221a0428"+function2
// function1="ece"+function3


// function function1(name, call1, call2, call3) {
//   console.log("Hello " + name);
//   console.log(call1(name));
//   console.log(call2(name));
//   console.log(call3(name));
// }

// const function2 = name => "Good Morning " + name;
// const function3 = name => "Good Night " + name;
// const function4 = name => "Good Evening " + name;

// function1("Kusuma", function2, function3, function4);


// let person = {
//   name:"neelima",
//   age:"20",
//   roll:"222210428",
//   branch:"ECE",
//   work:function(a,b) {
//     return a+b;
//   }
// }
//   console.log(person.name)
//   console.log(person.age)
//   console.log(person.roll)
//   console.log(person.branch)

// let objname={
//   key:"20",
//   key:"value",
// }
// console.log(objname)
// console.log(objname.key)


// function function1(call){
//   console.log("hii");
//   call();
// }
// function function2(call){
//   console.log("hello");
//   call();

// }
// function function3(){
//   console.log("good morning");
// }
// function1(() => function2(function3));

// console.log("before time out")
// setTimeout(function(){
//   console.log("inside time out")
//   console.log("after time out")
// },0.1000)


// let count=0;
// let interval=setInterval(function(){
//   console.log(count);
//   count=count+1;
//   if(count==5)
//   {
//     clearInterval(interval)
//   }
// },1000);


async function register() {
  return new Promise((resolve,reject)=>{
    setTimeout(()=> {
      console.log("User registered");
      resolve()
    },1000);
  })
}
async function login() {
  return new Promise((resolve,reject)=>{
    setTimeout(()=> {
      console.log("User logged In");
      resolve()
    },1000);
  })
}
async function fetchData() {
  return new Promise((resolve,reject)=>{
    setTimeout(()=> {
      console.log(" Fetched User Data");
      resolve()
    },1000)
  })
}
async function displayData() {
  return new Promise((resolve,reject)=>{
    setTimeout(()=> {
      console.log("User Data Display");
      resolve()
    },1000)
  })
}
async function user()
{
  await register();

  await login();

  await fetchData();

  await displayData();
}
user();

// a=[1,2,3,4,5,6,7,8,9,10]
// for(i=0; i<9;i++){
//     console.log(a[i])
//     i=i+2
// }

// function subjects(){
// console.log("wsn");
// console.log("nsc");
// console.log("sct");
// console.log("nict");
// console.log("emi");
// console.log("ms");
// }
// subjects()

// let neelima=function(wish,name)
// {
//     console.log(wish+""+name)

// }
// a=["neelu","neelima","manju"]
// for(i=0;i<4;i++){
//     neelima("good morning", a[i])
// }
// function neelu(myname,age)
// {
//     console.log(myname+ "age is" +age);

// }
// neelu(age=20,myname=neelima);*/
// 
// let ece=new Array('neelima','BVC','22221A0428',5,28)
// console.log(ece.slice(2))
// let arr=[1,2];
// console.log(arr.concat([2,4]));
// k=1;
// do{
//     console.log("k=",k);
//     k++;
// } while(k <= 3);
// let arr=[5,10,15,20,25]
// for(i=0;i%==5;i++);{
//     console.log(arr)
// }
// work 23,56,46,346,568,20,77,89,30,54*3

// let b=[];
// a=[23,56,46,346,568,20,77,89,30,54]
// for(i=0;i<10;i++){
//     c=a[i]*3;
//     if(c%7==0){
//     b.push(c)
//     }
// }
// console.log(b);
// let a=[23,56,46,346,568,20,89,77,30,54]
// console.log(a.at([3]))
// a=[23,56,46,346,568,20,89,77,30,54]
// a.push(28,234)
// console.log(a)
// a.pop()
// ******** of in Pergram
// number=[23,56,46,346,568,20,89,77,30,54]
//  for(let i in number){
//    console.log(i)
// }

// number=[23,56,46,346,568,20,89,77,30,54]
// for(let y of number){
//     console.log(y)
// }
// ##########################################
// number=[10,20,30,40,5,50]
// const val=number.find(num => num<40);n
// const val2=number.filter(num => num<40);
// const val3=number.map(num => num<40);
// console.log(val)
// console.log(val2)
// console.log(val3)
var arr1=[1,2,3,4]
var arr2=[1,6,7]
var arr2=[...[arr1]]
console.log(arr2)
const arr3=[100,200]
const arr4=[...arr3,300]
console.log(arr4)


arra