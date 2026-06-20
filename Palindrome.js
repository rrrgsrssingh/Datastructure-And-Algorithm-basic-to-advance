const Palindrome=(n)=>
{
    let rev=0;
    if(n<0) return false;
    let ncopy=n;
    while(n>0){
        let rem=n%10
        rev=(10*rev)+rem;
        n=Math.floor(n/10);
    }
    return rev===ncopy;
}
let n=141
let result=Palindrome(n);
console.log(result);