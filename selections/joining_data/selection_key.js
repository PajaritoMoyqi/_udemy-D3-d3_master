let svg = d3.select('svg')

let dataArr = [10,15,20]

let allC = svg.selectAll('circle')
  .data(dataArr, d=>d.toString())
  .join('circle')
  .attr('cx', (d,i,n)=>d+i*50)
  .attr('cy', 100)
  .attr('r', d=>d)
console.log(allC);

let dataArr2 = [10,20];

allC = svg.selectAll('circle')
  .data(dataArr2, d=>d.toString()) // key is matching same data and do smart thing
  .join('circle') // job done. wow.
  // .attr('cx', (d,i,n)=>d+i*50)
  // .attr('cy', 100)
  // .attr('r', d=>d)
console.log(allC);

let dataArr3 = [5,20]


allC = svg.selectAll('circle')
  .data(dataArr3, d=>d.toString())
  .join('circle')
  .attr('cx', (d,i,n)=>d+i*50)
  .attr('cy', 100)
  .attr('r', d=>d) // updated all.
console.log(allC);
