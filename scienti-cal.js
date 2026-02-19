let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function addToHistory(expression, result){
    let item = document.createElement("div");
    item.className = "history-item";
    item.textContent = expression + " = " + result;
    historyList.prepend(item);
}

function calculate(){
    try{
        let expression = display.value;
        let result = eval(expression);
        display.value = result;
        addToHistory(expression, result);
    }catch{
        display.value = "Error";
    }
}

function square(){
    let expression = display.value + "²";
    let result = Math.pow(display.value,2);
    display.value = result;
    addToHistory(expression, result);
}

function sqrt(){
    let expression = "√(" + display.value + ")";
    let result = Math.sqrt(display.value);
    display.value = result;
    addToHistory(expression, result);
}

function sin(){
    let expression = "sin(" + display.value + ")";
    let result = Math.sin(toRadians(display.value));
    display.value = result;
    addToHistory(expression, result);
}

function cos(){
    let expression = "cos(" + display.value + ")";
    let result = Math.cos(toRadians(display.value));
    display.value = result;
    addToHistory(expression, result);
}

function tan(){
    let expression = "tan(" + display.value + ")";
    let result = Math.tan(toRadians(display.value));
    display.value = result;
    addToHistory(expression, result);
}

function log(){
    let expression = "log(" + display.value + ")";
    let result = Math.log10(display.value);
    display.value = result;
    addToHistory(expression, result);
}

function toRadians(deg){
    return deg * (Math.PI/180);
}
