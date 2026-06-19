// Printing a number

function printNumber(num){
    console.log("Printing Number",num);
    }

    printNumber(5);


    //Average of two nos
  function getAverage(num1,num2){
    let avg=(num1+num2)/2;
    console.log(avg);
  }

  getAverage(3,7);

  //return Funtions

  function getSum(a,b,c){
    let sum=a+b+c;
    return sum;
}

let ans=getSum(1,2,3);
console.log(ans);

//Printing my name

function getMyName(firstName,lastName){
    let fullName=firstName+lastName;
    return fullName;
}
let myName=getMyName("Akshita ","Sood");
console.log("Full name is:",myName);

//Printing name

function getTheName(firstName,lastName){
    let fullName=firstName+" "+lastName;
    return fullName;
}
let wholeName=getTheName(7,7);
console.log("Whole Name:",wholeName);

//Printing name again

function getName(firstName,lastName){
    let fullName=firstName+lastName;
    return fullName;
}
let wholeOfName=getName(7,7);
console.log("Whole Of Name:",wholeOfName);


//Printing Multiplication

function getMultiplication(a,b){
    return a*b;
}
console.log("The Multiplication of two numbers is:", getMultiplication(2,10));

//Square of a number(Method-2 od declaring functions)

let squareOfNumber=function(num){
    let ans=num**2;
    return ans;
}
let ans1=squareOfNumber(5);
console.log("Square of a number is",ans1);





