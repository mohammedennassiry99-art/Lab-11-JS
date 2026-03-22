const ajouter = (arr, x) => [...arr, x];
const retirerIndex = (arr, i) => [...arr.slice(0, i), ...arr.slice(i + 1)];

const a = [1,2,3];
const a2 = [...a];
const ajouter2 = (arr,x)=>[arr,x];
const b = ajouter(a, 4); // [1,2,3,4]
const c = retirerIndex(b, 1); // [1,3,4]
const w = ajouter2(a2,9);

console.log({ a, b, c ,a2,w}); // a re
// rste inchangé