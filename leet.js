let nums = [10,12,13,14];


let numbe= nums.map((nu)=> nu.toString().split(""));

numbe.map((num)=>{
  let sumNum = 0;
 for(let i= 0; i<num.length;i++){
   
   sumNum = sumNum + Number(num[i])
 }
  return sumNum
})
