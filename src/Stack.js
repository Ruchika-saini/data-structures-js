/** Stack (LIFO) */
export class Stack {
  #a = [];
  push(x) { this.#a.push(x); }
  pop() { return this.#a.pop(); }
  peek() { return this.#a[this.#a.length - 1]; }
  isEmpty() { return this.#a.length === 0; }
  size() { return this.#a.length; }
}
