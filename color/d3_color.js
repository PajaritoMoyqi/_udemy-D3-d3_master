let rect = d3.select('rect')

let c1 = d3.color('rgba(134,55,67,.3)')
console.log(c1)  // color obj
rect.style('fill', c1)

c1 = d3.color('rgb(14%,65%,7%)')
console.log(c1)  // color obj
rect.style('fill', c1)

c1 = d3.color('hsl(35,55%,43%)')
console.log(c1)  // color obj
rect.style('fill', c1)

c1 = d3.color('#FFEF2C')
console.log(c1)  // color obj
rect.style('fill', c1)

c1 = d3.color('salmon')
console.log(c1)  // color obj
rect.style('fill', c1)

c1.r = 34;
console.log(c1)
rect.style('fill', c1)

rect.style('fill', c1.brighter(4))
rect.style('fill', c1.darker(1.5))
console.log(c1.displayable())
console.log(c1.formatHex())
console.log(c1.formatHsl())
console.log(c1.formatRgb())
console.log(c1.toString())

c1 = d3.rgb('navy')
console.log(c1)
rect.style('fill', c1)

c1 = d3.hsl('#bbceda')
console.log(c1)
rect.style('fill', c1)

c1 = d3.lab(44, -8, 151)
console.log(c1)
rect.style('fill', c1)

c1 = d3.gray(29)
console.log(c1)
rect.style('fill', c1)

c1 = d3.hcl(54,54,54)
console.log(c1)
rect.style('fill', c1)

c1 = d3.lch(100,150,289)
console.log(c1)
rect.style('fill', c1)

c1 = d3.cubehelix(154,54,25)
console.log(c1)
rect.style('fill', c1)