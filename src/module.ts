const name = '고양이';
export default { name };

const obj = {
  num: 100,
  sum: function(a,b) {
    console.log(a+b);
  },
  extract: function(a,b) {
    console.log(a-b);
  },
}

export { obj };