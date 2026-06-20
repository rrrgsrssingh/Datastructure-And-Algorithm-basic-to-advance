const revintg=(n)=>{
    let rev=0;
    let ncopy=n
    n=Math.abs(n);
    while(n>0){
        let rem=0;
        rem=n%10
        rev=(10*rev)+rem;
        n=Math.floor(n/10);
    }
    // This is for 32 bit signed interger(2**31,2**31-1);
    let limit=2**31; 
    if(rev<-limit || rev>limit) {
        return 0;
    }
   
    return (ncopy<n)?-rev:rev;
}
let num=-1
let result=revintg(num);
console.log(result);