function hello(){
    console.log("Hello World");
}


function init(){
    console.log("Deployment");
    hello();
}


// forces m computer to execute the html and css first
window.onload = init;


