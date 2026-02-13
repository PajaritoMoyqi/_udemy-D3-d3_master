let svg1 = d3.select('#svg1');
let text1 = svg1.insert('text').text('Inserted without 2nd param')
  .attr('x', '5').attr('y', '40');
let text2 = svg1.insert('text', 'text').text('Inserted with 2nd param')
  .attr('x', '5').attr('y', '20');
let text3 = svg1.insert('text').text('Inserted without 2nd param again')
  .attr('x', '5').attr('y', '60');

let svg2 = d3.select('#svg2');

for (let i=0;i<2;i++){
  svg2.insert(()=>{
    return document.createElementNS('http://www.w3.org/2000/svg', 'text');
  }, (d,idx,n)=>{
    console.log(n[idx].firstElementChild) // null now.
    return n[idx].firstElementChild;
  }).text(`${i}`)
    .attr('x', '5').attr('y', `${i*20+20}`)
}