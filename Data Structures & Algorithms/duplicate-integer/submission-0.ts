class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const dupMap = new Map<number, number>()
        let duplicate: boolean = false

        for(const num of nums){
            duplicate = dupMap.has(num)
            if(duplicate){
                break
            }
            dupMap.set(num, 1)
        }

        return duplicate
    }
}
