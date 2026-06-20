const arrangeno=(arr)=>{
    var positive=0;
    var negative=1;
    var ans=[];
    for(let i=0;i<arr.length-1;i++){
        if(arr[i]<0){
            ans[negative]=arr[i];
            negative+=2;
        }
        else{
            ans[positive]=arr[i];
            positive+=2;
        }
    }
    return ans;
}
var arr=[-3,2,4,8,-9,7];
var z=arrangeno(arr);
console.log(z);