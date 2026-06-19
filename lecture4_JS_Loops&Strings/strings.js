let firstName="Akshita";
console.log(typeof(firstName));

let name=`Akshita Sood`;
console.log(name);

let name1=`Love  
Babbar
is my 
tutor`; //using back-tick
console.log(name1);

let name2=new String("Akshneet");
console.log(name2);

let op1='English ';
let op2='HINDI';

let ans=op1+op2;
console.log(ans);

let finalAns= `${op1}${op2}`;
console.log(finalAns);

//lenth of string

console.log(finalAns.length);
console.log(op1.length);

//toUpperCase
console.log(op1.toUpperCase());

//toLowerCase
console.log(op2.toLowerCase());

//Substring

let a="Navneet";

console.log(a.substring(3));
console.log(a.substring(0,3));

//Split-method
let sentence="Hello Jee Kaise ho Saare";
let words=sentence.split(" ");
console.log(words);

let sentence1="HelloJee \"Kaise\" ho saare";
console.log(sentence1);

let sentence2="Hello\\Jee\\ KAise\\ ho \\saare";
let words2=console.log(sentence2.split('\\'));

console.log(words.join(','));


