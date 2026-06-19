let brr=new Array("love",1,true);
brr.push("Akshita");   //insert at end
console.log(brr);

brr.pop();
console.log(brr);     //remove last item

brr.shift();
console.log(brr);    //remove first element(leftmost)

brr.unshift("Navu"); //insert first element(leftmost)
console.log(brr);

//Slice

let arr= new Array("love",100,true);
arr.push(20,40,70);
console.log(arr);
console.log(arr.slice(2,4));

//Splice
arr.splice(1,2,'Kirti');
console.log(arr);

//Map
let crr=[10,20,30];
let ans=crr.map((number)=>{
    return number*number;
})
console.log(ans);

crr.map((number)=>{
    console.log(number+1);
})

arr.map((number,index)=>{
    console.log(number);
    console.log(index);
})

//filter
let drr=[10,20,30,11,21,44,51];
let evenArray=drr.filter((number)=>{
    if(number%2==0){
        return true;
    }
    else
        return false;
})
console.log(evenArray);


//second method for the above code

let evennArray=drr.filter((number)=>{
    return number%2==0;
})
console.log(evennArray);


//filter

let err=[1,2,"love","kirti",true,null];

let ans1=err.filter((value)=>{
    if(typeof(value)=='string'){
        return true;}
        
        else{
            return false;
        }
  });
  console.log(ans1);



  //Reduce

  let frr=[10,20,30,40,50];
     let ans2= frr.reduce((acc,curr)=>{
        return acc+curr;
    },0);
    console.log(ans2);

//Sort

let grr=[9,1,7,4,2,8];
grr.sort();
console.log(grr);


//Index-Of

console.log(grr.indexOf(4));
console.log(grr[3]);




