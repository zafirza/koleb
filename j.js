const draw = (ctx, p, color) => {
  ctx.clearRect(0, 0, 120, 120);
  [[0, Math.PI*2, '#444a67', {}], [-Math.PI/2, -Math.PI/2+(2*Math.PI*p)/100, color, {lineCap:'round', shadowColor:color, shadowBlur:10}]]
    .forEach(([s, e, c, extra]) => {
      ctx.beginPath(); ctx.arc(60,60,50,s,e);
      Object.assign(ctx, {strokeStyle:c, lineWidth:10, ...extra}); ctx.stroke();
    });
};

class C {
  constructor(el, name, pct, color='#33ccff') {
    const [cv, lb, pl] = ['canvas','div','div'].map(t => document.createElement(t));
    Object.assign(cv, {width:120, height:120});
    Object.assign(lb, {className:'skill-label', innerText:name});
    pl.className = 'skill-percent';
    el.append(cv, lb, pl);
    Object.assign(this, {ctx:cv.getContext('2d'), pct, color, cur:0, pl});
    this.animate();
  }
  animate() {
    this.cur < this.pct
      ? (draw(this.ctx, ++this.cur, this.color), this.pl.innerText=`${this.cur}%`, requestAnimationFrame(this.animate.bind(this)))
      : draw(this.ctx, this.pct, this.color);
  }
}

document.addEventListener('DOMContentLoaded', () =>
  document.querySelectorAll('.skill-section .skill').forEach(d =>
    new C(d, d.dataset.skill, +d.dataset.percent)
  )
);