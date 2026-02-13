let c1 = d3.select('svg circle')

c1.on('radius', (e,d)=>{
  console.log(e,d);
  d3.select(e.target).attr('r', e.detail);
})

c1.dispatch('radius', {
  detail: '40', // can give data
  cancelable: true,
  bubbles: true
}); // event 발생 and make parameter

let circles = d3.select('svg:nth-of-type(2)').selectAll('circle')
  .on('color', (e,d)=>{
    d3.select(e.target).style('fill', e.detail);
  })

circles.dispatch('color', (d,i,n)=>{
  console.log(d,i,n,n[i]);
  return {
    detail: `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`
  }
})