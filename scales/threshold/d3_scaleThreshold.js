let ThresholdScale = d3.scaleThreshold()

console.log(ThresholdScale.domain()) // [0.5]
console.log(ThresholdScale.range()) // [0,1]
console.log(ThresholdScale(0.49))
console.log(ThresholdScale(0.5))

//string can be worked too
//domain 갯수 n range 갯수 n+1

ThresholdScale.domain([0,1]); // 1 ignored
ThresholdScale.range([0,1]);
console.log(ThresholdScale(0.49))
console.log(ThresholdScale(0.7))
console.log(ThresholdScale(-0.1))
console.log(ThresholdScale(0.5))

ThresholdScale.range([0.5])
console.log(ThresholdScale(1.49))
console.log(ThresholdScale(0.7))
console.log(ThresholdScale(-0.1))
console.log(ThresholdScale(0.15)) // always 0.5


ThresholdScale.domain([0.5]);
ThresholdScale.range([0,1,2]); // 2 ignored
console.log(ThresholdScale(1.49))
console.log(ThresholdScale(0.7))
console.log(ThresholdScale(-0.1))
console.log(ThresholdScale(0.15))

ThresholdScale.domain([0.5,1.5]);
ThresholdScale.range([0,1,2]);
console.log(ThresholdScale(1.49))
console.log(ThresholdScale(0.7))
console.log(ThresholdScale(-0.1))
console.log(ThresholdScale(2.15)) // always 0.5

ThresholdScale.domain(['F']);
console.log(ThresholdScale('G'))
console.log(ThresholdScale('A'))

console.log(ThresholdScale.invertExtent(1))

ThresholdScale.domain([0.5]);
ThresholdScale.range([0,1]);
console.log(ThresholdScale.invertExtent(0))
console.log(ThresholdScale.invertExtent(1))

// we only can use copy also.