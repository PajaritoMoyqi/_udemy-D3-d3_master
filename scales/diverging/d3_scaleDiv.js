// 3 values in domain and range
// don't use range usally same to sequential becuase of interpolator

let divScale = d3.scaleDiverging()
console.log(divScale.domain())
console.log(divScale.range())
console.log(divScale.interpolator())

// extension of sequential scale.

divScale.domain([10,20,30])
  .interpolator()
console.log(divScale(20))

divScale.domain([10,20,30])
  .interpolator(d3.interpolateSpectral);
console.log(divScale(20))
