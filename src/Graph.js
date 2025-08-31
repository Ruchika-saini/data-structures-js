export class Graph {
  constructor(){ this.adj = new Map(); }
  addVertex(v){ if(!this.adj.has(v)) this.adj.set(v, new Set()); return this; }
  addEdge(u,v){ this.addVertex(u); this.addVertex(v); this.adj.get(u).add(v); this.adj.get(v).add(u); return this; }
  bfs(start){
    const seen=new Set([start]); const q=[start]; const order=[];
    while(q.length){
      const u=q.shift(); order.push(u);
      for(const v of this.adj.get(u) || []) if(!seen.has(v)){ seen.add(v); q.push(v); }
    }
    return order;
  }
  dfs(start){
    const seen=new Set(); const order=[];
    const go=(u)=>{ if(seen.has(u)) return; seen.add(u); order.push(u); for(const v of this.adj.get(u) || []) go(v); };
    go(start); return order;
  }
}
