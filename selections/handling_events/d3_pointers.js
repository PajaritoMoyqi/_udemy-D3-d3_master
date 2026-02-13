let svg = d3.select('svg');
svg.on('click', (e,d)=>{
  console.log(d3.pointers(e));
})
let rect = d3.select('rect');
rect.on('click', (e,d)=>{
  console.log(d3.pointers(e,'svg'));
})

// [[], [], []]