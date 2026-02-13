const yearSFTempData = [66, 67, 64, 63, 62, 60, 57, 68, 70, 69, 63, 57];


const SVGWIDTH = d3.select('svg').node().clientWidth;
const SVGHEIGHT = d3.select('svg').node().clientHeight;

const DATALENGTH = yearSFTempData.length;

const COLOR_SCALE = d3.scaleLinear()
  .domain([Math.min(...yearSFTempData), Math.max(...yearSFTempData)])
  .range(['skyblue', 'orange'])

const X_TIME_SCALE = d3.scaleTime()
  .domain([new Date(2019,0), new Date(2019, `${DATALENGTH-1}`)])
  .range([30, SVGWIDTH-30])

const Y_SCALE = d3.scaleLinear()
  .domain([Math.min(...yearSFTempData), Math.max(...yearSFTempData)])
  .range([SVGHEIGHT-50, 50])

d3.select('#chart svg')
  .selectAll('circle')
  .data(yearSFTempData)
  .join('circle')
  .attr('cx', (d,i)=>X_TIME_SCALE(new Date(2019, i)))
  .attr('cy', d=>Y_SCALE(d))
  .attr('r', d=>d/5)
  .attr('fill', d=>COLOR_SCALE(d));

const monthName = X_TIME_SCALE.ticks(12).map(X_TIME_SCALE.tickFormat(12, '%b'))
console.log(monthName)
d3.select('svg').selectAll('text')
  .data(yearSFTempData)
  .join('text')
  .text((d,i)=>monthName[i]+'~'+d)
  .attr('x', (d,i)=>X_TIME_SCALE(new Date(2019, i)))
  .attr('y', 15)
  .attr('fill', d=>COLOR_SCALE(d))
  .style('text-anchor', 'middle')
  .style('font-size', 13)
  .style('font-weight', 500)