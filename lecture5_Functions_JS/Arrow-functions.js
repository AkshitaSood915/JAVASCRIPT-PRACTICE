//Method-1

function getExp(x,y){
    let ans=x**y;
    return ans;
}
console.log(getExp(2,10));

//Method-2

let getExp1=function(a,b){
    let ans1=a**b;
    return ans1;
}
console.log(getExp1(2,5));

//Method-3
let getExp3=(c,d)=>
{
    let ans2=c**d;
    return ans2;
}
console.log(getExp3(2,3));