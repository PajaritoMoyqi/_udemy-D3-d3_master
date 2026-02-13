const ugEnroll = {
  1970: {
    female: 3118, male: 4249
  },
  1975: {
    female: 4422, male: 5257
  },
  1980: {
    female: 5474, male: 5000
  },
  1985: {
    female: 5634, male: 4962
  },
  1990: {
    female: 6579, male: 5379
  }
}

const SVGWIDTH = d3.select('svg').node().clientWidth;
const SVGHEIGHT = d3.select('svg').node().clientHeight;

const years = Object.keys(ugEnroll);

console.log(SVGHEIGHT, SVGWIDTH)

const female = [];
Object.values(ugEnroll).forEach(obj=>female.push(obj.female))
const male = [];
Object.values(ugEnroll).forEach(obj=>male.push(obj.male))

const colorScale = d3.scaleOrdinal()
  .domain(['female', 'male'])
  .range(['#F48FB1', '#90CAF9'])

const YScale = d3.scaleLinear()
  .domain([0, Math.max(...female, ...male)])
  .range([0, SVGHEIGHT-60])

const XScale = d3.scaleLinear()
  .domain([0, years.length-1])
  .range([SVGWIDTH/years.length,SVGWIDTH])

const yearsG = d3.select('#chart svg').append('g')
  .attr('id', years)
  .attr('fill', 'gray')
  .style('font-weight', 600)
  .style('font-size', 14)

yearsG.selectAll('text')
  .data(years)
  .join('text')
  .text(d=>d)
  .attr('x', (d,i)=>XScale(i)-XScale(0)/2)
  .attr('y', SVGHEIGHT-8)
  .style('text-anchor', 'middle')

const femaleG = d3.select('#chart svg').append('g')
  .attr('id', 'female')

femaleG.selectAll('rect').data(female).join('rect')
  .attr('width', 50)
  .attr('height', d=>YScale(d))
  .attr('x', (d,i)=>XScale(i)-XScale(0)/2 -50)
  .attr('y', d=>SVGHEIGHT-YScale(d)-25)
  .attr('rx', 5).attr('ry', 5)
  .style('fill', ()=>colorScale('female'))

femaleG.selectAll('text').data(female).join('text')
  .text(d=>d)
  .attr('x', (d,i)=>XScale(i)-XScale(0)/2 -25)
  .attr('y', d=>SVGHEIGHT-YScale(d)-30)
  .style('fill', ()=>colorScale('female'))
  .style('font-size', 12)
  .style('font-weight', 600)
  .style('text-anchor', 'middle')

const maleG = d3.select('#chart svg').append('g')
  .attr('id', 'male')

maleG.selectAll('rect').data(male).join('rect')
  .attr('width', 50)
  .attr('height', d=>YScale(d))
  .attr('x', (d,i)=>XScale(i)-XScale(0)/2)
  .attr('y', d=>SVGHEIGHT-YScale(d)-25)
  .attr('rx', 5).attr('ry', 5)
  .style('fill', ()=>colorScale('male'))

maleG.selectAll('text').data(male).join('text')
  .text(d=>d)
  .attr('x', (d,i)=>XScale(i)-XScale(0)/2 +25)
  .attr('y', d=>SVGHEIGHT-YScale(d)-30)
  .style('fill', ()=>colorScale('male'))
  .style('font-size', 12)
  .style('font-weight', 600)
  .style('text-anchor', 'middle')

document.getElementById('legend').querySelector('p')
  .style.color = colorScale('female')
document.getElementById('legend').querySelector('p:nth-of-type(2)')
  .style.color = colorScale('male')