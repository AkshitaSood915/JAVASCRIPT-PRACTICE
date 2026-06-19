class Human{
    age=13;
    weight=80;
    height=180;

walking(){
    console.log("I am walking");
}

running(){
    console.log("I am running");
}
}

let obj=new Human();
console.log(obj.age);
obj.walking();
obj.running();