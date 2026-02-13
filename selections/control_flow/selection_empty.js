d3.select('svg')
  .attr('width', 300)
  .attr('height', 300)

console.log(d3.select('svg').empty())
console.log(d3.select('svg').select('rect').empty())
