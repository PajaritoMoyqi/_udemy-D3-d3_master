d3.selectAll('p')
  .datum((d,i,n)=>{
    return n[i].innerText;
  })

console.log(d3.selectAll('p'));

d3.selectAll('p')
  .datum((d,i,n)=>{
    return n[i].innerText;
  }).sort((a,b)=>b-a) //descending
    .sort((a,b)=>a-b) //ascending

let sortedC = d3.selectAll('circle')
  .datum((d,i,n)=>{
    return d3.select(n[i]).attr('r')
  }).sort((a,b)=>b-a) // only in html not in svg order
    .attr('cx', (d,i)=>{
      return 120+(i*8);
    })
console.log(sortedC);