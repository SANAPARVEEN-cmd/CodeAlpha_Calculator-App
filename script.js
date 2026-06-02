// script.js

const display = document.getElementById("display");

function appendValue(value){
  display.value += value;
}

function clearDisplay(){
  display.value = "";
}

function deleteLast(){
  display.value = display.value.slice(0, -1);
}

function calculate(){
  try{
    let expression = display.value.replace('%', '/100');
    display.value = eval(expression);
  }
  catch{
    display.value = "Error";
  }
}

/* Keyboard Support */

document.addEventListener("keydown", (e)=>{

  const allowedKeys = "0123456789+-*/.%";

  if(allowedKeys.includes(e.key)){
    display.value += e.key;
  }

  if(e.key === "Enter"){
    calculate();
  }

  if(e.key === "Backspace"){
    deleteLast();
  }

  if(e.key === "Escape"){
    clearDisplay();
  }
});