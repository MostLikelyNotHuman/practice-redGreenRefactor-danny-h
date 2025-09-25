

function vowelCounterShell(str) {

}

//simplest code to make the test pass, will assume a string has been passed in and automatically start looking through it
function vowelCounterSimple(str) {
    let vowelCount = 0;
    for (letter of str) {
        if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u') {
            vowelCount++;
        }
    }
    return vowelCount;
}

function vowelCounterRefactor(str) {
    if (typeof(str) === 'string') {
        testStr = str.toLowerCase();
        let vowelCount = 0;
        for (letter of testStr) {
            if (letter === 'a' || letter === 'e' || letter === 'i' || letter === 'o' || letter === 'u') {
                vowelCount++;
            }
        }
        return vowelCount;
    }
    else return 'Invalid input, please enter a word or letters';
}

console.log(vowelCounterRefactor('HIPPOPOTAMUS'));

module.exports = { vowelCounterShell, vowelCounterSimple, vowelCounterRefactor };