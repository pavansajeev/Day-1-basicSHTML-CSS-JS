// console.log("Pavan")
// let a=7
// if(a%2==0)
// {
//     console.log("even")
// }
// else{
//     console.log("odd")
// }
// //reference type variables
// // object
// let student={
//     name:"Pavan",
//     age:20,
//     hobby:"music"
// }
// console.log(student.name)
// console.log(student)

// //functions
// function add(a,b)
// {
//     return a+b
// }
// const sum=add(5,8)
// console.log(sum)

// function checkeven(x)
// {
//     if(x%2==0)
//     {
//         console.log("Even")
//     }
//     else{
//         console.log("Odd")
//     }
// }
// checkeven(5)

// // function latest syntax-arrow function
// // const greet=()=>{
// //     alert("Gudmorning")
// // }
// // greet()

// const subtract=(a,b)=>{
//     return a-b
// }
// console.log(subtract(6,9))

// arrays
let seasons=["winter","summer","spring","rainy"]
console.log(seasons)
// console.log(seasons[0])
for(let i=0;i<seasons.length;i++)
{
    console.log(seasons[i])
}
//map function
const a=[1,2,3,4,5]
const b=a.map(x=>x*2)
console.log(b)
//increment ages by 5
const age=[23,43,65,61]
const newage=age.map(fun)
function fun(x)
{
    return x+=5
}
console.log(newage)