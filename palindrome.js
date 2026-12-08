// check weather it is palindrome "Madam"
/*
let str = "MADAM"
let reversed = ""

for(let i = str.length - 1; i >= 0; i--){
    reversed += str[i];
}
console.log(reversed);
*/

let str = "madam";
let reversed = "";

for(let i=str.length-1; i>=0; i--){
    reversed+=str[i];
}
if (str === reversed) {
    console.log(`${str} is a palindrome`);
} else {
    console.log(`${str} is not a palindrome`);
}