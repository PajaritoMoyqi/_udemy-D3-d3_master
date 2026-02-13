const labelsFor = ['fname', 'lname', 'gender', 'male', 'female', 'nomention'];
const labels = d3.selectAll('label');
labels.filter((d,i,n)=>{
  const d3Label = d3.select(n[i]);
  d3Label.attr('for', labelsFor[i]);

})

d3.select('#fname')
  .property('type', 'text')
  .property('placeholder', 'John')
console.log(d3.select('#fname').property('placeholder'));

d3.select('#lname')
  .property('type', 'text')
  .property('placeholder', 'Mou')
console.log(d3.select('#lname').property('placeholder'));

d3.select('#submit')
  .property('type', 'submit')
  .property('value', 'submit')

const genderInput = d3.selectAll('div input');
genderInput.property('type', 'checkbox')
const genderValues = ['male', 'female', 'nomention'];
genderInput.property('value', (d,i,n)=>{
  return genderValues[i]
})

const noMention = d3.select('#nomention')
noMention.property('checked', 'true')

document.querySelector('#formsubmit')
  .addEventListener('submit', e=>{
    e.preventDefault();
    console.log(d3.select('#fname').property('value'))
    console.log(d3.select('#lname').property('value'))
    console.log(d3.select('#male').property('checked'))
    console.log(d3.select('#female').property('checked'))
    console.log(d3.select('#nomention').property('checked'))
  })