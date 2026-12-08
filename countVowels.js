// count the vowels (a,e,i,o,u) in javascript 

let str = "javascript"
let count = 0

for(let i = 0; i < str.length; i++){
    if("aeiou".includes(str[i])){
        count++
    }
}
console.log(count);