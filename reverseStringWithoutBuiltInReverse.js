// write the js program to reverse a given string without using the built in (reverse) method

let str = "JAVASCRIPT";
let reversed = "";

for(let i = str.length-1; i >=0; i--){
    reversed = str[i] + reversed
}
console.log(reversed);