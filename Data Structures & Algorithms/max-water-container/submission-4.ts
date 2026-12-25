class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        // keep track of 2 largest y bars and area with two pointers
        // active pointer that moves should be the lower one
        let leftIndex = 0
        let rightIndex = heights.length - 1
        let res = 0
        
        while(leftIndex < rightIndex){
            const area = this.findArea(leftIndex, rightIndex, heights)
            res = Math.max(res, area)
            if(heights[leftIndex] <= heights[rightIndex]){
                leftIndex++
            } else {
                rightIndex--
            }
        }

        return res
    }

    findArea(leftIndex: number, rightIndex: number, heights: number[]): number {
        const lesserHeight = Math.min(heights[leftIndex], heights[rightIndex])

        return lesserHeight * (rightIndex - leftIndex)
    }

}
