let xScale = d3.scaleLinear([0,1], [0,1]); // domain , range  all default setting
xScale = d3.scaleLinear([0,100], [0,25]);


xScale = d3.scaleLinear().domain([50,100]);

xScale = d3.scaleLinear()
  .domain([20,80])
  .range([30,50]);


const svgWidth = d3.select('svg').attr('width');

let rect = d3.select('svg')
  .selectAll('rect')
  .data([75]).join('rect')
  .attr('width', d=>xScale(d))
  .attr('height', 20)
  .attr('x', 0)
  .attr('y', 10)


xScale = d3.scaleLinear()
  .domain([20,80])
  .range([0,svgWidth]);

d3.select('svg')
  .selectAll('rect')
  .data([75]).join('rect')
  .attr('width', d=>xScale(d))
  .attr('height', 20)
  .attr('x', 0)
  .attr('y', 10)

xScale = d3.scaleLinear()
  .domain([20, 80, 140])
  .range([0, 150, svgWidth]);

d3.select('svg')
  .selectAll('rect')
  .data([105]).join('rect')
  .attr('width', d=>xScale(d))
  .attr('height', 20)
  .attr('x', 0)
  .attr('y', 10)

let color = d3.scaleLinear()
  .domain([20, 80, 140])
  .range(['red', 'green', 'blue'])

d3.select('svg')
  .selectAll('rect')
  .data([105]).join('rect')
  .attr('width', d=>xScale(d))
  .attr('height', 20)
  .attr('x', 0)
  .attr('y', 10)
  .style('fill', d=>color(d));

// invert
console.log(xScale.invert(160));


// rangeRound
let x1Scale = d3.scaleLinear()
  .domain([10,100])
  .rangeRound([40,50]);

console.log(x1Scale(10.5));

// clamp(boolean)
xScale = d3.scaleLinear()
  .domain([20, 40, 60])
  .range([0, 150, svgWidth]);
xScale.clamp(true) // 한계를 넘어가는 값을 최대값으로 설정해줌(더 큰 거 안 나옴)

// unknown
xScale.unknown('Think Again!') // undefined 같은 값을 넣었을 때 뭐 보여줄지
// but null은 0을 반환

//interpolate(var)
color = d3.scaleLinear()
  .domain([20, 80, 140])
  .range(['red', 'green', 'blue'])
  .interpolate(d3.interpolateHcl); // color changing

d3.select('svg')
  .selectAll('rect')
  .data([105]).join('rect')
  .attr('width', d=>xScale(d))
  .attr('height', 20)
  .attr('x', 0)
  .attr('y', 10)
  .style('fill', d=>color(d));

// ticks(count)
xScale.ticks()
console.log(xScale.ticks())  // gives tick position, default 10 value
xScale = d3.scaleLinear()
  .domain([20,120])
  .rangeRound([0,svgWidth]);
console.log(xScale.ticks())
console.log(xScale.ticks(5))  // use in axes part
// use in axes but bases in scale

// tickFormat
let xTicks = xScale.ticks(6)
let xTicksFormat = xScale.tickFormat(6,'+')

xTicks.map(xTicksFormat)
console.log(xTicks.map(xTicksFormat))

// d3.tickFormat(start,stop,ticksCount,specifier(opt))
let d3TickFormat = d3.tickFormat(-10,10,5,'-');
console.log(d3TickFormat(-6.5))
console.log(d3TickFormat(6.5))

xTicks.map(d3TickFormat)
console.log(xTicks.map(d3TickFormat))

// nice(count(opt))
let x2Scale = d3.scaleLinear()
  .domain([1.256, 7.345])
  .range([20,40])

x2Scale.nice();
console.log(x2Scale.ticks()) // make domian value ticks nice

// copy
let x3Scale = xScale;