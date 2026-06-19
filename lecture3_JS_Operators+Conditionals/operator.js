
// logical operators
let a =10;
let b=5.0;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

//Comparison Operator

console.log(5==5); // loose equality
console.log('5'==5); 
console.log('5'===5); //strict equality

//Ternary Operator

let age=25;
let status1=(age>18)?'I can vote':'I cannot vote';
console.log(status1);

//Logical Operator

let ans=(true && true && false);
console.log(ans);

let ans1=(false|| false|| true);
console.log(ans1);


let ans2=!(true)
console.log(ans2);

//Working with non booleans

let c=(false && 'babbar' )
console.log(c);

let d=(false||'sun');
console.log(d);

let e=(true||'hello');
console.log(e);

let f=console.log(false||7||10||11); //short circuiting


//Bitwise Operator

let g= console.log(2&5);
let h= console.log(2|5);
let i= console.log(2^2);
let j= console.log(~0);

//Left shift and right shift

let k= console.log(5<<1);  //left shift
let m= console.log(5<<2);

let n= console.log(10>>1);  //right shift
let o= console.log(10>>3);


