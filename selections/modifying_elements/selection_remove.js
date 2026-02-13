let circle = d3.select('circle');

let circleRemoved = circle.remove();
console.log(circleRemoved)

let rect = d3.select('rect');

let rectRemoved = rect.remove();

d3.select('svg').remove()