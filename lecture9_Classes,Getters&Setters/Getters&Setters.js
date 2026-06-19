  // Accesing private members outside the class:Using getters and setters
  
  class Human{
    age=18;
    #wt=80;
    ht=180;
    
    walking(){
        console.log("I am walking",this.#wt);
    }

    running(){
        console.log("I am running");
    }


   get fetchWeight(){
    return this.#wt;
}

   set modifyWeight(val){
  this.#wt= val;
  console.log("Modified Weight is:",this.#wt);
}}

let obj=new Human();
console.log(obj.age);
obj.walking();
console.log(obj.fetchWeight);
obj.modifyWeight=65;
console.log(obj.fetchWeight);
