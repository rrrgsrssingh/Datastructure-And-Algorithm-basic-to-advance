const stockBuyandSell=(price)=>{
    var min=price[0];
    var profit=0;
    for(let i=1;i<=price.length-1;i++){
        var cost;
        cost=price[i]-min;
        var profit;
        var maxprofit;
        maxprofit=Math.max(profit,cost);
        min=Math.min(min,price[i]);
    }
    return maxprofit
}
var price=[7,1,3,4,2,6,5,8];
var k=stockBuyandSell(price);
console.log(k);
