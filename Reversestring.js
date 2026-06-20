const reverse=(arr)=>{
    let n=Math.floor((arr.length)/2);
    for(let i=0;i<n;i++){
        let temp=arr[i];
        arr[i]=arr[(arr.length-1)-i];
        arr[(arr.length-1)-i]=temp;
    }
    return arr;
}
const arr=['h','e','l','l','o'];
let result=reverse(arr);
console.log(result);