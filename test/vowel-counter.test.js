const vowelCounter = require('../vowel-counter.js');


//basic failing test: count a number of vowels in a word, will fail because the function has no functionality
//output for the given word 'hippopotamus' should be 5
//starting with a simple failing test helps define what the most basic version of the function should look like
//and encourages simpler, more modular code
test('failing test for the countVowels function', () => {
    expect(vowelCounter.vowelCounterShell('hippopotamus')).toEqual(5);
});

// prioritizing functionality over optimization here lets us focus
// on the base function first, before worrying about handling errors,
// invalid input, etc
test('passing test for the most basic function', () => {
    expect(vowelCounter.vowelCounterSimple('hippopotamus')).toEqual(5);
});

describe('more detailed tests', () => {
    test('test to ensure it can handle strings with both uppercase and lowercase letters', () => {
        expect(vowelCounter.vowelCounterRefactor('hippopotamus')).toEqual(5);
        expect(vowelCounter.vowelCounterRefactor('HIPPOPOTAMUS')).toEqual(5);
    }) 
    test('ensures the function returns an error when passed something other than a string to avoid potential issues', () => {
        expect(vowelCounter.vowelCounterRefactor(35)).toEqual('Invalid input, please enter a word or letters');
        expect(vowelCounter.vowelCounterRefactor()).toEqual('Invalid input, please enter a word or letters');
    })
    test('ensures the function still works when passed an empty string or string with no vowels', () => {
        expect(vowelCounter.vowelCounterRefactor('')).toEqual(0);
        expect(vowelCounter.vowelCounterRefactor('dflkjhg')).toEqual(0);
    })
});
