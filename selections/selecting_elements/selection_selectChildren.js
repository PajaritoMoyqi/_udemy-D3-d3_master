const svg1Children = d3.select('svg').selectChildren();
console.log(svg1Children)
const svg2Children = d3.select('svg:nth-of-type(2)').selectChildren();
console.log(svg2Children)

const allSvg = d3.selectAll('svg').selectChildren();
console.log(allSvg);
d3.select('svg').selectChildren((c,i,cn)=>{
  console.log(c,i,cn);
})