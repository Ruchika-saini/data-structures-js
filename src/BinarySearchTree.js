class Node { constructor(value){ this.value=value; this.left=null; this.right=null; } }
export class BinarySearchTree {
  constructor(){ this.root=null; }
  insert(value){
    const n = new Node(value);
    if(!this.root){ this.root=n; return this; }
    let cur = this.root;
    while(true){
      if(value === cur.value) return this;
      if(value < cur.value){
        if(!cur.left){ cur.left = n; return this; }
        cur = cur.left;
      } else {
        if(!cur.right){ cur.right = n; return this; }
        cur = cur.right;
      }
    }
  }
  contains(value){
    let cur = this.root;
    while(cur){
      if(value === cur.value) return true;
      cur = value < cur.value ? cur.left : cur.right;
    }
    return false;
  }
  inorder(){
    const out=[]; const dfs=(n)=>{ if(!n) return; dfs(n.left); out.push(n.value); dfs(n.right); };
    dfs(this.root); return out;
  }
}
