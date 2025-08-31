export class MinHeap {
  constructor(){ this.a=[]; }
  size(){ return this.a.length; }
  peek(){ return this.a[0]; }
  push(x){
    const a=this.a; a.push(x); let i=a.length-1;
    while(i>0){
      const p=(i-1)>>1; if(a[p] <= a[i]) break;
      [a[p],a[i]] = [a[i],a[p]]; i=p;
    }
  }
  pop(){
    const a=this.a; if(a.length===0) return undefined;
    const top=a[0]; const last=a.pop(); if(a.length){ a[0]=last; this.#heapify(0); } return top;
  }
  #heapify(i){
    const a=this.a; const n=a.length;
    while(true){
      let l=i*2+1, r=i*2+2, s=i;
      if(l<n && a[l] < a[s]) s=l;
      if(r<n && a[r] < a[s]) s=r;
      if(s===i) break;
      [a[i],a[s]] = [a[s],a[i]]; i=s;
    }
  }
}
