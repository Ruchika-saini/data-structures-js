import { Stack } from './Stack.js';
import { Queue } from './Queue.js';
import { LinkedList } from './LinkedList.js';
import { BinarySearchTree } from './BinarySearchTree.js';
import { MinHeap } from './MinHeap.js';
import { Graph } from './Graph.js';
import { LRUCache } from './LRUCache.js';

const out = document.getElementById('out');
const select = document.getElementById('demo');
const runBtn = document.getElementById('run');

function log(...args){ const line = document.createElement('div'); line.textContent = args.map(a => typeof a==='object' ? JSON.stringify(a) : String(a)).join(' '); out.appendChild(line); }
function clearOut(){ out.innerHTML=''; }

const demos = {
  stack(){
    const s = new Stack(); s.push(1); s.push(2); log('peek:', s.peek()); log('pop:', s.pop()); log('pop:', s.pop()); log('isEmpty:', s.isEmpty());
  },
  queue(){
    const q = new Queue(); q.enqueue('a'); q.enqueue('b'); q.enqueue('c'); log('dequeue:', q.dequeue()); log('peek:', q.peek()); log('size:', q.size());
  },
  linkedlist(){
    const ll = new LinkedList(); ll.append(1).append(3).prepend(0).insertAt(2,2); log('list:', ll.toArray()); log('removeAt(1):', ll.removeAt(1)); log('list:', ll.toArray());
  },
  bst(){
    const t = new BinarySearchTree(); [5,3,8,1,4,7,9].forEach(x => t.insert(x)); log('inorder:', t.inorder()); log('contains 7:', t.contains(7)); log('contains 6:', t.contains(6));
  },
  minheap(){
    const h = new MinHeap(); [5,2,7,1,4].forEach(x => h.push(x)); log('peek:', h.peek()); log('pop:', h.pop()); log('pop:', h.pop()); log('size:', h.size());
  },
  graph(){
    const g = new Graph(); g.addEdge('A','B').addEdge('A','C').addEdge('B','D'); log('BFS A:', g.bfs('A')); log('DFS A:', g.dfs('A'));
  },
  lru(){
    const lru = new LRUCache(2); lru.set('x',1); lru.set('y',2); log('get x:', lru.get('x')); lru.set('z',3); log('get y (evicted):', lru.get('y')); log('get z:', lru.get('z'));
  }
};

runBtn.addEventListener('click', () => { clearOut(); const k = select.value; demos[k](); });

// run default
demos[select.value]();
