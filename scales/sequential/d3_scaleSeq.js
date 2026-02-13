let seqScale = d3.scaleSequential()

console.log(seqScale.domain())
console.log(seqScale.range())
console.log(seqScale.interpolator())

seqScale.domain([1,10])
seqScale.range([11,20])
seqScale.interpolator(d3.interpolateRainbow)
console.log(seqScale.interpolator())
console.log(seqScale.range())

// interpolate and invert can't be used (for helper methods)
// domain value is two and range value is two 일 때 쓴대