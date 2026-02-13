let quantileScale = d3.scaleQuantile()

console.log(quantileScale.domain()) // []
console.log(quantileScale.range()) // []

quantileScale.domain([0,100])
quantileScale.range([1,2,4])
console.log(quantileScale.quantiles()) // 분위수

quantileScale.domain([10,25,50,100])
quantileScale.range(['fail', 'pass', 'can do better', 'well done'])
console.log(quantileScale.quantiles())
console.log(quantileScale(49))

quantileScale.range(['fail', 'pass'])
console.log(quantileScale.quantiles())
console.log(quantileScale(37))

console.log(quantileScale.invertExtent('pass'))

// only helper method works is copy method.