document.querySelector('button')
  .addEventListener('click',()=>{
    let cost = document.querySelector('#cost').value;
    let rate = document.querySelector('#rate').value;
    cost = Number(cost)
    rate = Number(rate)

    const SVGWIDTH = d3.select('#chart svg').node().clientWidth;
    const SVGHEIGHT = d3.select('#chart svg').node().clientHeight;

    const POWER_SCALE = d3.scalePow()
      .exponent(`${1-rate/100}`)
      .domain([`${cost}`, 0])
      .range([SVGWIDTH, 0])
    
    const POWER_COLOR_SCALE = d3.scalePow()
      .exponent(1-(rate/100))
      .domain([`${cost}`, 0])
      .range(['green', 'pink'])

    let yearlyValue = [];
    while(cost>1000){
      cost = Math.pow(cost, 1-(rate/100))
      yearlyValue.push(Math.round(cost))
      console.log(yearlyValue)
    }

    d3.select('svg').selectAll('rect')
      .data(yearlyValue)
      .join('rect')
      .attr('width', d=>POWER_SCALE(d))
      .attr('height', SVGHEIGHT/yearlyValue.length-5)
      .attr('x', 0)
      .attr('y', (d,i)=>i*SVGHEIGHT/yearlyValue.length+2)
      .style('fill', d=>POWER_COLOR_SCALE(d));
    
    
    d3.select('svg').selectAll('text')
      .data(yearlyValue)
      .join('text')
      .text((d,i)=>`At the end of year ${i+1}, $${d}`)
      .attr('x', d=>POWER_SCALE(d)+10)
      .attr('y', (d,i)=>i*SVGHEIGHT/yearlyValue.length+2+(SVGHEIGHT/yearlyValue.length-5)/2)
      .style('fill', d=>POWER_COLOR_SCALE(d))
      .style('font-size', 12)
      .style('font-weight', 500)
  })