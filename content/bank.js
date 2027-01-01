/* Khung chứa nội dung. Muốn thêm nước mới: tạo file content/xx.js gọi WQ.country({...}) rồi thêm vào index.html và sw.js, sau đó chạy: node check.js */
window.WQ = (() => {
  const C = {}, SK = { cloud: 'Observation', pick: 'Observation', flag: 'Memory', memo: 'Memory', pin: 'Geography', route: 'Logic', match: 'Memory', order: 'History', cook: 'Food', spot: 'Culture', where: 'Deduction' };
  const CH = ['LM', 'GE', 'CU', 'FO', 'HI', 'MY'];
  return {
    C, CH, CORE: ['LM', 'GE', 'CU', 'FO'],
    country(o) { C[o.id] = o; CH.forEach(h => o.ch[h].forEach((x, i) => { x.id = `${o.id}_${h}_${String(i + 1).padStart(2, '0')}`; x.cc = o.id; x.ch = h; x.sk = x.sk || SK[x.type]; x.xp = 100; })); },
    all: () => Object.values(C).flatMap(c => CH.flatMap(h => c.ch[h]))
  };
})();
