let output = d3.every([1,2,3], d=>d>0);
console.log(output)
output = d3.every([1,2,3], d=>d>1);
console.log(output)
output = d3.every(new Set([1,2,3]), d=>d>0);
console.log(output)
output = d3.every(new Set([1,2,3]), d=>d>1);
console.log(output)

output = d3.some([1,2,3], d=>d>2);
console.log(output)
output = d3.some([1,2,3], d=>d>3);
console.log(output)
output = d3.some(new Set([1,2,3]), d=>d>2);
console.log(output)
output = d3.some(new Set([1,2,3]), d=>d>3);
console.log(output)

output = d3.filter([1,2,3], d=>d>1);
console.log(output)
output = d3.filter([1,2,3], d=>d>3);
console.log(output)
output = d3.filter(new Set([1,2,3]), d=>d>1);
console.log(output)
output = d3.filter(new Set([1,2,3]), d=>d>3);
console.log(output)

output = d3.map([1,2,3], d=>d>1);
console.log(output)
output = d3.map([1,2,3], d=>d>3);
console.log(output)
output = d3.map(new Set([1,2,3]), d=>d>1);
console.log(output)
output = d3.map(new Set([1,2,3]), d=>d>3);
console.log(output)

output = d3.reduce([1,2,3], (x,y)=>x+y, 5);
console.log(output)
output = d3.reduce([1,2,3], (x,y)=>x-y);
console.log(output)
output = d3.reduce(new Set([1,2,3]), (x,y)=>x+y);
console.log(output)
output = d3.reduce(new Set([1,2,3]), (x,y)=>x-y);
console.log(output)


output = d3.reverse([1,2,3]);
console.log(output)
output = d3.reverse(new Set([1,2,3]));
console.log(output)

output = d3.sort([1,3,2]);
console.log(output)
output = d3.sort([1,3,2], (d)=>d/3);
console.log(output)
output = d3.sort([1,3,2], (x,y)=>y-x);
console.log(output)
output = d3.sort(new Set([1,3,2]));
console.log(output)
output = d3.sort(new Set([1,3,2]), (d)=>d/3);
console.log(output)
output = d3.sort(new Set([1,3,2]), (x,y)=>y-x);
console.log(output)