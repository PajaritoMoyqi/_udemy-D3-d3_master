let data1 = [75,50,100,25,150]
let data2 = [
  {
    name: 'Jill',
    score: 40
  },
  {
    name: 'Jane',
    score: 20
  },
  {
    name: 'Jack',
    score: 50
  },
];

let a = d3.least(data1)
console.log(a)
let b = d3.least(data2, obj=>obj.score)
console.log(b)
let c = d3.least(data2, (n,m)=>n.score-m.score)
console.log(c)
let d = d3.least(data2, (n,m)=>m.score-n.score)
console.log(d)


a = d3.leastIndex(data1)
console.log(a)
b = d3.leastIndex(data2, obj=>obj.score)
console.log(b)
c = d3.leastIndex(data2, (n,m)=>n.score-m.score)
console.log(c)
d = d3.leastIndex(data2, (n,m)=>m.score-n.score)
console.log(d)


a = d3.greatest(data1)
console.log(a)
b = d3.greatest(data2, obj=>obj.score)
console.log(b)
c = d3.greatest(data2, (n,m)=>n.score-m.score)
console.log(c)
d = d3.greatest(data2, (n,m)=>m.score-n.score)
console.log(d)


a = d3.greatestIndex(data1)
console.log(a)
b = d3.greatestIndex(data2, obj=>obj.score)
console.log(b)
c = d3.greatestIndex(data2, (n,m)=>n.score-m.score)
console.log(c)
d = d3.greatestIndex(data2, (n,m)=>m.score-n.score)
console.log(d)


// when sorted
let data3 = [25,50,75,100,150]

a = d3.bisectLeft(data3, 120) // insertion point
console.log(a)
a = d3.bisectLeft(data3, 60, 0, 1)
console.log(a)


a = d3.bisectRight(data3, 120) // insertion point
console.log(a)
a = d3.bisectRight(data3, 60, 0, 1)
console.log(a)


a = d3.bisectCenter(data3, 120) // closest point
console.log(a)
a = d3.bisectCenter(data3, 60, 0, 1)
console.log(a)

// sorted
let data4 = [
  {
    name: 'Jane',
    score: 20
  },
  {
    name: 'Jill',
    score: 40
  },
  {
    name: 'Jack',
    score: 50
  },
];

let b1 = d3.bisector(d=>d.score).left;
let bIndex1 = b1(data4, 30);
console.log(bIndex1)

b1 = d3.bisector((a,x)=>a.score-x).left;
bIndex1 = b1(data4, 30); // x is 30(input)
console.log(bIndex1)


b1 = d3.bisector(d=>d.score).right;
bIndex1 = b1(data4, 30);
console.log(bIndex1)

b1 = d3.bisector((a,x)=>a.score-x).right;
bIndex1 = b1(data4, 30); // x is 30(input)
console.log(bIndex1)


b1 = d3.bisector(d=>d.score).center;
bIndex1 = b1(data4, 30);
console.log(bIndex1)

b1 = d3.bisector((a,x)=>a.score-x).center;
bIndex1 = b1(data4, 30); // x is 30(input)
console.log(bIndex1)


a = d3.ascending(23, 42)
console.log(a)
a = d3.ascending(23, 23)
console.log(a)
a = d3.ascending(23, 2)
console.log(a)

a = d3.descending(23, 42)
console.log(a)
a = d3.descending(23, 23)
console.log(a)
a = d3.descending(23, 2)
console.log(a)