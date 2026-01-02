let arr=[9,12,14,15,6,8,13]
let n =arr.length
for(let i =1;i<n;i++){
    for(let j=i;j>0;j--){

        if(arr[j]<arr[j-1]){
            let temp=arr[j]
            arr[j]=arr[j-1]
            arr[j-1]=temp
        }
    }
}
console.log(arr)