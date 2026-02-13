let allCSvg1 = d3.selectAll('#svg1 circle')
let allCSvg2 = d3.selectAll('#svg2 circle')

const allCSvg1Odd = allCSvg1.select((d,i,n)=>{
  if(i%2==0){
    n[i].style.fill = 'indianred';
    return n[i];
  }else{
    return null;
  }
});
console.log(allCSvg1Odd)
const allCSvg1Even = allCSvg1.select((d,i,n)=>{
  if(i%2!=0){
    n[i].style.fill = 'pink';
    return n[i];
  }else{
    return null;
  }
});
console.log(allCSvg1Even);

const initialArray = allCSvg1Odd.merge(allCSvg1Even);
console.log(initialArray)
const allCSvg = allCSvg1.merge(allCSvg2)
console.log(allCSvg)