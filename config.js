// Настройки «Кино на двоих».
// 1) tmdbKey — ключ TMDB (API Key или API Read Access Token) с https://www.themoviedb.org/settings/api
// 2) firebase — объект firebaseConfig из настроек проекта Firebase (Project settings → Your apps → Web).
//    Если firebase оставить null, приложение работает только на одном устройстве (без синхронизации).
window.CONFIG = {
  tmdbKey: 'ebebc2f51763a487ca9afa3e86e83c40',
  firebase: {
    apiKey: 'AIzaSyCJlb4rbD2wBmE5PjR_kWNxHnzAv_kQrhM',
    authDomain: 'movie-matching-640e9.firebaseapp.com',
    projectId: 'movie-matching-640e9',
    storageBucket: 'movie-matching-640e9.firebasestorage.app',
    messagingSenderId: '92312278562',
    appId: '1:92312278562:web:05b1dc97dbcfc2024a5c7b'
  },
};
