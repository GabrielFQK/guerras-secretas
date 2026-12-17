// Configuração do site. Preencha os campos entre aspas e salve.
window.APP_CONFIG = {
  // 1) Cole aqui o objeto firebaseConfig que o Firebase mostra (Configurações do projeto > Seus apps > Web)
  firebase: {
    apiKey: "AIzaSyCSMRa-cAGlsNyd199YsVBZ40wkJF5TZik",
    authDomain: "guerras-secretas.firebaseapp.com",
    projectId: "guerras-secretas",
    storageBucket: "guerras-secretas.firebasestorage.app",
    messagingSenderId: "590387347639",
    appId: "1:590387347639:web:962cbb44a3467449bacd32"
  },
  // 2) Os dois leitores: o nome que aparece no site e o e-mail de login (o mesmo cadastrado no Firebase)
  readers: {
    r1: { name: "Gab", email: "gabrielfqk@gmail.com" },      // azul
    r2: { name: "Anna", email: "anna.gunthen@gmail.com" }  // rosa
  }
};
