let svg = d3.select('svg');

const dataArr = [10, 20, 30];

let allC = svg.selectAll('circle')
  .data(dataArr)
  .join('circle')  // very comfortable!
  .attr('cx', (d,i,n)=>150)
  .attr('cy', (d,i,n)=>d+i*50)
  .attr('r', d=>d)
console.log(allC);

const dataArr1 = [5,10,15,20];
allC = allC.data(dataArr1)
  .join('circle')
  .attr('cx', (d,i,n)=>150)
  .attr('cy', (d,i,n)=>d+i*50)
  .attr('r', d=>d)
console.log(allC);

const dataArr2 = [30,50];
allC = allC.data(dataArr2)
  .join('circle')
  .attr('cx', (d,i,n)=>150)
  .attr('cy', (d,i,n)=>d+i*80)
  .attr('r', d=>d)

allC = allC.data(['red', 'blue'])
  // .join('circle') // not changed. really smart. just update.
  .join(enter => console.log(enter),
  update=>update.style('fill', d=>d),
  exit=>console.log(exit)) // if you want more control.