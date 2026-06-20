const remove=(arr)=>{
   let x=0;
   for(let i=0;i<arr.length;i++){
    if(arr[i]>arr[x]){
        x=x+1;
        arr[x]=arr[i];
    }
   }
   return x+1;
}
const s=[0,0,1,1,2,3,3,4,6,7,8,8];
const result=remove(s);
console.log(result);