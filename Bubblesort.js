const BubbleSort=(arr)=>{
    let n=arr.length;
    for(let i=0;i<n-1;i++){
        isswaped=false;
        for(let j=0;j<n-1-i;j++){
            if(arr[j]>arr[j+1]){
                let temp=arr[j];
                arr[j]=arr[j+1];

                arr[j+1]=temp;
                isswaped=true;
            }
        }
        if(!isswaped) break;
    }
    return arr;
}
console.log(BubbleSort([5,4,8,9,11,1]));