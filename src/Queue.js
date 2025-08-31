/** Queue implemented with two stacks (amortized O(1)) */
export class Queue {
  #in = []; #out = [];
  enqueue(x) { this.#in.push(x); }
  dequeue() {
    if (!this.#out.length) while (this.#in.length) this.#out.push(this.#in.pop());
    return this.#out.pop();
  }
  peek() {
    if (!this.#out.length) while (this.#in.length) this.#out.push(this.#in.pop());
    return this.#out[this.#out.length - 1];
  }
  isEmpty() { return !this.#in.length && !this.#out.length; }
  size() { return this.#in.length + this.#out.length; }
}
