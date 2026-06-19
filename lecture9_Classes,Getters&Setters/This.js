//Accesing private members within the class:Using this keyword

 class Human{
    age=18;
    #wt=80;
    ht=180;
    
    walking(){
        console.log("I am walking",this.#wt);
    }

    running(){
        console.log("I am running");
    }}

    let obj=new Human();
    console.log(obj.age);
    obj.walking();