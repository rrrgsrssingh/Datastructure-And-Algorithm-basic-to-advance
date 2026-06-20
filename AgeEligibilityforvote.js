function Eligibility(age){
    if(age>18){
        return "Yes you're Eligible for vote";

    }
    else if(age<18){
       return "Babu avi bada ho ja phle complan pee kar k tab vote karna";
    }
}
const arr=[19,15,16,21,6,99,8];
for(let i=0;i<arr.length;i++){
    console.log(Eligibility(arr[i]));
}