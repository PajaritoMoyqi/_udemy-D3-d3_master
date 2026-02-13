const D3_JS_DATA = [64,71,21,62,62,83,41,40,60,60,49,38,84];
let START_DATE = new Date(2020,0,5);
let END_DATE = new Date(2020,2,29);

const SVG = d3.select('svg')
const SVG_WIDTH = SVG.node().clientWidth;
const SVG_HEIGHT = SVG.node().clientHeight;

const BUFFER = 25;

const colorScale = d3.scaleThreshold()
  .domain([Math.round(d3.mean(D3_JS_DATA))])
  .range(['#AED6F1', '#2874A6'])

const Y_AXIS_SCALE = d3.scaleLinear()
  .domain([Math.max(...D3_JS_DATA), 0])
  .range([BUFFER, SVG_HEIGHT-BUFFER])

const Y_AXIS = d3.axisLeft(Y_AXIS_SCALE)
  .tickSizeOuter(0)
  .tickSizeInner(3)
  .ticks(12);

const Y_AXIS_G = SVG.append('g')
  .attr('id', 'yAxisG');

Y_AXIS(Y_AXIS_G);
Y_AXIS_G.attr('transform', `translate(${BUFFER}, 0)`)

const X_AXIS_SCALE = d3.scaleTime()
  .domain([new Date(START_DATE.setDate(START_DATE.getDate()-7)), new Date(END_DATE.setDate(END_DATE.getDate()+7))])
  .range([BUFFER, SVG_WIDTH-BUFFER])

const X_AXIS = d3.axisBottom(X_AXIS_SCALE)
  .tickSizeOuter(0)
  .tickSizeInner(3)
  .ticks(D3_JS_DATA.length, '%m/%d')

const X_AXIS_G = SVG.append('g').attr('id', 'xAxisG')
X_AXIS(X_AXIS_G)
X_AXIS_G.attr('transform', `translate(0, ${SVG_HEIGHT-BUFFER})`);

let maxBarWidth = X_AXIS_SCALE(END_DATE)
  - X_AXIS_SCALE(new Date(2020,2,29))
maxBarWidth = Math.floor(maxBarWidth)-2;

D3_JS_DATA.forEach(count => SVG.append('g')
  .attr('class', 'pair')
  .data([count]))

const PAIR_G = d3.selectAll('.pair')
PAIR_G.each((d,i,n)=>{
  d3.select(n[i]).selectAll('rect')
    .data(d=>[d])
    .join('rect')
    .attr('width', maxBarWidth)
    .attr('height', ()=>SVG_HEIGHT-BUFFER-Y_AXIS_SCALE(d)-1)
    .attr('x', ()=>X_AXIS_SCALE(new Date(START_DATE.setDate(START_DATE.getDate()+7)))-maxBarWidth/2)
    .attr('y', ()=>Y_AXIS_SCALE(d))
    .attr('rx', 2).attr('ry', 2)
    .style('fill', ()=>colorScale(d))
})

START_DATE = new Date(2019, 11, 29);
PAIR_G.each((d,i,n)=>{
  d3.select(n[i]).selectAll('text')
    .data(d=>[d])
    .join('text')
    .text(d=>d)
    .attr('x', ()=>X_AXIS_SCALE(new Date(START_DATE.setDate(START_DATE.getDate()+7))))
    .attr('y', ()=>Y_AXIS_SCALE(d)-5)
    .style('fill', 'gray')
    .style('text-anchor', 'middle')
    .style('font-size', 12)
    .style('font-weight', 600)
})

document.querySelector('#note p').innerHTML = 
`Note: Y-Axis is the ount | X-Axis is the week | Average search count for the entire period was: <b>${Math.round(d3.mean(D3_JS_DATA))}</b>`

document.querySelector('#below').style.backgroundColor = colorScale(Math.round(d3.mean(D3_JS_DATA))-1)
document.querySelector('#above').style.backgroundColor = colorScale(Math.round(d3.mean(D3_JS_DATA))+1)