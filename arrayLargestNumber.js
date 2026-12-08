// find the largest number in the array [12,45,7,89,23]

let arr = [12,7,45,89,23];
let largest = arr[0];

for(let i = 0; i<arr.length; i++){
    if(arr[i]>largest){
        largest = arr[i];
    }
}
console.log(`${largest} largest number`)