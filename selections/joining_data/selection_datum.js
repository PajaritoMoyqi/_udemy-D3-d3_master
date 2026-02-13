//single value or fn to all selections

let allCircles = d3.selectAll('circle')

let radius = 25;

allCircles = allCircles.datum(radius);
console.log(allCircles);

console.log(allCircles.datum());

allCircles = allCircles.datum(null);
console.log(allCircles)

allCircles.datum((d,i,n)=>{
  console.log(d,i,n,n[i])
  return (i+1)*20
}).attr('r', d=>d/1.3)