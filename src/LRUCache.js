// O(1) LRU using Map + custom doubly-linked list
class Node { constructor(k,v){ this.k=k; this.v=v; this.prev=null; this.next=null; } }
export class LRUCache {
  constructor(capacity=3){
    if (capacity <= 0) throw new Error('capacity must be > 0');
    this.capacity = capacity;
    this.map = new Map();
    this.head = new Node(null,null); // dummy head
    this.tail = new Node(null,null); // dummy tail
    this.head.next = this.tail; this.tail.prev = this.head;
  }
  get(k){
    const n = this.map.get(k); if(!n) return undefined;
    this.#moveToFront(n); return n.v;
  }
  set(k,v){
    let n = this.map.get(k);
    if(n){ n.v=v; this.#moveToFront(n); return; }
    n = new Node(k,v); this.map.set(k,n); this.#insertAfter(this.head, n);
    if(this.map.size > this.capacity){
      const lru = this.tail.prev; this.#remove(lru); this.map.delete(lru.k);
    }
  }
  #insertAfter(node, newNode){
    newNode.next = node.next; newNode.prev = node;
    node.next.prev = newNode; node.next = newNode;
  }
  #remove(node){ node.prev.next = node.next; node.next.prev = node.prev; }
  #moveToFront(node){ this.#remove(node); this.#insertAfter(this.head, node); }
}
