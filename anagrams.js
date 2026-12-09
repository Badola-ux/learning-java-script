// "listen" and "silent" both strings are anagrams

let str1 = "listen";
let str2 = "silent";
let frequency = {};

if(str1.length == str2.length){
    // count character of the first string
    for(let i = 0; i < str1.length; i++){
        if(frequency[str1[i]]){
            frequency[str1[i]] = frequency[str1[i]] + 1
        } else{
            frequency[str1[i]] = 1;
        }
    }

    let isAnagram = true;
    //check the character of the second string
    for(let i = 0; i < str2.length; i++){
        if(frequency[str2[i]] > 0){
            frequency[str2[i]] = frequency[str2[i]] - 1
        } else{
            isAnagram = false;
            break;
        }
    }
    if(isAnagram){
        console.log("both strings are anagrams");
    } else{
        console.log("strings are not anagrams")
    }
}else{
    console.log("strings are not anagrams");
}