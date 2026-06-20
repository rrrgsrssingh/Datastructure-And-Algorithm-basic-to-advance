const SumOfTwoNoAsgivenTarget=(arr,k)=>{
    var a;
    var b;
    //arr.sort(( a,b=>a-b)) // sorting of an array
    console.log(arr);
    let i=0
    let j=arr.length-1
    while(i<j){
    if(arr[i]+arr[j]>k){
        j--;
    }
    else if(arr[i]+arr[j]<k){
        i++;
    }
    else if(arr[i]+arr[j]==k){
        return "Yes";
    }
    

}
return "NO"
}
var arr=[1,2,3,7,11];  // for unsorted array Please Sort first 
var k=10;
var s=SumOfTwoNoAsgivenTarget(arr,k);
console.log(s);
