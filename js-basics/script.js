console.log("Hello")
document.write("Hello all")

let name1="Pavan"
console.log(name1)

let salary=45000
console.log(salary)
console.log(typeof(salary))

let isvalid=false
console.log(isvalid)

// let isvalid=true
console.log(isvalid)

const pi=3.14
console.log(pi)
// pi=3.14567
console.log(100+200)
console.log(100-200)

let a=10
let b=20
let c=a+b

console.log(`Sum of ${a} and ${b} is ${c}`)

c=a++ //postfix increment
console.log(c)
console.log(a)

d=++a //prefix increment
console.log(d)
console.log(a)

let time=new Date().getHours()
console.log(time)
if(time<12)
{
    console.log("Good Morning")
}
else if(time<=18)
{
    console.log("Good Evening")
}
else
{
    console.log("Good Night")
}
// explore switch case
let sum=0
for(let i=0;i<=10;i++)
{
    console.log(i)
    sum=sum+i
}
console.log(`Sum is ${sum}`)

let day = 3;

switch(day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    default:
        console.log("Invalid day");
}