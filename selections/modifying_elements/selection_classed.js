const line1 = d3.select('line');
console.log(line1.classed('gray'));

let lines = d3.selectAll('line').classed('gray', true);
console.log(lines);

lines = d3.selectAll('line').classed('gray');
console.log(lines); // doesn't check all just one

lines = d3.selectAll('line').classed('gray', false); // class remains
d3.selectAll('line').attr('class', null); // class gone

lines = d3.selectAll('line').classed('stroke-width stroke-opacity', true)

lines.classed('dasharray', (d,i,n)=>{
  return !(i%2)
})