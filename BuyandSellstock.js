const buysell=(prices)=>{
    let min=prices[0];
    let max=0;
    for(let i=0;i<prices.length;i++){
        if(prices[i]-min>max){
            max=prices[i]-min
        }
        if(prices[i]<min){
            min=prices[i];
        }
    }
    return max;
}
const prices=[7,1,5,3,6,4];
const result=buysell(prices);
console.log(result);