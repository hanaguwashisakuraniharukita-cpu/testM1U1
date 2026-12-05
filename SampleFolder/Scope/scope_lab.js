// Global scope
var globalVar = "I'm a global variable";
let globalLet = "I'm also global, but scoped with let";
const globalConst = "I'm a block-scoped const";

{

// Block scope
var blockVar = "I'm a block-scope var";
let blockLet ="I'm a block-scope var let";
const blockConst ="I'm a block-scope const";

}

// Global scope
console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

//Block Scope
//console.log(blockVar);
//console.log(blockLet);

function show(){
var functionVar = "I'm a block-scoped var";
let functionLet = "I'm a block-scoped let";
const functionConst ="I'm a block-scoped const";
}

show();

//console.log(functionVar); // Throws ReferenceError
//console.log(functionLet); // Throws ReferenceError
//console.log(functionConst); // Throws ReferenceError

{
    let taskLet = "最初のLet";
    const taskConst = "最初のConst";
    var taskVar = "最初のvar";

    taskLet = "戦国武将と";
    taskVar = "能楽";
    //taskConst= "原田香織";

    console.log(taskLet);
    console.log(taskVar);
    console.log(taskConst);
    
}

taskLet = "戦国武将と";
taskVar = "能楽";
taskConst ="原田香織";

console.log(taskLet);
console.log(taskVar);
console.log(taskConst);
