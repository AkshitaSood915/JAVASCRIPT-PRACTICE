//function-definition first then calling

function sayMyName(finalName){
    console.log(finalName);
}

sayMyName("Akshita");


//function calling first then declaration
{
sayMyName("Akshita");

function sayMyName(finalName){   //Plain-function-declaration
    console.log(finalName);
}
}

