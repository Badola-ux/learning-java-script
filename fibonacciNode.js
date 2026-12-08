
// wap to print the fibonacci in node js

const readline = require("readline");
const r1 = readline.createInterface({
    input: process.stdin,
    output:process.stdout
})

r1.question("enter the number of terms:", function(input){
    let num = Number(input);
    let a = 0;
    let b = 1;

    for(let i = 0; i < num; i++){
        console.log(a);

        let sum = a + b;
        a = b;
        b = sum;
    }

    r1.close();
})