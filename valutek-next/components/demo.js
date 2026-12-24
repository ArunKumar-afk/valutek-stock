export const openDemo = () => document.getElementById('demoModal').classList.add('active');
export const closeDemo = () => document.getElementById('demoModal').classList.remove('active');
export const openDemoPrevent = (e) => { e.preventDefault(); openDemo(); };
export const goProduct = () => { window.location.href = '/product'; };
