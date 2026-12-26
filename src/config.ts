export const identity = {
 name: 'Francesco Custureri', role: 'AI Lead',
 tagline: 'Intelligenza artificiale, sovranità tecnologica e sicurezza. Il mio lavoro e le mie riflessioni sul rapporto tra innovazione, società e democrazia.',
 intro: 'Come AI Lead, progetto sistemi di intelligenza artificiale e guido i team che li sviluppano.',
 bio: 'Sono laureato in Ingegneria Biomedica e coltivo una curiosità che va oltre la dimensione tecnica dell’innovazione. Mi interessa comprendere come le nuove tecnologie plasmino la società, influenzino le nostre libertà e ridefiniscano gli equilibri democratici e geopolitici.',
 linkedin: 'https://www.linkedin.com/in/francesco-custureri-6307b9124/',
 github: '', email: '', cvFile: ''
};
export const base = import.meta.env.BASE_URL;
export const pathTo = (path = '') => `${base}${path.replace(/^\//, '')}`;
