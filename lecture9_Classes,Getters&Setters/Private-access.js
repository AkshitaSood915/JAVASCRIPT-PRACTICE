//Setting data memebers as private and accesing them outside the class

class Human{
    age=18;
    #wt=80;
    ht=180;
    
    walking(){
        console.log("I am walking");
    }

    running(){
        console.log("I am running",this.#wt);

    }}

    let obj=new Human();
     obj.running();
   // console.log(obj.#wt);

    //We cannot access private mmebers of the class outside it.
    
    //And if we want to access them inside the class then we have to use this keyword.