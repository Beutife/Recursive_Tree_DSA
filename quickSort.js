// function quickSort(array):
//     if array has 0 or 1 element:
//         return array  (already sorted)
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
//     choose a pivot
//     put all numbers smaller than pivot into "left" array
//     put all numbers bigger than pivot into "right" array
//     return quickSort(left) + pivot + quickSort(right)
var QuickSort = /** @class */ (function () {
    function QuickSort(array) {
        if (array === void 0) { array = this.array; }
        this.array = array;
    }
    QuickSort.prototype.quickSort = function (array) {
        if (array.length <= 1) {
            return array;
        }
        var pivot = array[array.length - 1];
        var left = [];
        var right = [];
        for (var i = 0; i < array.length - 1; i++) {
            if (array[i] > pivot) {
                right.push(array[i]);
            }
            else {
                left.push(array[i]);
            }
        }
        return __spreadArray(__spreadArray(__spreadArray([], this.quickSort(left), true), [pivot], false), this.quickSort(right), true);
    };
    return QuickSort;
}());
var sorter = new QuickSort([8, 3, 5, 3, 9, 0, 4, 1]);
console.log(sorter.quickSort(sorter.array));
