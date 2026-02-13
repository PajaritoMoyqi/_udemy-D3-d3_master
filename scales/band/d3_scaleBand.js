let bandScale = d3.scaleBand()

console.log(bandScale.domain()) // empty
console.log(bandScale.range()) // [0,1]

console.log(bandScale(0))

bandScale.domain([0,1])
console.log(bandScale(-1))
console.log(bandScale(0))
console.log(bandScale(1))
console.log(bandScale(2)) // 없는 건 undefined
// 0-0.5 band and 0.5-1 band

console.log(bandScale.bandwidth())
console.log(bandScale.step())
//these two differs when inner padding and/or output padding set.


bandScale.range([0,2])
console.log(bandScale(-1))
console.log(bandScale(0))
console.log(bandScale(0.5))
console.log(bandScale(1))
console.log(bandScale(2))
console.log(bandScale.bandwidth())
console.log(bandScale.step())

bandScale.paddingInner(.1) // 최대 1; proportion of range
console.log(bandScale.paddingInner())
console.log(bandScale(0))
console.log(bandScale(1))
console.log(bandScale.bandwidth())
console.log(bandScale.step())

// step = innerpadding + bandwidth 여야 하지만 
// 실제로는 innerpadding*step을 통해 innerpadding을 만들고
// 그러므로 innerpadding*step+bandwidth = step이 된다
// 아이고 복잡해
// 그러므로 innerpadding*step+2*bandwidth = range

bandScale.paddingOuter(.1)
console.log(bandScale.paddingOuter())
console.log(bandScale(0))
console.log(bandScale(1))
console.log(bandScale.bandwidth())
console.log(bandScale.step())

// 위의 원리가 Outer Padding에도 적용된다.

bandScale.padding(.2) // 한꺼번에 두 패딩 다 설치
console.log(bandScale.padding())

bandScale.align(.1) // how the outer padding distributed in range
// 0.5 - 균형
console.log(bandScale.align())

// align and padding are between 0 and 1

// rangeRound and copy are the only things we can use here.