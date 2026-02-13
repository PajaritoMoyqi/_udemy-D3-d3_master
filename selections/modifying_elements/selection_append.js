let div1 = d3.select('#title');
let div1H1 = div1.append('h1').text('append');
console.log(div1H1)

const rectsData = [
  {
    x: '10',
    y: '10',
    width: '50',
    height: '30'
  },
  {
    x: '10',
    y: '50',
    width: '50',
    height: '30'
  }
]

const svgRects = d3.select('#svg').append('svg');
console.log(svgRects)

svgRects.attr('width', '300')
  .attr('height', '300')

// for(let i=0;i<rectsData.length;i++){
//   svgRects.append('rect')
//     .attr('x', rectsData[i]['x'])
//     .attr('y', rectsData[i]['y'])
//     .attr('width', rectsData[i]['width'])
//     .attr('height', rectsData[i]['height'])
// }

for(let i=0;i<rectsData.length;i++){
  svgRects.append(()=>{
    return document.createElementNS('http://www.w3.org/200/svg', 'rect');
    // NS를 안 해주면 svg 안에 있는 걸 html로 인식하고 아무것도 안 보여준다
  })
}