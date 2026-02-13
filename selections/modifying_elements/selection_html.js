// not supported to svg elems.
let h1 = d3.select('h1').html();
console.log(h1);

h1 = d3.select('h1').html('HTML')
console.log(d3.select('h1').html())

d3.select('div').html('<h3>THis is From D3</h3>')
d3.select('div').html(null) // remove
d3.select('div').html(()=>{
  let content = ''
  for(let i=0;i<5;i++){
    content+=`<p>Para with index: ${i}</p>`;
  }
  return content;
});