import { AppController } from './controllers/AppController.js';

window.addEventListener('load', () => {
    new AppController().init();
});
