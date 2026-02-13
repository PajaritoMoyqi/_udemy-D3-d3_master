document.querySelector('button').addEventListener('click', ()=>{
  const onePt = Number(document.querySelector('#one').value);
  const twoPt = Number(document.querySelector('#two').value);
  const threePt = Number(document.querySelector('#three').value);

  if(onePt==0&&twoPt==0&&threePt==0){
    d3.select('svg').selectAll('circle')
      .remove()

    d3.select('svg').selectAll('text')
      .data(['You did not play game'])
      .join('text')
      .text(d=>d)
      .attr('x', 300)
      .attr('y', 100)
      .style('text-anchor', 'middle')
      .style('fill', 'orange')
  }else{
    d3.select('svg').selectAll('text')
      .remove()
    
    const colorScale = d3.scaleOrdinal()
      .domain([0,1,2])
      .range(['#FFF176', '#FFD54F', '#FFB74D'])
    
    const radiusScale = d3.scaleLinear()
      .domain([0,Math.max(onePt*1, twoPt*2, threePt*3)])
      .range([0,100])

    d3.select('svg').selectAll('circle').data([onePt*1, twoPt*2, threePt*3])
      .join('circle')
      .attr('cx', (d,i)=>100+(i*200))
      .attr('cy', 100)
      .attr('r', d=>radiusScale(d))
      .attr('fill', (d,i)=>colorScale(i))
  }
})