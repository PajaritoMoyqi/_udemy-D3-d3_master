let CSvg1 = d3.selectAll('#svg1 circle')
console.log(CSvg1)

const radSvg1 = [10, 20, 30];
// index를 통해 연결된다. __data__에(d) 연결된다.
let CSvg1Data = CSvg1.data(radSvg1);
console.log(CSvg1Data);

CSvg1Data.select((d,i,n)=>{
  console.log(d,i,n,n[i])
})

CSvg1Data.attr('r', d=>d)

let CSvg2 = d3.selectAll('#svg2 circle');
let CSvg2Data = CSvg2.data(radSvg1);
CSvg2Data.attr('r', d=>d)

const colors = ['red', 'green', 'blue']
CSvg2Data = CSvg2.data(colors); // r gone away.
console.log(CSvg2Data);

CSvg2Data.style('fill', d=>d);

let allCircles = d3.selectAll('svg').selectAll('circle');
console.log(allCircles)

allCircles = allCircles.data(radSvg1);
console.log(allCircles)
//모든 그룹에 다 __data__를 바인드해줬다. wow

CSvg2Data = CSvg2.data((d,i,n)=>{
  return [20,30,40]; //needs array
})
console.log(CSvg2Data);
// d = > groups parents data
// i = > groups index
// n = > selection parent node


//data로는 array가 꼭 들어와야 한다.

console.log(CSvg2Data.data()); // data just bounded.