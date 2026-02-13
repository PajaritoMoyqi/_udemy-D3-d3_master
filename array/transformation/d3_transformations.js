let data1 = [45,35,25]
let data2 = [
  {
    name: 'Jill',
    score: 40
  },
  {
    name: 'Jane',
    score: 20
  },
  {
    name: 'Jack',
    score: 50
  },
]

let groupOutput = d3.group(data1, d=>d);
console.log(groupOutput)
groupOutput = d3.group(data2, d=>d.name);
console.log(groupOutput)  //map

groupOutput = d3.groups(data2, d=>d.name);
console.log(groupOutput) //array

groupOutput = d3.index(data2, d=>d.score);
console.log(groupOutput)
groupOutput = d3.index(data2, d=>d.name);
console.log(groupOutput) // if key is not unique throws error
// for example same name etc

groupOutput = d3.indexes(data2, d=>d.score);
console.log(groupOutput) // array

groupOutput = d3.rollup(data2, v=>v.length, d=>d.score); // key: 세번째, value: 두번째
console.log(groupOutput)
groupOutput = d3.rollups(data2, v=>v.length, d=>d.score); // key: 세번째, value: 두번째
console.log(groupOutput)

groupOutput = d3.count(data2, d=>d.score);
console.log(groupOutput)

groupOutput = d3.cross([1,2], [3,4]); // 섞어주마!
console.log(groupOutput)
groupOutput = d3.cross([1,2], [3,4], (a,b)=>a+b);
console.log(groupOutput)

groupOutput = d3.merge([[2,3],[4]]); //iterable 안에 iterable이 있어야 함
console.log(groupOutput)

groupOutput = d3.pairs([1,2,3,4]); // 짝지어줌
console.log(groupOutput)
groupOutput = d3.pairs([1,2,3,4], (a,b)=>a+b);
console.log(groupOutput)

groupOutput = d3.permute(['a','b','c'], [1,2,0]); // 뒤에 오는 애로 인덱스 삼아서 정렬
console.log(groupOutput)
groupOutput = d3.shuffle([2,5,8,3]); // shuffling~
console.log(groupOutput)
groupOutput = d3.shuffle([2,5,8,3], 1, 3);
console.log(groupOutput)

groupOutput = d3.ticks(1, 10, 4); // start, stop, count
console.log(groupOutput)
groupOutput = d3.ticks(1.0234, 10.112, 4); // nice rounded
console.log(groupOutput)

groupOutput = d3.tickStep(1, 10, 4); // start, stop, count
console.log(groupOutput)
groupOutput = d3.tickStep(1.0234, 10.112, 4); // nice rounded
console.log(groupOutput)

groupOutput = d3.tickIncrement(1, 10, 4); // start, stop, count
console.log(groupOutput)
groupOutput = d3.tickIncrement(9, 1, 4); // should increment
console.log(groupOutput)

groupOutput = d3.nice(1.0324, 9.995, 4); // start, stop, count
console.log(groupOutput)
groupOutput = d3.nice(1.0324, 9.995, 8); // start, stop, count
console.log(groupOutput)

groupOutput = d3.range(1,8,2);  // start, stop, step
console.log(groupOutput)

groupOutput = d3.zip([1,2,3],[4,5,6]);  // 서로 연결해드립니다.
console.log(groupOutput)
groupOutput = d3.zip([1,2,3],[4,5]); // 둘만 해준다잉
console.log(groupOutput)

groupOutput = d3.transpose([[1,2,3]]);
console.log(groupOutput)
groupOutput = d3.transpose([[1,2,3], [4,5,6]]);
console.log(groupOutput)
