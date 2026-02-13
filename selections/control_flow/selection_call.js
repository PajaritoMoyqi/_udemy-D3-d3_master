d3.select('svg')
  .attr('width', 300)
  .attr('height', 300)

let dataArr = [15,25,35]

const updateCircles = (d,i,n) => {
  console.log(d,i,n)
  const elem = d3.select(n[i])
  elem.attr('r', d=>d)
    .attr('cx', i<1 ? 5+d : 5+ +n[i-1].getAttribute('cx')+ +n[i-1].getAttribute('r')+d)
    .attr('cy', 100)
    .style('fill', `rgba(${d+2},${d+3},${d+4},.7)`)
}

const display = (sel, data) => {
  console.log(sel, data)

  sel.selectAll('circle')
    .data(data)
    .join('circle')
    .each(updateCircles) // defaultly send d,i,n
}

const circles = d3.select('svg').call(display, dataArr)