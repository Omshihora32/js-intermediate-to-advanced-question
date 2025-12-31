// Write a function that checks whether two strings are anagrams of each other.
function check_anagrams(st1, st2) {
    let flag = 0;
    for (let i = 0; i < st1.length; i++) {
        flag = 0;
        for (let j = 0; j < st2.length; j++) {
            if (st1[i].toLowerCase() === st2[j].toLowerCase()) {
                flag = 1;
                console.log(`${st1[i]} is matched`);
            }
        }
        if(flag == 0)
        {
            return false;
        } 
    }
    if(flag == 1) return true;
}
let st1 = "Angle";
let st2 = "Angdl";
console.log(check_anagrams(st1, st2));