const svg = d3.select('svg');

let text1 = d3.select('text')
  .text()
console.log(text1);

text1 = d3.select('text')
  .text('text 1')
console.log(text1);

text1.text(null);

let texts = d3.selectAll('text').text('D3 is Awesome')
console.log(texts);

texts.text((d,i,n)=>{
  return `this is a text on line ${i+1} wit index at n[${i}]`;
})