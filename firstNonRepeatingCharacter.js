// first non repeating character str = a a b b c d e

let str = "a,a,b,b,c,d,e"
let frequency = {};

// count character frequency 

for(let i = 0; i<str.length; i++){
    if(frequency[str[i]]){
        frequency[str[i]] = frequency[str[i]] + 1;
    }else{
        frequency[str[i]] = 1
    }
}
// first non repeating character

for(let i=0; i<str.length; i++){
    if(frequency[str[i]] == 1){
        console.log(`first non-repeating character = ${str[i]}`);
        break;
    }
}