// wap to print second largest array [10, 25, 8, 40, 30]

let arr = [10,25,8,40,30];
let largest = arr[0];
let secondLargest = Infinity;

for(let i = 0; i<arr.length; i++){
    if(arr[i]>largest){
        secondLargest = largest;
        largest = arr[i];
        console.log(`${arr[i]} number is the largest`);
    } else{
        console.log(`${arr[i]} not the largest number`);
    }
}

console.log(`${largest} largest number`);
console.log(`${secondLargest} second largest number`);