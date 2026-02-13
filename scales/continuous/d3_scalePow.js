let powerScale = d3.scalePow();
let linearScale = d3.scaleLinear();

powerScale.exponent(2)

powerScale.domain([2,4])
  .range([9,10]);
linearScale.domain([2,4])
  .range([9,10]);


console.log(powerScale.invert(9.4))

powerScale.rangeRound([11,12])

console.log(powerScale.clamp())

powerScale.unknown("No POWER");

let color = d3.scalePow()
  .exponent(1.5)
  .domain([10,20,30])
  .range(['pink', 'green', 'yellow'])
  .interpolate(d3.interpolateHcl)

powerScale.ticks();
console.log(powerScale.ticks())

let xTicks = powerScale.ticks(5)
let xTickFormat = powerScale.tickFormat(5, '%')

console.log(xTicks.map(xTickFormat));

let pS = d3.scalePow().domain([2.345,4.123]).range([2,5])
pS.nice();
console.log(powerScale.ticks())

let pS2 = pS.copy();

let rad = [4,5,6]
let radP = d3.scalePow().exponent(2)
d3.select('svg').attr('width', 300)
  .attr('height', 300).selectAll('circle')
  .data(rad)
  .join('circle')
  .attr('cx', 150).attr('cy', 150)
  .attr('r', d=>radP(d))
  .style('fill-opacity', '50%')