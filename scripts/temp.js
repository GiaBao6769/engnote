

let count = 0;
const wordList = 

[
{
    "word": "A",
    "meaning": ['m1', 'm2', 'm3']
},
{
    "word": "B",
    "meaning": ['m1', 'm2']
},
{
    "word": "Asdf",
    "meaning": ['m1', 'm3']
},
{
    "word": "AFD",
    "meaning": ['m2', 'm3']
},


];

function getWord(){
    return wordList[(count++) % wordList.length];
}



