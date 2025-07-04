function fibFunc(){
    let initial = 0;
    let next = 1;
    let count = 0;  
   
     const generateFibonacci = () => {
       while(count <= 18){
          let add = initial + next; 
          console.log(initial);
          initial = next;
          next = add; 
          count++;
       }
     }
     return generateFibonacci
}