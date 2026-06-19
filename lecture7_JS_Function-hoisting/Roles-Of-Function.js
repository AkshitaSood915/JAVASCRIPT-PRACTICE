//Assign to a variable
let greet=function(){
    console.log("Greetings of the day");
}
greet();

//Pass a function as an Argument

function greetMe(greeet,fullNAme){
    console.log("Hello",fullNAme);
    greeet();
}
 function greeet(){
    console.log("Greetings of the day");
 }
 greetMe(greeet,"Akshita");

 //Function can be returned

 function solve(number){
    return function(number){
       return number*number;
    }
 }
 let ans=solve(5);

 let finalAns=ans(10);
 console.log(finalAns);


 //Using function in data-structures
 const arr=[
    function(a,b){
     return a+b;
    },

    function(a,b){
   return a-b;
    },

    function(a,b){
    return a*b;
    }
 ]

 let first=arr[0];
 let ans1=first(10,5);
 console.log(ans1);

 let second=arr[1];
 let ans2=second(10,5);
 console.log(ans2);

 let third=arr[2];
 let ans3=third(10,5);
 console.log(ans3);


 //As an object property

 let obj={
    age:25,
    wt:36,
    ht:180,
    greet:()=>{
        console.log("Hello World");
    }
}

console.log(obj.age);
obj.greet();
console.log(obj.ht);

//hoisting
   console.log(welcome);
var welcome=function(){
    console.log("Welcome everyone");
}




 
