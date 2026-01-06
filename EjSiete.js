let numberOne = 10;
let numberTwo = 20;

/*1.1 Crea una función que reciba dos números como parámetros
y que devuelva el mayor de ellos.*/

function getMaxNumber(numberOne , numberTwo) {
    if (numberOne > numberTwo) {
        return numberOne;
    } else {
        return numberTwo;
    }
}
console.log(getMaxNumber(numberOne, numberTwo));