console.log(d3.select('svg'))

console.log(d3.select('svg').node()) // not d3 based obj

console.log(d3.select('svg').selectAll('rect'))

console.log(d3.select('svg').selectAll('rect').node()) // not d3 based obj
console.log(d3.select('svg').selectAll('rect').nodes()) // not d3 based obj