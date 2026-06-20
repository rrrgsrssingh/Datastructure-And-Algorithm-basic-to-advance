const remove=(arr,val)=>{
    let x=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]!==val){
            arr[x]=arr[i];
            x=x+1;
        }
    }
    return x;
}
const arr=[3,2,2,3];
const val=3;
let result=remove(arr,val);
console.log(result);