export default defineNuxtConfig({
  devtools: { enabled: false },
  nitro: {
    devProxy: Object.fromEntries(
      ['/api', '/login', '/callback', '/mobile'].map((path) => [
        path,
        { target: 'http://127.0.0.1:3001' + path, changeOrigin: false },
      ])
    ),
  },
  css: ['~/../public/style.css'],
});
