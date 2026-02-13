const rgbCodes = () => {
  return [Math.random()*255,Math.random()*255,Math.random()*255];
}
const selectElem = (el) => {
  document.querySelector('div#output').firstElementChild.innerText = `Pressed Button : ${el}`

  const [red, green, blue] = rgbCodes();
  let elems, circles, squares, rects;

  if(el==='select'){
    circles = d3.select('.circle');
    squares = d3.select('.square');
    rects = d3.select('.rect');
  }else{
    circles = d3.selectAll('.circle');
    squares = d3.selectAll('.square');
    rects = d3.selectAll('.rect');
  }

  elems = [circles, squares, rects];
  elems.forEach(v => {
    v.filter((d,i,n)=>{
      if(el==='filterOdd'){
        if(i%2===0){
          n[i].style.fill = `rgba(${red},${green},${blue},${(i+1)*0.25})`;
        }
      }else if(el==='filterEven'){
        if(i%2!==0){
          n[i].style.fill = `rgba(${red},${green},${blue},${(i+1)*0.25})`;
        }
      }else{
        n[i].style.fill = `rgba(${red},${green},${blue},${(i+1)*0.25})`;
      }
    })
  })
}

const btns = document.querySelector('.buttons')
  .addEventListener('click', (e)=>{
    const btnPressed = e.target.value;
    if(btnPressed===undefined) return;
    else {selectElem(btnPressed)}
  });
