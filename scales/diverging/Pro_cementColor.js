document.querySelector('button')
  .addEventListener('click', (e)=>{
    e.preventDefault()

    const cement = Number(document.getElementById('cement').value);
    const ash = Number(document.getElementById('ash').value);
    const blast = Number(document.getElementById('blast').value);
    const age = Number(document.getElementById('age').value);

    const cementColor = d3.scaleDiverging()
      .domain([101, 662.5, 1425])
      .interpolator(d3.interpolateGreys)
    const domainValue = cement + blast + age + ash;

    console.log(cementColor(domainValue))
    d3.select('svg rect')
      .attr('fill', cementColor(domainValue))
    
    d3.select('svg text')
      .text(cementColor(domainValue))
      .attr('x', 10)
      .attr('y', 480)
  })