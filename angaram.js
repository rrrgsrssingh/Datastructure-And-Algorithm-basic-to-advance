// function isAnagram(str1, str2) {
//     // Step 1: Agar dono strings ki length alag hai, toh woh anagram ho hi nahi sakti
//     if (str1.length !== str2.length) {
//         return false;
//     }

//     const counter = {};

//     // Step 2: Pehli string ke characters ko map mein count karein
//     for (let char of str1) {
//         counter[char] = (counter[char] || 0) + 1;
//     }

//     // Step 3: Dusri string ke characters se counter ko ghatayein (decrease karein)
//     for (let char of str2) {
//         // Agar character map mein nahi hai ya uska count 0 ho chuka hai
//         if (!counter[char]) {
//             return false;
//         }
//         counter[char]--;
//     }

//     // Agar saare loops bina return false kiye chal gaye, toh yeh anagram hai
//     return true;
// }

// // ---- Testing the code ----
// console.log(isAnagram("listen", "silent")); // Output: true
// console.log(isAnagram("hello", "bello"));   // Output: false
// console.log(isAnagram("anagram", "nagaram")); // Output: true
const isAnagramShort = (str1, str2) => 
    str1.split("").sort().join("") === str2.split("").sort().join("");
console.log(isAnagramShort("anagram", "nagaram"));