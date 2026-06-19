//Var is not block-scoped

{
    var height=180;
}
console.log(height);


//let and const are block-scoped (We can use them only inside the block not outside).

 {
  let age=100;
}
console.log(age);


{
    const  fruit="Apple";
    
}
console.log(fruit);