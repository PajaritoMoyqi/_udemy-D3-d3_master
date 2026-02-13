

let identityScale = d3.scaleIdentity();

// domain이나 range가 바뀌면 나머지 한 쪽이 따라감.
// 나머지는 linearScale과 같음
// 몇 가지 helper method(rangeRound, clamp, interpolate)를 제공하지 않는다
