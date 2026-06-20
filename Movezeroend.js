// input nums=[0,1,2,0,3,4]
// output nums=[1,2,3,4,0,0]
const movezero=(arr)=>{
    let x=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]!==0){
            arr[x]=arr[i];
            x++;
        }
    }
    for(let i=x;i<arr.length;i++){
        arr[i]=0;
    }
return arr;
}
let nums=[0,1,2,0,3,4];
let result=movezero(nums);
console.log(result);