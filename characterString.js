// count how many times each character 

let str = "hello";
let frequency = {}

for(let i = 0; i < str.length; i++){
    if(frequency[str[i]]){
        frequency[str[i]] = frequency[str[i]] + 1;
    }else{
        frequency[str[i]] = 1;
    }
}
console.log(frequency);