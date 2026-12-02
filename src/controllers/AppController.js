import { hundleHelpPrime } from '../view/hundleHelpPrime.js';
import { initEventForMenuStatistic } from '../view/forStatistic/initEventForMenuStatistic.js';
import { hundleUpdateBurgerOrWord } from './forInitEventListeners/hundleUpdateBurgerOrWord.js';
import { setBackground } from '../view/styles/bodyImages/setBackground.js';
import { setColorMenu } from '../view/styles/bodyImages/setColorMenu.js';
import { handleForSelectLangauge } from './forInitEventListeners/handleForSelectLangauge.js';
import { menuSettingView } from '../view/menuSettingView.js';
import { activationMenuSetting } from './activationMenuSetting.js';
import { DataSet } from '../services/data/DataSet.js';
import { nav } from '../view/nav.js';
import { MenuController } from './MenuController.js';
import { resetBottonError } from './resetBottonError.js';
import { htmlHelp } from '../view/htmlHelp.js';
import { SettingForProgram } from '../models/SettingForProgram.js';
import { BoobleUpController } from './BoobleUpController.js';
import { BoobleUpModel } from '../models/BoobleUpModel.js';
import { BoobleUpView } from '../view/boobleUp/BoobleUpView.js';
import { BoobleUpService } from '../services/BoobleUpService.js';
import { LanguageController } from './LanguageController.js';
import { DataOk } from '../services/data/DataOk.js';
import { Help } from '../view/Help.js';
import { StatisticModel } from '../models/StatisticModel.js';
import { StatisticController } from './StatisticController.js';
import { StatisticView } from '../view/StatisticView.js';
import { BonusBoxView } from '../view/boobleUp/BonusBoxView.js';
import { CheatService } from '../CheatService.js';
import { renderAppVersion } from '../view/renderAppVersion.js';
import { LevelDataModel } from '../models/LevelDataModel.js';
import { ButtonErrorController } from './ButtonErrorController.js';
import { daimentInfo } from '../view/daimentInfo.js';
import { htmlOldQuestionsCntr } from './htmlOldQuestionsCntr.js';
import { scrollingBackground } from '../view/styles/bodyImages/setBackground/scrollingBackground.js';
import { getRandomInt } from '../services/getRandomInt.js';

export class AppController {

    init() {
        // Здесь функции, которые должны отработать когда загрузится статическая страница
            const levelDataModel = new LevelDataModel(localStorage.getItem('level'));
            htmlHelp();
            nav();
            const menuC = new MenuController({level:DataOk.level.int});
            menuC.init();

            // накинуть фон при старте программы
            setBackground();

            // запустить процесс смещения картинки фона
            scrollingBackground(getRandomInt(1,5));

            daimentInfo();

            htmlOldQuestionsCntr();

            // объект работает с фиксированием ошибок
            const buttonErrorController = new ButtonErrorController({levelDataModel});

            const languageController = new LanguageController();

            // Сброс состояния кнопки 'Сообщить об ошибке'
            resetBottonError(languageController);

            // После рендеринга накинуть событие для изменения фона на группы менюшек.
            // Группы берутся из классов MenuRight и потомков
            document.getElementById('pullItem1').addEventListener('click', setBackground);
            document.getElementById('pullItem2').addEventListener('click', setBackground);
            document.getElementById('pullItem6').addEventListener('click', setBackground);
            document.getElementById('pullItem7').addEventListener('click', setBackground);
            document.getElementById('pullItem8').addEventListener('click', setBackground);

            // C Цветом текста и фона работаем для менюшек
            setColorMenu();

            // Накидывает обработчик события для изменения языка
            handleForSelectLangauge();

            // обработчил для клика по одному из вариантов выбора теста 
            // присвоив свойство true принудительно обновляет вопрос
            document.getElementById('dropdownMenuburger').onclick = () => {
                DataSet.resetQuestion = true;
                // console.log('Выбор теста 1');
            }
            document.getElementById('dropdownMenuburger2').onclick = () => {
                DataSet.resetQuestion = true;
                // console.log('Выбор теста 24');
            }
            document.getElementById('dropdownMenuburger3').onclick = () => {
                DataSet.resetQuestion = true;
                // console.log('Выбор теста 41');
            }
            document.getElementById('dropdownMenutext').onclick = () => {
                DataSet.resetQuestion = true;
                // console.log('cnok');
            }

            // принудительное изменение тестового вопосса при первом пуске или обновлении
            // срабатывает один раз.
            DataSet.resetQuestion = true;

            // нарисовать невидимое меню Сеттинг
            menuSettingView();
            // спрятать все ненужные блоки и показать меню Настроек
            document.querySelector('#setting').onclick = activationMenuSetting;

            // инициализация переменных, хранящихся в классе данных
            SettingForProgram.initializeToProperty();

            // функция отслеживает инфу по ответам и запускает процесс
            // всплытия кристала, шапки или черепа

            const boobleUpModel = new BoobleUpModel({ forBooble: SettingForProgram.forBooble});
            const boobleUpService = new BoobleUpService({forBooble: SettingForProgram.forBooble});
            const boobleUpView = new BoobleUpView({languageController, SettingForProgram});
            const bonusBoxView = new BonusBoxView({languageController});

            const statisticView = new StatisticView();
            const statisticModel = new StatisticModel({ forBooble: SettingForProgram.forBooble});
            const statisticController = new StatisticController({   statisticModel, 
                                                                    statisticView,
                                                                    languageController,
                                                                    boobleUpService
                                                                });
            statisticController.init();

            const boobleUpController = new BoobleUpController({ forBooble: SettingForProgram.forBooble, 
                                                                boobleUpModel, 
                                                                boobleUpView, 
                                                                boobleUpService,
                                                                DataOk,
                                                                Help,
                                                                statisticModel,
                                                                statisticController,
                                                                bonusBoxView
                                                                });
            boobleUpController.init();


            const cheatService = new CheatService();
            cheatService.init();

            renderAppVersion(SettingForProgram.APP_VERSION);
            

        // интервал проверяет все элементы и накладывает на них обработчики событий.
        // если за один проход удалось зарегить все обработчики, то выходим
        const id = setInterval(()=>{
            let test = true;

            // Событие клик для показа инфы про алмазы
            // если функция сделает всё что должна, то вернет true
            if (!hundleHelpPrime()) test = false;

            // функция находит кнопки меню Статистики и заполняет их содержимым
            // если не удалось найти все кнопки то вернет false
            if (!initEventForMenuStatistic()) test = false;

            // Если не удалось менюшке Burger или Word - выбор теста или учить слова, добавить событие обновления 
            // статистики то вернуть false statistic
            if (!hundleUpdateBurgerOrWord('burger')) test = false;
            if (!hundleUpdateBurgerOrWord('burger2')) test = false;
            if (!hundleUpdateBurgerOrWord('burger3')) test = false;
            if (!hundleUpdateBurgerOrWord('word')) test = false;
            if (!hundleUpdateBurgerOrWord('text')) test = false;
            if (!hundleUpdateBurgerOrWord('statistic')) test = false;

            if (test) {
                console.log('Все элементы получили свои события');
                clearInterval(id);}
        },300);

        // Делегирование кликов в меню.
        document.getElementById('nav').addEventListener('click', (event) => {
            // Если нажата любая из кнопок выбора конкретного теста
            if (event.target.id.includes('level')) {
                // запустить сканирование первого вопросса для дальнейшей работы системы
                buttonErrorController.prepareErrorData();
                // первый запуск, сразу карта улетает в старое состояние, для первого 
                // использования, если это будет нужно уже другим объектом
                buttonErrorController.syncState();
                // проверить есть ли ошибки
                buttonErrorController.renderButtonErrorForDinamicMenu();
                // console.log();
            }
            
        });

        

    }
}




// // инициализация переменных, хранящихся в классе данных

// Что можно узнать из локального хранилища localStorage.getItem
// nameArrayDb - имя массива, который используется в текущем тесте
// level - номер текущего уровня - теста.
// randomEl - индекс текущего вопросса из массива.
// EnglishWithJs_lang - выбранный язык ru, en, pl, eu
// 'intTranslate_'+level - число заказанных подсказок на каждом уровне
// 'user_select' - информация о том, какой режим теста выбран
// 'indexMax' - число кнопок, которое получилось при разбитии предложения на отдельные слова

// sk_a0c451bdcbb8b32e659dca5f6fd1b3d5ff33e432e4d57b34


