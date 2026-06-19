//forEach loop

let arr=[10,20,30];
arr.forEach((number,index)=>{
    console.log("Number",number,"Index:",index);
});

//Traditional for loop

   let brr=[10,20,30];
   let len=brr.length;
    console.log("Length:",len);
    for(let index=0;index<len;index++)
    {
        console.log(brr[index]);
    }

    //for-in loop

    let obj={
        name1:"Love",
        age:25,
        Weight:65,
        height:"6ft",
        greet:function(){
        console.log("hello World");
     }
    };
    for(let key in obj){
   console.log(key,":",obj[key]);
    }

//for-of loop in Arrays

let drr=[10,20,30,40];
for(let value of drr){
    console.log(value);
}

//for-of loop in Strings
let fullName="Akshita Sood";
for(let character of fullName){
    console.log(character);
}

let err=[10,20,40,70,80];
err.forEach((value)=>{
    console.log(value);
});




