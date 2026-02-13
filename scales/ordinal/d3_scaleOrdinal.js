let ordinalScale = d3.scaleOrdinal()

console.log(ordinalScale.domain())
console.log(ordinalScale.range()) // empty all

ordinalScale.domain([1,2])
console.log(ordinalScale(2)) // always undefined
ordinalScale.range(['M', 'F'])
console.log(ordinalScale(1))
console.log(ordinalScale(2))
console.log(ordinalScale(1.5))
console.log(ordinalScale(0))
console.log(ordinalScale(-1))
console.log(ordinalScale.domain()) // 내가 입력한 값을 알아서 도메인에 추가
console.log(ordinalScale.range())  // like M F M F M F ....

ordinalScale.domain()
ordinalScale.range([1,2])
console.log(ordinalScale(1))
console.log(ordinalScale(2))
console.log(ordinalScale(1.5))
console.log(ordinalScale(0))
console.log(ordinalScale(-1)) // 1,2,1,2,1
console.log(ordinalScale.domain())

ordinalScale.unknown('unknown') // 막 domain 생성하는 거 방지
console.log(ordinalScale(4))

// other helper scale can be used in here too.