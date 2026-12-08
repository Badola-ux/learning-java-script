// find out the factorial of the number 

let num = 5;
let f = 1;
for(let i = num; i >= 1; i--){
    f = f*i;
}
console.log(`factorial of ${num} = ${f}`);