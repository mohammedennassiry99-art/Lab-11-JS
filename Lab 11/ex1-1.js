
const print = (x)=> {console.log(x)};

let compteur = 0;
function incrementerImpur() { compteur++; }
const a = function(){a++};
// Pure: prend une valeur, retourne une nouvelle valeur
const incrementerPur = x => x + 1;

// Tests
incrementerImpur();
console.log("compteur (impur):", compteur);
console.log("incrementerPur(5):", incrementerPur(5));

