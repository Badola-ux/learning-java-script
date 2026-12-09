// missing number in an array [1,2,3,5,6]

let arr = [1,2,3,5,6];
let totalSum = 0;
let actualSum = 0;

let n = 6;
// calculate the total sum 
totalSum = (n*(n+1))/2;

// calculate the actual sum 
for(let i = 0; i < arr.length; i++){
    actualSum = actualSum + arr[i]
}

// find the missing number 
let missingNumber = totalSum - actualSum;
console.log(`${totalSum} totalSum`);
console.log(`${actualSum} actualSum `);
console.log(`${missingNumber} missingNumber`);