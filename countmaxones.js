/* Input:-[0,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0]
output should be max consecutive ones */
const maxonecount=(nums)=>{
    let curcount=0;
    let maxcount=0;
    for(let i=0;i<nums.length;i++){
        if(arr[i]===1){
            curcount++;
        }
        else{
            maxcount=Math.max(curcount,maxcount);
            curcount=0;
        }

    }
    return Math.max(curcount,maxcount);

}
let arr=[0,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0];
let result=maxonecount(arr);
console.log(result);