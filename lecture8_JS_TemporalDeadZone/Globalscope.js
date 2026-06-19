//var is global-scoped

var age=15;

console.log(age);

{
    console.log(age);
}

if(true){
    console.log(age);
}

for(let i=0;i<2;i++)
{
    console.log(age);
}

function sayHello(){
    console.log("Hi",age);
}
sayHello();

//we will get the same output using let and const keyword


