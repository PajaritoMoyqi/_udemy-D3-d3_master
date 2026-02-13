let data1 = [75,50,100.25,25,150]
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
]

// need something iterable.

let x = d3.min(data1)
console.log(x)
let y = d3.min(data2, d=>d.score)
console.log(y)


x = d3.minIndex(data1)
console.log(x)
y = d3.minIndex(data2, d=>d.score)
console.log(y)


x = d3.max(data1)
console.log(x)
y = d3.max(data2, d=>d.score)
console.log(y)


x = d3.maxIndex(data1)
console.log(x)
y = d3.maxIndex(data2, d=>d.score)
console.log(y)


x = d3.extent(data1)
console.log(x)
y = d3.extent(data2, d=>d.score)
console.log(y)


x = d3.sum(data1)
console.log(x)
y = d3.sum(data2, d=>d.score)
console.log(y)


x = d3.mean(data1)
console.log(x)
y = d3.mean(data2, d=>d.score)
console.log(y)


x = d3.median(data1)
console.log(x)
y = d3.median(data2, d=>d.score)
console.log(y)


x = d3.cumsum(data1)
console.log(x)
y = d3.cumsum(data2, d=>d.score)
console.log(y)


x = d3.quantile(data1, .25)
console.log(x)
y = d3.quantile(data2, .6, d=>d.score)
console.log(y)

x = d3.variance(data1)
console.log(x)
y = d3.variance(data2, d=>d.score)
console.log(y)


x = d3.deviation(data1)
console.log(x)
y = d3.deviation(data2, d=>d.score)
console.log(y)


x = d3.fsum(data1)
console.log(x)
y = d3.fsum(data2, d=>d.score)
console.log(y)