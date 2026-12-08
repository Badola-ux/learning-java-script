// find the smallest number in the array [12, 5, 28, 3, 19]

let arr = [12, 5, 28, 3, 19];
let smallest = arr[0];

for(let i=0; i<arr.length; i++){
    if(arr[i]<smallest){
        smallest = arr[i];
    }
}
console.log(`${smallest} smallest number`)