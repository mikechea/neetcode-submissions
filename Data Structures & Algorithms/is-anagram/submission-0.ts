class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if(s.length !== t.length){
            return false
        }

        const letterCountMapS = new Map<string, number>();
        const letterCountMapT = new Map<string, number>();

        for(const letter of s.split('')){
            if(letterCountMapS.has(letter)){
                const count = letterCountMapS.get(letter) + 1
                letterCountMapS.set(letter, count)
            } else {
                letterCountMapS.set(letter, 1)
            }
        }

        for(const letter of t.split('')){
            if(letterCountMapT.has(letter)){
                const count = letterCountMapT.get(letter) + 1
                letterCountMapT.set(letter, count)
            } else {
                letterCountMapT.set(letter, 1)
            }
        }
        console.log(letterCountMapS, letterCountMapT)
        for(const letter of letterCountMapT.keys()){
            if(letterCountMapS.has(letter)){
                
                if(letterCountMapS.get(letter) !== letterCountMapT.get(letter)){
                    return false
                }
            } else {
                return false
            }
        }

        return true
    }

}
