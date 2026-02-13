let svg = d3.select('svg')
svg.append('circle')
  .attr('cx', '150')
  .attr('cy', '50')
  .attr('r', '40')


  svg.append('circle')
  .attr('cx', '150')
  .attr('cy', '150')
  .attr('r', '40')

let dataArr = [10, 20, 30];

let allC = d3.selectAll('circle').data(dataArr)
  .attr('r', d=>d);

console.log(allC) // need one more elements
// see _group and _enter

let enter = allC.enter();
console.log(enter); // extract _enter from allC

let svgAppend = svg.selectAll('circle')
  .data(dataArr)
  .enter()
  .append('circle') // elems가 더 필요한 곳에 circle 넣어주세요! - data가 더 많아서
  .attr('cx', '150')
  .attr('cy', '250')
  .attr('r', d=>d)
console.log(svgAppend);