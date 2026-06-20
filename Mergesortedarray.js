// input nums1=[1,2,3];
// input nums2=[2,5,6];
// output nums1=[1,2,2,5,6]
const merge=(nums1,nums2)=>{
    let n=nums1.length;
    let m=nums2.length;
    let p1=n-1;
    let p2=m-1;
    for(let i=(m+n-1);i>=0;i--){
        if(p2<0){
            break;
        }
        if(p1>=0 && (nums1[p1]>nums2[p2])){
            nums1[i]=nums1[p1]
            p1--
        }
        else{
            nums1[i]=nums2[p2];
            p2--
        }
    }
    return nums1;
}
let  nums1=[1,2,3];
let nums2=[2,5,6];
let result=merge(nums1,nums2);
console.log(result);
