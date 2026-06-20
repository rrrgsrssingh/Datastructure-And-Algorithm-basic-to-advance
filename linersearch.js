const linearsearch=(arr,target)=>{
    for(let i=0;i<arr.length;i++){
        if(arr[i]==0){
            return i
        }
    }
    return -1
}
const result=linearsearch([1,3,4,56,7,9,0],0);
console.log(result);