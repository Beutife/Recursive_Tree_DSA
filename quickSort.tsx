// function quickSort(array):
//     if array has 0 or 1 element:
//         return array  (already sorted)
    
//     choose a pivot
    
//     put all numbers smaller than pivot into "left" array
//     put all numbers bigger than pivot into "right" array
    
//     return quickSort(left) + pivot + quickSort(right)

class QuickSort{
    array: number[];

    constructor(array = this.array){
        this.array = array
    }

    quickSort(array){
              
      if (array.length <= 1){
        return array;
      }

      let pivot = array[array.length - 1];
      let left: number[] = [];
      let right: number[] = [];

      for(let i = 0; i < array.length-1; i++ ){
          

          if(array[i] > pivot ){
            right.push(array[i])
          }else{
            left.push(array[i])
          }
      } 
      return [...this.quickSort(left),pivot,...this.quickSort(right)]
    }
}

let sorter = new QuickSort([8,3,5,3,9,0,4,1]);
console.log(sorter.quickSort(sorter.array))

