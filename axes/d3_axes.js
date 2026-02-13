let SVG = d3.select('svg')
  .attr('width', 500)
  .attr('height', 500)

SVG.style('background-color', 'pink')

const SVGWIDTH = document.querySelector('svg').clientWidth;
const SVGHEIGHT = document.querySelector('svg').clientHeight;

let data = [23, 26, 67, 55, 49];

let dataScale = d3.scaleLinear()
  .domain([0, Math.max(...data)])
  .range([25, SVGHEIGHT-25])

let yAxisLeft = d3.axisLeft(dataScale) //generate axis
let yAxisLeftG = SVG.append('g')
  .attr('id', 'yAxisLeftG') // render the left y-axis
yAxisLeft(yAxisLeftG)

yAxisLeftG.attr('transform', 'translate(25,0)')

let yAxisRight = d3.axisRight(dataScale) //generate axis
let yAxisRightG = SVG.append('g')
  .attr('id', 'yAxisRightG') // render the right y-axis
yAxisRight(yAxisRightG)

yAxisRightG.attr('transform', `translate(${SVGWIDTH-25},0)`)

let xAxisTop = d3.axisTop(dataScale) //generate axis
let xAxisTopG = SVG.append('g')
  .attr('id', 'xAxisTopG') // render the top x-axis
xAxisTop(xAxisTopG)

xAxisTopG.attr('transform', `translate(0,25)`)

let xAxisBottom = d3.axisBottom(dataScale) //generate axis
let xAxisBottomG = SVG.append('g')
  .attr('id', 'xAxisBottomG') // render the Bottom x-axis
xAxisBottom(xAxisBottomG)

xAxisBottomG.attr('transform', `translate(0,${SVGWIDTH-25})`)

yAxisLeft.ticks(6) // scale method recieves these values
yAxisLeft(yAxisLeftG) // changing represents in screen
xAxisBottom.ticks(4, '%') // ticks and tickFormat reacts
xAxisBottom(xAxisBottomG)

// aixs.ticks(interval, specifier(opt)) only works on a time scale

console.log(yAxisLeft.tickValues())
yAxisLeft.tickValues(data)
yAxisLeft(yAxisLeftG)
console.log(yAxisLeft.tickValues())


// console.log(xAxisBottom.tickFormat())
// xAxisBottom.tickFormat(d3.format(',.0'))
// xAxisBottom(xAxisBottomG)


// console.log(yAxisLeft.tickPadding())
// yAxisLeft.tickPadding(9)
// yAxisLeft(yAxisLeftG)


// console.log(yAxisLeft.tickSizeInner())
// yAxisLeft.tickSizeInner(1.5)
// yAxisLeft(yAxisLeftG)
// yAxisLeft.tickSizeInner(-5)
// yAxisLeft(yAxisLeftG)
// console.log(yAxisLeft.tickSizeInner())


// console.log(yAxisLeft.tickSizeOuter())
// yAxisLeft.tickSizeOuter(15)
// yAxisLeft(yAxisLeftG)


// console.log(yAxisLeft.tickSize()) // if gives nothing, it gives innerSize value
// yAxisLeft.tickSize(6) // set both tickSize inner and outer
// yAxisLeft(yAxisLeftG) 