document.querySelector('button').addEventListener('click', ()=>{
  const onePt = Number(document.querySelector('#one').value);
  const twoPt = Number(document.querySelector('#two').value);
  const threePt = Number(document.querySelector('#three').value);

  if(onePt==0&&twoPt==0&&threePt==0){
    d3.select('svg').selectAll('rect')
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
    const SVGWIDTH = d3.select('svg').node().clientWidth;
    const SVGHEIGHT = d3.select('svg').node().clientHeight;
    const colorScale = d3.scaleOrdinal()
      .domain([0,1,2])
      .range(['#FFF176', '#FFD54F', '#FFB74D'])
    
    const heightScale = d3.scaleLinear()
      .domain([0,Math.max(onePt*1, twoPt*2, threePt*3)])
      .range([0, SVGHEIGHT])

    const widthScale = d3.scalePoint() // gives exact point
      .domain([0, 1, 2])
      .range([0, SVGWIDTH-SVGWIDTH/3])

    d3.select('svg').selectAll('rect').data([onePt*1, twoPt*2, threePt*3])
      .join('rect')
      .attr('width', SVGWIDTH/3)
      .attr('height', (d,i)=>heightScale(d))
      .attr('fill', (d,i)=>colorScale(i))
      .attr('x', (d,i)=>widthScale(i))
      .attr('y', 0)
  }
})