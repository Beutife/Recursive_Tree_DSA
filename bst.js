var BstNode = /** @class */ (function () {
    function BstNode(val, left, right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
    return BstNode;
}());
var Bst = /** @class */ (function () {
    function Bst() {
        this.root = null;
    }
    Bst.prototype.addNode = function (val) {
        var head = this.root;
        var newNode = new BstNode(val, null, null);
        if (!head) {
            this.root = newNode;
            return this.root;
        }
        while (head !== null) {
            if (val > head.val) {
                if (!head.right) {
                    head.right = newNode;
                }
                else {
                    head = head.right;
                }
            }
            else if (val < head.val) {
                if (!head.left) {
                    head.left = newNode;
                    return this.root;
                }
                else {
                    head = head.left;
                }
            }
            else {
                return head;
            }
        }
    };
    Bst.prototype.searchNode = function (val) {
        var head = this.root;
        if (!head) {
            return null;
        }
        while (head) {
            if (val > head.val) {
                head = head.right;
            }
            else if (val < head.val) {
                head = head.left;
            }
            else {
                return head;
            }
        }
        return null;
    };
    return Bst;
}());
var newnodez = new Bst();
console.log(newnodez.addNode(7));
console.log(newnodez.addNode(8));
console.log(newnodez.addNode(4));
console.log(newnodez.searchNode(8));
//newnode.addNode(3)
//newnode.addNode(9)
