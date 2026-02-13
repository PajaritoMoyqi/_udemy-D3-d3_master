// returns elements that no has data

let allC = d3.selectAll('circle')

let dataArr = [15,15,15];

allC = allC.data(dataArr);
console.log(allC) // see _exit & _group (정상)

allC.exit()
  .remove();