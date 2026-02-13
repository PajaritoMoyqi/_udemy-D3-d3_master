let svg = d3.select('svg')

svg.on('click', (e,d)=>{
  console.log(d3.pointer(e))
  console.log(d3.pointer(e, svg))
})

let circle = d3.select('circle')

circle.on('click', (e,d)=>{
  console.log(d3.pointer(e))
  console.log(d3.pointer(e,svg))
})