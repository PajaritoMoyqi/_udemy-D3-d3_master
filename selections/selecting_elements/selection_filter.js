let allCircles = d3.selectAll('circle');
console.log(allCircles)
let allCirclesOdd = allCircles.filter(':nth-child(odd)');
console.log(allCirclesOdd)

let showingCircles = allCircles.filter('.show');
console.log(showingCircles)

let circlesFn = allCircles.filter((d,i,n)=>{
  console.log(d,i,n,n[i]);
  i%2==0 ? n[i].style.fill='orange' : n[i].style.fill='pink'
}) //returns nothing
console.log(circlesFn)