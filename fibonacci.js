// wap print fibonacci series

let a = 0;
let b = 1;

for(let i=0; i<10; i++){
    console.log(a);

    let sum = a + b;
    a = b;
    b = sum;
}
