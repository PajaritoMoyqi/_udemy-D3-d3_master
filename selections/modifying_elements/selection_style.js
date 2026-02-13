let svg = d3.select('svg');
console.log(svg.style('background-color'));

svg.attr('width', '500');
svg.attr('height', '500');
let svgColorChanged = svg.style('background-color', 'lightgray')
console.log(svg.style('background-color'))
console.log(svgColorChanged);

svg.style('background-color', null)

let ellipses = svg.selectChildren('ellipse');
console.log(ellipses);

ellipses.select((d,i,n)=>{
  const ellipse = d3.select(n[i]);
  ellipse.attr('cx', `${i*150+110}`)
    .attr('cy', `${i*150+80}`)
    .attr('rx', `${i*20+50}`)
    .attr('ry', `${i*20+70}`)
  // ellipse.style('fill', `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`)
}) // select is doing nothing. But to use d,i,n function.
// select preserve index and html etc.

ellipses.style('fill', (d,i,n)=>{
  return `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`
})