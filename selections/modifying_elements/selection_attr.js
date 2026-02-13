let svg1 = d3.select('svg');
console.log(svg1);

let svg1Width = svg1.attr('width');
console.log(svg1Width)
let svg1Class = svg1.attr('class');
console.log(svg1Class)

svg1.attr('class', 'circles')
svg1Class = svg1.attr('class');
console.log(svg1Class)

svg1.selectChildren().attr('class', 'myCircle')
svg1.selectChildren().attr('class', 'newCircle')
svg1.selectChildren().attr('class', 'myCircle')

svg1.selectChildren().attr('style', (d,i,n)=>{
  return `fill:rgb(${Math.random()*(253+i)},${Math.random()*(250+i)},${Math.random()*(250+i)})`
})