/*
1
1 0
1 0 1
1 0 1 0
1 0 1 0 1 0
1 0 1 0 1 0 1 0 */
for (i=0;i<=5;i++){
    let row="" 
    let s=1
    for(let j=0;j<=i;j++){
        row=row+s
        if(s==1){
            s=0;
        }
        else{
            s=1
        }
    }
    console.log(row);
}