var search = function(nums, target) {
 let left=0;
 let right=nums.length-1;
 while(left<=right){
    let middle=Math.floor((left+right)/2);
    if(target==nums[middle]){
        return middle;
    }
    else  if(target<nums[middle]){
        right=middle-1;
    }
    else{
        left=middle+1;
    }
 } 
 return -1;  
};
console.log(search([-20,5,6,7,8,9,11],9)) // for test case 1 
// if the no of element in array is one and the target is same as the element of array.
console.log(search([5],5));