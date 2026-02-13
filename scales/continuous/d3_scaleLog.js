let logScale = d3.scaleLog().base(5);
// domain과 함께 설정해줘야 제대로 작동한다!!!

console.log(logScale.domain())
console.log(logScale.range())