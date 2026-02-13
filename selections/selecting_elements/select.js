const h1 = d3.select('h1')
console.log(h1)

let firstSvg = d3.select('svg')
console.log(firstSvg);

firstSvg = d3.select('svg#circles');
firstSvg = d3.select('#circles');


let secondSvg = d3.select('#rects')
secondSvg = d3.select('svg#rects')
secondSvg = d3.select('svg:nth-of-type(2)')
console.log(secondSvg);

let firstCircle = d3.select('circle');
console.log(firstCircle)
let secondCircle = d3.select('circle:nth-of-type(2)');

let firstRect = secondSvg.select('rect');
console.log(firstRect)

secondSvg.select((d, i, n)=>{
  console.log(d,i,n) // data, index, current group or node that current element belongs to
  console.log(n[i]); // itself
});