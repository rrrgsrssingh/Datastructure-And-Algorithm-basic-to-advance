/*Single No question
input:-[1,1,3,4,3,3,4,5]
output:5 */
const singleno=(nums)=>{
    let xor=0;
    for(let i=0;i<nums.length;i++){
        xor=xor^nums[i];
       
    }
    return xor;
}
let arr=[1,1,3,4,3,4,5];
let result=singleno(arr);
console.log(result);