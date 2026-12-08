// wap to find the prime in node (value should be defined by you only)

const readline = require("readline");

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r1.question("enter the number:", function(input){
    let num = Number(input);
    let hi = true;

    if(num<2){
        hi = false;
    }

    for(let i = 2; i<num; i++){
        if(num%i==0){
            hi = false;
            break;
        }
    }

    if(hi){
        console.log(`${num} is prime`);
    }else{
        console.log(`${num} is not prime`);
    }
    r1.close();
});