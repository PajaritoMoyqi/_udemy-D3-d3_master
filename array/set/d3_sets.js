let output = d3.difference([0,1,2],[1]) // gives only unique values
console.log(output)
output = d3.difference([0,1,2],[1],[0])
console.log(output)

output = d3.union([1,3,5],[0,2,4,1]) // 합쳐부려 유니크 밸류만
console.log(output)

output = d3.intersection([1,3,5],[0,2,4,1]) // just common values
console.log(output)

output = d3.superset([0,1,2],[1])  // 집합
console.log(output)
output = d3.superset([0,1,2],[1,4])
console.log(output)
output = d3.subset([0,1,2],[6,5]) // 집합
console.log(output)
output = d3.subset([0,1,2],[0,1,2,3])
console.log(output)

output = d3.disjoint([0,1,2],[1,5]) // common value 안가지고 있냐
console.log(output)
output = d3.disjoint([0,1,2],[4,5]) // common value 안가지고 있냐
console.log(output)