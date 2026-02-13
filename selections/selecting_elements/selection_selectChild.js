let firstCircle = d3.select('svg').selectChild();
console.log(firstCircle)
let secondCircle = d3.select('svg').selectChild(':nth-child(2)');
console.log(secondCircle)

let firstRect = d3.select('svg:nth-of-type(2)').selectChild();
let secondRect = d3.select('svg:nth-of-type(2)').selectChild(':nth-child(2)')

let firstChild = d3.selectAll('svg').selectChild();
console.log(firstChild)
let secondChild = d3.selectAll('svg').selectChild(':nth-child(2)');
console.log(secondChild);

d3.select('svg').selectChild((c,i,cn)=>{
  console.log(c,i,cn);
})

d3.selectAll('svg').selectChild((c,i,cn)=>{
  console.log(c,i,cn);
})