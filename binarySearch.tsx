class BinarySearch {
    array: number[];

    constructor(array: number[]) {
        this.array = array;
    }

    binarySearch(target: number): number {
        let low = 0;
        let high = this.array.length - 1;

        while (low <= high) {
            let mid = Math.floor((low + high) / 2);

            if (this.array[mid] === target) {
                return this.array[mid]; // Found target
            } else if (this.array[mid] < target) {
                low = mid + 1; // Search right side
            } else {
                high = mid - 1; //  Search left side
            }
        }

        return -1; //  Only return -1 after loop ends
    }
}

// Example
const searcher = new BinarySearch([2, 4, 7, 10, 14, 20]);
console.log(searcher.binarySearch(10)); 
console.log(searcher.binarySearch(5));  
