//Var is function-scoped

function sayHello(){
    var name1="Earth";
    console.log("Hello Dunia",name);
}

sayHello();

//Reference-Error

function sayHello(){
    var name2="Earth";
    console.log("Hello Dunia",name);
}

console.log(name2);

//same output using let and const keyword



