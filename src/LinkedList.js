class Node { constructor(value, next=null) { this.value = value; this.next = next; } }
export class LinkedList {
  constructor() { this.head = null; this.length = 0; }
  append(value) {
    const n = new Node(value);
    if (!this.head) this.head = n;
    else { let cur = this.head; while (cur.next) cur = cur.next; cur.next = n; }
    this.length++; return this;
  }
  prepend(value) { this.head = new Node(value, this.head); this.length++; return this; }
  insertAt(index, value) {
    if (index < 0 || index > this.length) throw new RangeError('index out of range');
    if (index === 0) return this.prepend(value);
    let prev = this.head; for (let i=0;i<index-1;i++) prev = prev.next;
    prev.next = new Node(value, prev.next); this.length++; return this;
  }
  removeAt(index) {
    if (index < 0 || index >= this.length) throw new RangeError('index out of range');
    let removed;
    if (index === 0) { removed = this.head; this.head = this.head.next; }
    else { let prev = this.head; for (let i=0;i<index-1;i++) prev = prev.next; removed = prev.next; prev.next = removed.next; }
    this.length--; return removed.value;
  }
  *[Symbol.iterator]() { let cur = this.head; while (cur) { yield cur.value; cur = cur.next; } }
  toArray() { return [...this]; }
}
