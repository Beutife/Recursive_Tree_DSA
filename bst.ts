class BstNode{
    val: number;
    left: BstNode | null;
    right: BstNode | null;

    constructor(val: number, left:BstNode|null, right: BstNode|null){
         this.val = val
         this.left = left;
         this.right = right;
    }
}

class Bst {
    root: BstNode | null

    constructor() {
        this.root = null;
    }

    addNode(val: number){
       let head = this.root;
       let newNode = new BstNode(val, null, null);
    
       if(!head){
           this.root = newNode;
           return this.root;
       }

       while(head !== null){
        if(val > head.val){
            if(!head.right){
                head.right = newNode;
            }else{
                head = head.right;  
            }}
            else if(val < head.val){
            if(!head.left){
                head.left = newNode;
                return this.root;
            }else{
                head = head.left;   
            }   
            }else{
                return head; 
            }

    }

}

    searchNode(val: number): BstNode | null {
          let head = this.root;
            if (!head) {
                return null;
            }
            while(head){
                if(val > head.val){
                    head = head.right ;
                }else if(val < head.val){
                    head = head.left;
                }else{
                    return head;
                }

                }
            return null;
            }
    
//     deleteNode(val: number): BstNode | null {
//         let head = this.root;
//        if(head === null) {
//         return null;
//        }
//        if(head?.val = val){
//           if(head?.left === null && head?.right === null) {
//             this.root = null;
//             return null;
//           }else if(head?.left === null) {
//             this.root = head.right;
//         }else if(head?.right === null) {
//             this.root = head.left;
//        }

//     }

    inOrderTraversal(node: BstNode | null, result: number[] ): number[] {
         this.root = node;
        if(node === null) {
          return [];
        }else {
            this.inOrderTraversal(node.left, result);
            result.push(node.val);
            this.inOrderTraversal(node.right, result);
            return result;
        }
        
    }
//    inorderTraversal(node: BstNode | null, result: number[] = []): number[] {
//      if (root === null) {
//         return [...this.inorderTraversal(node.left, result), node.val, ...this.inorderTraversal(node.right, result)];
//      }
//    }
}


const newnodez = new Bst()

console.log(newnodez.addNode(7))
console.log(newnodez.addNode(8))        
console.log(newnodez.addNode(4))
console.log(newnodez.searchNode(8))
//newnode.addNode(3)
//newnode.addNode(9)