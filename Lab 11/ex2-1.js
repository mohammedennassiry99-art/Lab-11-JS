const nums = [1, 2, 3, 4, 5, 6];
const students = [
    {name:'mohammed',note:19},
    {name:'farid',note:18},
    {name:'karim',note:16},
    {name:'ennassiry',note:18},
    {name:'rida',note:15},
    
]


const premierPair = nums.find(n => n % 2 === 0);
const aSup5 = nums.some(n => n > 5);
const tousPositifs = nums.every(n => n > 0);
console.log({ premierPair, aSup5, tousPositifs });
// const carres = nums.map(n => n * n);
// const pairs = nums.filter(n => n % 2 === 0);
// const somme = nums.reduce((acc, n) => acc + n, 0);
// console.log({ carres, pairs, somme });

// const sum = students.reduce((acc,n)=>n.note+acc,0)
// console.log('moyenne: ',sum/students.length)

