class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        if(s.length === 0) return 0
        // two pointers
            // one keeps beginning, one keeps later
            // there is current best and potential best
        // use Set to determine

        let l = 0
        let r = 0
        let pr = 0
        let pl = 0
        let currentIndex = 0
        let currentLetters: string = `${s[0]}`
        let longestSubstring: string = `${s[0]}`

        while(currentIndex < s.length - 1){
            // increment pr
            currentIndex += 1
            // check that letter is not in currentLetters
            if(currentLetters.indexOf(s[currentIndex]) >= 0){
                pl = currentLetters.indexOf(s[currentIndex]) + 1
                currentLetters = currentLetters.slice(pl)
            }

            currentLetters += s[currentIndex]
            if(currentLetters.length > longestSubstring.length){
                longestSubstring = currentLetters
            }
        }
        return longestSubstring.length
    }
}
