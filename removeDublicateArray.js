// wap remove duplicate value from an array [1,2,2,3,3,4]

let arr = [1,2,2,3,3,4];
let result = [];

for(let i = 0; i<arr.length; i++){
    if(result.includes(arr[i])){
    }else{
        result.push(arr[i]);
    }
}

console.log(result);