// check whether a number is prime 

let num  = 7;
let isPrime = true;

for(let i = 2; i<num; i++){
    if(num%i==0){
        isPrime = true;
    }
}
if(isPrime === true && num >= 2){
    console.log(`${num} is a prime number`);
}else{
    console.log(`{num} not a prime number`);
}