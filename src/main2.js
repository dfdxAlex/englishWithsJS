import { daimentInfo } from './view/daimentInfo.js';
import { htmlOldQuestionsCntr } from './controllers/htmlOldQuestionsCntr.js';
import { AppController } from './controllers/AppController.js';

daimentInfo();
htmlOldQuestionsCntr();
        
window.addEventListener('load', () => {
    new AppController().init();
});
