let timeScale = d3.scaleTime()

let myDate = new Date();
console.log(myDate)

timeScale
  .domain([new Date(2000,0,1), new Date(2000,0,31)])
  .range([1,31])

console.log(timeScale.invert(31))

timeScale.rangeRound([1, 10]);
console.log(timeScale(new Date(2000,0,21)))

timeScale.range([1, 31]);
timeScale.clamp(true)
console.log(timeScale(new Date(2000,11,21)))

let color = d3.scaleTime()
  .domain([new Date(2000,0,1), new Date(2000,0,31)])
  .range(['yellow', 'green'])
  .interpolate(d3.interpolateHcl);
console.log(color(new Date(2000,0,21)))

timeScale.ticks();
console.log(timeScale.ticks(5))
timeScale.ticks(d3.timeDay.every(1));
console.log(timeScale.ticks(d3.timeDay.every(1)))

let xTicks = timeScale.ticks(7)
let xTickFormat = timeScale.tickFormat(7, "%b %d")
xTicks.map(xTickFormat);
console.log(xTicks.map(xTickFormat))

xTicks = timeScale.ticks(d3.timeDay.every(1))
xTickFormat = timeScale.tickFormat(d3.timeDay.every(1), "%b %d")
xTicks.map(xTickFormat);
console.log(xTicks.map(xTickFormat))

console.log(timeScale.nice().ticks())

let tS = timeScale.copy();
console.log(tS(new Date()))