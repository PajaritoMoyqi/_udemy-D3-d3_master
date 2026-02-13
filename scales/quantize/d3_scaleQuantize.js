let quantizeScale = d3.scaleQuantize();

console.log(quantizeScale.domain())
console.log(quantizeScale.range())
console.log(quantizeScale(0.3))
console.log(quantizeScale(0.5))
console.log(quantizeScale(0.7))
console.log(quantizeScale(-1))

quantizeScale.domain([1,5,10]) // only two needed
console.log(quantizeScale.domain())
console.log(quantizeScale(3))

quantizeScale.range([10,20,30])
console.log(quantizeScale.range()) // but it works
console.log(quantizeScale(1))
console.log(quantizeScale(3))
console.log(quantizeScale(3.9))

quantizeScale.invertExtent(20);
console.log(quantizeScale.invertExtent(20)) // let us know 범위

console.log(quantizeScale.thresholds()); // show thresholds(분기점)
quantizeScale.range([10,20,30,50]);
console.log(quantizeScale.thresholds());