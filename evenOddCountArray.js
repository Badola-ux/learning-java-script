// count even and odd number in an array [1,2,3,4,5,6]

let arr = [1,2,3,4,5,6];

let evenCount = 0;
let oddCount = 0;

for(let i = 0; i < arr.length; i++){
    if(arr[i]%2===0){
        evenCount++;
        console.log(`${arr[i]} is an even number`);
    } else {
        oddCount++;
        console.log(`${arr[i]} is an odd number`)
    }
}
console.log(`${evenCount}:even count`);
console.log(`${oddCount}: odd count`);
