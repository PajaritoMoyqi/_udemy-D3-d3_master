let svg = d3.select('svg').on('click', (e, d)=>{
  console.log(e, d);
})

console.log(svg.on('click')); // to know listener function
console.log(svg.on('mouseover'));

svg.on('click', null); // erase event listener
console.log(svg.on('click'));

svg = d3.select('svg').on('click mouseover', (e, d)=>{
  console.log(e.target);
  d3.select(e.target).style('fill', 'green')
  if(e.type == 'click'){
    d3.select(e.target).style('fill', 'blue')
  }
  if(e.type == 'mouseover'){
    d3.select(e.target).style('fill', 'red')
  }
}) // click or mouseover

svg = d3.select('svg').on('mouseup', (e,d)=>{
  console.log('mouse up')
})
svg = d3.select('svg').on('click', (e,d)=>{
  d3.select(e.target).style('fill', 'pink')
}) // overwritten but not all.(console log still works)

svg.on('mouseup', null)
svg.on('.', null) // remove all listener.

svg = d3.select('svg').selectAll('rect')
  .on('click.1 click.2', (e,d)=>{
    console.log(e,e.target,d);
    if(e.target.__on[0].name == '1'){
      d3.select(e.target).style('fill', 'orange')
    }
    if(e.target.__on[1].name == '2'){
      d3.select(e.target).style('fill', 'peachpuff')
    }
  })  //multiple eventlistener.

d3.select('svg').selectAll('rect').on('.1 .2', null)
  // specify name of events