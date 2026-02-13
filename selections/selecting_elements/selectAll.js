const h1s = d3.selectAll('h1');
console.log(h1s)

const h1 = d3.select('h1');
console.log(h1);

let circleGroup = d3.selectAll('circle');
console.log(circleGroup)

let rectGroup = d3.selectAll('rect')
console.log(rectGroup)

let svgGroup = d3.selectAll('svg');
svgGroup = d3.selectAll('.svgarea');
console.log(svgGroup)

circleGroup = svgGroup.selectAll('circle');
console.log(circleGroup)

// select parent is always html (and returns array)
// selectAll parent is changed according to its context
// (and returns nodeLists)

svgGroup.selectAll((d,i,n)=>{
  console.log(d,i,n,n[i]);
})
