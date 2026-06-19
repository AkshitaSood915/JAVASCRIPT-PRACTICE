let brr=[10,20,30,40,50];

function getSum(brr){
    let len=brr.length;
    let sum=0;
    for(let index=0;index<len;index++)
    {
        sum=sum+brr[index];
    }
    return sum;
}
console.log(getSum(brr));

//Using for Each loop

let crr=[10,20,30,40,50];
function getSumm(crr){
    let summ=0;
     crr.forEach((numberr)=>{
        summ=summ+numberr;
     });
     return summ;
}
console.log(getSumm(crr));
