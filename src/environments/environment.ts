// environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8089/examen',
  auth: {
    signin: '/auth/signin',   // Pas besoin de répéter l'URL complète
    signup: '/auth/signup',
  },
};