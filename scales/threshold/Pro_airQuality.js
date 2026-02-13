const airQualityScale =
  d3.scaleThreshold()
    .domain([10,12,35.4,55.4,150.4,250.4])
    .range(['dodgerblue', 'mediumseagreen', 'yellow',
  'orange', 'tomato', 'violet', 'lightgray'])
console.log(airQualityScale.domain(), airQualityScale.range())

const legend = new Map()
legend.set('dodgerblue', 'WHO Target')
legend.set('mediumseagreen', 'Good')
legend.set('yellow', 'Moderate')
legend.set('orange', 'Unhealthy For Sensitive Groups')
legend.set('tomato', 'Unhealthy')
legend.set('violet', 'Very unhealthy')
legend.set('lightgray', 'Run away right now')
console.log(legend)
console.log(legend.get(airQualityScale(13)))

document.querySelector('button').addEventListener('click', ()=>{
  const value = Number(document.querySelector('input').value);
  if(value>=0){
    d3.select('#output').select('svg')
      .selectAll('rect') // whenever try to selection context, use selectAll
      .attr('width', 320)
      .attr('height', 50)
      .attr('rx', 5).attr('ry', 5)
      .attr('x', 10)
      .attr('y', 30)
      .attr('fill', ()=>airQualityScale(value))
    
    document.querySelector('#output p').innerText =
      legend.get(airQualityScale(value));
    
    document.querySelector('#output p').style.color = 
      airQualityScale(value);
  }else{
    d3.select('#output').select('svg')
      .selectAll('rect')
      .attr('fill', '#ffffff00')
    
    document.querySelector('#output p').innerText = '';
  }
})