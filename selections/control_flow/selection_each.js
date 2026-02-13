d3.select('svg')
  .attr('width', 300)
  .attr('height', 300)

let allRects = d3.select('svg').selectAll('rect')

const updateBars = (d, i, n) => {
  
  const elem = d3.select(n[i])
  elem.attr('x', 5+35*i)
  elem.attr('y', d)
  elem.attr('width', 30)
  elem.attr('height', d)
  elem.style('fill', `rgb(${d*1.5},${d*1.6},${d*1.7})`)
}

allRects = allRects.data([10,20,30])
  .join('rect')
  .each(updateBars) // (d,i,n) automatically sent

console.log(allRects)

allRects = allRects.data([30,60,90,120])
  .join('rect')
  .each(updateBars) // (d,i,n) automatically sent