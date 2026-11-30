import { extendForArray } from '../extendForArray.js';
import { extendForArray2 } from '../extendForArray2.js';
import { extending } from './extend/extending.js';

const unit41 = [
[
    "Yes, it is perfect.",
    "It's a beautiful day, isn't it?",
    "It's a beautiful day, doesn't it?",
    "It's a beautiful day, hasn't it?",
    "It's a beautiful day, didn't it?",
    "Да, он просто идеальный.",
    "Так, він просто ідеальний.",
    "Tak, jest idealny."
],

[
    "Yes, I do. Every day.",
    "You work from home, don't you?",
    "You work from home, aren't you?",
    "You work from home, haven't you?",
    "You work from home, didn't you?",
    "Да, каждый день.",
    "Так, кожного дня.",
    "Tak, każdego dnia."
],

[
    "Yes, she does. Fluently.",
    "She speaks German, doesn't she?",
    "She speaks German, isn't she?",
    "She speaks German, hasn't she?",
    "She speaks German, didn't she?",
    "Да, говорит. Свободно.",
    "Так, говорить. Вільно.",
    "Tak, mówi płynnie."
],

[
    "Yes, they did. They arrived late.",
    "They arrived yesterday, didn't they?",
    "They arrived yesterday, don't they?",
    "They arrived yesterday, haven't they?",
    "They arrived yesterday, aren't they?",
    "Да, приехали. Поздно.",
    "Так, приїхали. Пізно.",
    "Tak, przyjechali późno."
],

[
    "No, I don't.",
    "You don't eat meat, do you?",
    "You don't eat meat, don't you?",
    "You don't eat meat, are you?",
    "You don't eat meat, have you?",
    "Нет, не ем.",
    "Ні, не їм.",
    "Nie, nie jem."
],

[
    "Yes, she is. Very talented.",
    "She's a great singer, isn't she?",
    "She's a great singer, doesn't she?",
    "She's a great singer, hasn't she?",
    "She's a great singer, didn't she?",
    "Да, очень талантливая.",
    "Так, дуже талановита.",
    "Tak, bardzo utalentowana."
],

[
    "No, he isn't.",
    "He isn't ready, is he?",
    "He isn't ready, does he?",
    "He isn't ready, has he?",
    "He isn't ready, did he?",
    "Нет, не готов.",
    "Ні, не готовий.",
    "Nie, nie jest gotowy."
],

[
    "Yes, I have. Twice.",
    "You've been to London, haven't you?",
    "You've been to London, didn't you?",
    "You've been to London, aren't you?",
    "You've been to London, don't you?",
    "Да, был. Дважды.",
    "Так, був. Двічі.",
    "Tak, byłem dwa razy."
],

[
    "No, she hasn't.",
    "She hasn't called yet, has she?",
    "She hasn't called yet, doesn't she?",
    "She hasn't called yet, is she?",
    "She hasn't called yet, did she?",
    "Нет, ещё не звонила.",
    "Ні, ще не дзвонила.",
    "Nie, jeszcze nie zadzwoniła."
],

[
    "Yes, they do.",
    "They like pizza, don't they?",
    "They like pizza, aren't they?",
    "They like pizza, haven't they?",
    "They like pizza, didn't they?",
    "Да, любят.",
    "Так, люблять.",
    "Tak, lubią."
],

[
    "No, he doesn't.",
    "He doesn't drive, does he?",
    "He doesn't drive, doesn't he?",
    "He doesn't drive, is he?",
    "He doesn't drive, has he?",
    "Нет, не водит.",
    "Ні, не водить.",
    "Nie, nie prowadzi."
],

[
    "Yes, she did. Last year.",
    "She finished university, didn't she?",
    "She finished university, doesn't she?",
    "She finished university, hasn't she?",
    "She finished university, isn't she?",
    "Да, закончила. В прошлом году.",
    "Так, закінчила. Минулого року.",
    "Tak, skończyła w zeszłym roku."
],

[
    "Yes, we are.",
    "We're late, aren't we?",
    "We're late, don't we?",
    "We're late, haven't we?",
    "We're late, didn't we?",
    "Да, опаздываем.",
    "Так, запізнюємось.",
    "Tak, spóźniamy się."
],

[
    "No, they weren't.",
    "They weren't there, were they?",
    "They weren't there, did they?",
    "They weren't there, have they?",
    "They weren't there, are they?",
    "Нет, их там не было.",
    "Ні, їх там не було.",
    "Nie, nie było ich tam."
],

[
    "Yes, he can.",
    "He can swim, can't he?",
    "He can swim, doesn't he?",
    "He can swim, isn't he?",
    "He can swim, hasn't he?",
    "Да, умеет.",
    "Так, вміє.",
    "Tak, potrafi."
],

[
    "No, she can't.",
    "She can't drive, can she?",
    "She can't drive, does she?",
    "She can't drive, is she?",
    "She can't drive, has she?",
    "Нет, не умеет.",
    "Ні, не вміє.",
    "Nie, nie potrafi."
],

[
    "Yes, I will.",
    "I'll see you tomorrow, won't I?",
    "I'll see you tomorrow, don't I?",
    "I'll see you tomorrow, haven't I?",
    "I'll see you tomorrow, didn't I?",
    "Да, увидимся.",
    "Так, побачимось.",
    "Tak, zobaczymy się."
],

[
    "No, they won't.",
    "They won't come, will they?",
    "They won't come, do they?",
    "They won't come, have they?",
    "They won't come, are they?",
    "Нет, не придут.",
    "Ні, не прийдуть.",
    "Nie, nie przyjdą."
],

[
    "Yes, she has.",
    "She's bought a new car, hasn't she?",
    "She's bought a new car, didn't she?",
    "She's bought a new car, isn't she?",
    "She's bought a new car, doesn't she?",
    "Да, купила новую машину.",
    "Так, купила нову машину.",
    "Tak, kupiła nowy samochód."
],

[
    "No, I haven't.",
    "You haven't finished yet, have you?",
    "You haven't finished yet, do you?",
    "You haven't finished yet, are you?",
    "You haven't finished yet, did you?",
    "Нет, ещё не закончил.",
    "Ні, ще не закінчив.",
    "Nie, jeszcze nie skończyłem."
],

[
    "Yes, he does. Every weekend.",
    "He plays football, doesn't he?",
    "He plays football, isn't he?",
    "He plays football, hasn't he?",
    "He plays football, didn't he?",
    "Да, каждые выходные.",
    "Так, кожних вихідних.",
    "Tak, w każdy weekend."
],

[
    "Yes, she was.",
    "She was tired yesterday, wasn't she?",
    "She was tired yesterday, didn't she?",
    "She was tired yesterday, hasn't she?",
    "She was tired yesterday, doesn't she?",
    "Да, вчера была уставшей.",
    "Так, учора була втомленою.",
    "Tak, była wczoraj zmęczona."
],

[
    "No, he wasn't.",
    "He wasn't angry, was he?",
    "He wasn't angry, did he?",
    "He wasn't angry, has he?",
    "He wasn't angry, does he?",
    "Нет, не был злым.",
    "Ні, не був злим.",
    "Nie, nie był zły."
],

[
    "Yes, we have.",
    "We've met before, haven't we?",
    "We've met before, didn't we?",
    "We've met before, aren't we?",
    "We've met before, don't we?",
    "Да, мы встречались раньше.",
    "Так, ми зустрічались раніше.",
    "Tak, spotkaliśmy się wcześniej."
],

[
    "No, they haven't.",
    "They haven't arrived yet, have they?",
    "They haven't arrived yet, do they?",
    "They haven't arrived yet, are they?",
    "They haven't arrived yet, did they?",
    "Нет, ещё не приехали.",
    "Ні, ще не приїхали.",
    "Nie, jeszcze nie przyjechali."
],

[
    "Yes, I did.",
    "You called me, didn't you?",
    "You called me, don't you?",
    "You called me, haven't you?",
    "You called me, aren't you?",
    "Да, звонил.",
    "Так, телефонував.",
    "Tak, dzwoniłem."
],

[
    "No, she didn't.",
    "She didn't tell you, did she?",
    "She didn't tell you, does she?",
    "She didn't tell you, has she?",
    "She didn't tell you, is she?",
    "Нет, не сказала.",
    "Ні, не сказала.",
    "Nie, nie powiedziała."
],

[
    "Yes, they are.",
    "They're your neighbours, aren't they?",
    "They're your neighbours, don't they?",
    "They're your neighbours, haven't they?",
    "They're your neighbours, didn't they?",
    "Да, это мои соседи.",
    "Так, це мої сусіди.",
    "Tak, to moi sąsiedzi."
],

[
    "No, it isn't.",
    "It isn't expensive, is it?",
    "It isn't expensive, does it?",
    "It isn't expensive, has it?",
    "It isn't expensive, did it?",
    "Нет, это недорого.",
    "Ні, це недорого.",
    "Nie, to nie jest drogie."
],

[
    "Yes, she can.",
    "She can cook, can't she?",
    "She can cook, doesn't she?",
    "She can cook, isn't she?",
    "She can cook, hasn't she?",
    "Да, умеет готовить.",
    "Так, вміє готувати.",
    "Tak, umie gotować."
],

[
    "No, we can't.",
    "We can't stay longer, can we?",
    "We can't stay longer, do we?",
    "We can't stay longer, have we?",
    "We can't stay longer, are we?",
    "Нет, не можем остаться дольше.",
    "Ні, не можемо залишитись довше.",
    "Nie, nie możemy zostać dłużej."
],

[
    "Yes, he has.",
    "He's finished the project, hasn't he?",
    "He's finished the project, didn't he?",
    "He's finished the project, isn't he?",
    "He's finished the project, doesn't he?",
    "Да, закончил проект.",
    "Так, закінчив проєкт.",
    "Tak, skończył projekt."
],

[
    "No, she hasn't.",
    "She hasn't seen it, has she?",
    "She hasn't seen it, does she?",
    "She hasn't seen it, is she?",
    "She hasn't seen it, did she?",
    "Нет, не видела.",
    "Ні, не бачила.",
    "Nie, nie widziała."
],

[
    "Yes, they were.",
    "They were happy, weren't they?",
    "They were happy, didn't they?",
    "They were happy, haven't they?",
    "They were happy, don't they?",
    "Да, были счастливы.",
    "Так, були щасливі.",
    "Tak, byli szczęśliwi."
],

[
    "No, we aren't.",
    "We're not finished, are we?",
    "We're not finished, do we?",
    "We're not finished, have we?",
    "We're not finished, did we?",
    "Нет, ещё не закончили.",
    "Ні, ще не закінчили.",
    "Nie, jeszcze nie skończyliśmy."
],

[
    "Yes, she will.",
    "She'll be here tomorrow, won't she?",
    "She'll be here tomorrow, doesn't she?",
    "She'll be here tomorrow, hasn't she?",
    "She'll be here tomorrow, didn't she?",
    "Да, будет здесь завтра.",
    "Так, буде тут завтра.",
    "Tak, będzie tu jutro."
],

[
    "No, he won't.",
    "He won't forget, will he?",
    "He won't forget, does he?",
    "He won't forget, has he?",
    "He won't forget, is he?",
    "Нет, не забудет.",
    "Ні, не забуде.",
    "Nie, nie zapomni."
],

[
    "Yes, I am.",
    "I'm next, aren't I?",
    "I'm next, don't I?",
    "I'm next, haven't I?",
    "I'm next, didn't I?",
    "Да, я следующий.",
    "Так, я наступний.",
    "Tak, jestem następny."
],

[
    "No, it doesn't.",
    "It doesn't work, does it?",
    "It doesn't work, is it?",
    "It doesn't work, has it?",
    "It doesn't work, did it?",
    "Нет, это не работает.",
    "Ні, це не працює.",
    "Nie, to nie działa."
],

[
    "Yes, they have.",
    "They've already paid, haven't they?",
    "They've already paid, didn't they?",
    "They've already paid, aren't they?",
    "They've already paid, don't they?",
    "Да, уже заплатили.",
    "Так, уже заплатили.",
    "Tak, już zapłacili."
],

[
    "I work from home.",
    "Do you? That sounds convenient.",
    "Are you? That sounds convenient.",
    "Have you? That sounds convenient.",
    "Did you? That sounds convenient.",
    "Я работаю из дома.",
    "Я працюю з дому.",
    "Pracuję z domu."
],

[
    "She knows the answer.",
    "Does she? That's impressive.",
    "Is she? That's impressive.",
    "Has she? That's impressive.",
    "Did she? That's impressive.",
    "Она знает ответ.",
    "Вона знає відповідь.",
    "Ona zna odpowiedź."
],

[
    "They live nearby.",
    "Do they? That's nice.",
    "Are they? That's nice.",
    "Have they? That's nice.",
    "Were they? That's nice.",
    "Они живут рядом.",
    "Вони живуть поруч.",
    "Mieszkają niedaleko."
],

[
    "I went to London last year.",
    "Did you? How was it?",
    "Have you? How was it?",
    "Were you? How was it?",
    "Are you? How was it?",
    "Я ездил в Лондон в прошлом году.",
    "Я їздив до Лондона минулого року.",
    "Pojechałem do Londynu w zeszłym roku."
],

[
    "He likes jazz.",
    "Does he? I didn't know that.",
    "Is he? I didn't know that.",
    "Has he? I didn't know that.",
    "Did he? I didn't know that.",
    "Он любит джаз.",
    "Він любить джаз.",
    "Lubi jazz."
],

[
    "I don't watch TV.",
    "Don't you? Neither do I.",
    "Aren't you? Neither do I.",
    "Haven't you? Neither do I.",
    "Didn't you? Neither do I.",
    "Я не смотрю телевизор.",
    "Я не дивлюся телевізор.",
    "Nie oglądam telewizji."
],

[
    "She doesn't eat meat.",
    "Doesn't she? Interesting.",
    "Isn't she? Interesting.",
    "Hasn't she? Interesting.",
    "Didn't she? Interesting.",
    "Она не ест мясо.",
    "Вона не їсть м'яса.",
    "Nie je mięsa."
],

[
    "I visited Rome in May.",
    "Did you? Lucky you.",
    "Have you? Lucky you.",
    "Were you? Lucky you.",
    "Are you? Lucky you.",
    "Я посетил Рим в мае.",
    "Я відвідав Рим у травні.",
    "Odwiedziłem Rzym w maju."
],

[
    "They play football every weekend.",
    "Do they? That's great.",
    "Are they? That's great.",
    "Have they? That's great.",
    "Did they? That's great.",
    "Они играют в футбол каждые выходные.",
    "Вони грають у футбол щовихідних.",
    "Grają w piłkę nożną w każdy weekend."
],

[
    "He studied physics.",
    "Did he? That's difficult.",
    "Has he? That's difficult.",
    "Is he? That's difficult.",
    "Does he? That's difficult.",
    "Он изучал физику.",
    "Він вивчав фізику.",
    "Studiował fizykę."
],

[
    "I need some help.",
    "Do you? What's wrong?",
    "Are you? What's wrong?",
    "Have you? What's wrong?",
    "Did you? What's wrong?",
    "Мне нужна помощь.",
    "Мені потрібна допомога.",
    "Potrzebuję pomocy."
],

[
    "She drives very fast.",
    "Does she? That's dangerous.",
    "Is she? That's dangerous.",
    "Has she? That's dangerous.",
    "Did she? That's dangerous.",
    "Она водит очень быстро.",
    "Вона дуже швидко водить.",
    "Jeździ bardzo szybko."
],

[
    "I didn't sleep well.",
    "Didn't you? That's a pity.",
    "Weren't you? That's a pity.",
    "Haven't you? That's a pity.",
    "Don't you? That's a pity.",
    "Я плохо спал.",
    "Я погано спав.",
    "Źle spałem."
],

[
    "They enjoy travelling.",
    "Do they? Where do they go?",
    "Are they? Where do they go?",
    "Have they? Where do they go?",
    "Did they? Where do they go?",
    "Им нравится путешествовать.",
    "Їм подобається подорожувати.",
    "Lubią podróżować."
],

[
    "He works at night.",
    "Does he? That must be hard.",
    "Is he? That must be hard.",
    "Has he? That must be hard.",
    "Did he? That must be hard.",
    "Он работает ночью.",
    "Він працює вночі.",
    "Pracuje w nocy."
],

[
    "I bought a new laptop.",
    "Did you? Which one?",
    "Have you? Which one?",
    "Are you? Which one?",
    "Do you? Which one?",
    "Я купил новый ноутбук.",
    "Я купив новий ноутбук.",
    "Kupiłem nowego laptopa."
],

[
    "She speaks three languages.",
    "Does she? That's impressive.",
    "Is she? That's impressive.",
    "Has she? That's impressive.",
    "Did she? That's impressive.",
    "Она говорит на трёх языках.",
    "Вона говорить трьома мовами.",
    "Mówi trzema językami."
],

[
    "We arrived early.",
    "Did you? Good idea.",
    "Were you? Good idea.",
    "Have you? Good idea.",
    "Are you? Good idea.",
    "Мы приехали рано.",
    "Ми приїхали рано.",
    "Przyjechaliśmy wcześnie."
],

[
    "I often cook at home.",
    "Do you? What do you cook?",
    "Are you? What do you cook?",
    "Have you? What do you cook?",
    "Did you? What do you cook?",
    "Я часто готовлю дома.",
    "Я часто готую вдома.",
    "Często gotuję w domu."
],

[
    "He doesn't drink coffee.",
    "Doesn't he? I do.",
    "Isn't he? I do.",
    "Hasn't he? I do.",
    "Didn't he? I do.",
    "Он не пьёт кофе.",
    "Він не п'є каву.",
    "Nie pije kawy."
],

[
    "They visited us yesterday.",
    "Did they? That's nice.",
    "Have they? That's nice.",
    "Are they? That's nice.",
    "Do they? That's nice.",
    "Они навещали нас вчера.",
    "Вони відвідували нас учора.",
    "Odwiedzili nas wczoraj."
],

[
    "She wants a new phone.",
    "Does she? Which one?",
    "Is she? Which one?",
    "Has she? Which one?",
    "Did she? Which one?",
    "Она хочет новый телефон.",
    "Вона хоче новий телефон.",
    "Chce nowy telefon."
],

[
    "I forgot my password.",
    "Did you? That's annoying.",
    "Have you? That's annoying.",
    "Are you? That's annoying.",
    "Do you? That's annoying.",
    "Я забыл пароль.",
    "Я забув пароль.",
    "Zapomniałem hasła."
],

[
    "They don't work here anymore.",
    "Don't they? What happened?",
    "Aren't they? What happened?",
    "Haven't they? What happened?",
    "Didn't they? What happened?",
    "Они больше здесь не работают.",
    "Вони більше тут не працюють.",
    "Nie pracują tu już."
],

[
    "He teaches mathematics.",
    "Does he? That's useful.",
    "Is he? That's useful.",
    "Has he? That's useful.",
    "Did he? That's useful.",
    "Он преподаёт математику.",
    "Він викладає математику.",
    "Uczy matematyki."
],

[
    "I sold my car.",
    "Did you? Why?",
    "Have you? Why?",
    "Were you? Why?",
    "Are you? Why?",
    "Я продал машину.",
    "Я продав машину.",
    "Sprzedałem samochód."
],

[
    "She reads a lot.",
    "Does she? What books?",
    "Is she? What books?",
    "Has she? What books?",
    "Did she? What books?",
    "Она много читает.",
    "Вона багато читає.",
    "Dużo czyta."
],

[
    "I didn't hear you.",
    "Didn't you? I'll repeat it.",
    "Haven't you? I'll repeat it.",
    "Aren't you? I'll repeat it.",
    "Don't you? I'll repeat it.",
    "Я тебя не услышал.",
    "Я тебе не почув.",
    "Nie usłyszałem cię."
],

[
    "They study together.",
    "Do they? That's good.",
    "Are they? That's good.",
    "Have they? That's good.",
    "Did they? That's good.",
    "Они учатся вместе.",
    "Вони навчаються разом.",
    "Uczą się razem."
],

[
    "He called me yesterday.",
    "Did he? What did he want?",
    "Has he? What did he want?",
    "Is he? What did he want?",
    "Does he? What did he want?",
    "Он звонил мне вчера.",
    "Він телефонував мені вчора.",
    "Zadzwonił do mnie wczoraj."
],

[
    "You are late.",
    "Am I? I'm sorry.",
    "Do I? I don't think so.",
    "Have I? Not today.",
    "Will I? Maybe tomorrow.",
    "Ты опоздал.",
    "Ти запізнився.",
    "Spóźniłeś się."
],

[
    "I'm hungry.",
    "Are you? Let's eat something.",
    "Do you? Let's eat something.",
    "Have you? Let's eat something.",
    "Will you? Let's eat something.",
    "Я голоден.",
    "Я голодний.",
    "Jestem głodny."
],

[
    "I've lost my key.",
    "Have you? That's annoying.",
    "Do you? That's annoying.",
    "Are you? That's annoying.",
    "Did you? That's annoying.",
    "Я потерял ключ.",
    "Я загубив ключ.",
    "Zgubiłem klucz."
],

[
    "I work in a bank.",
    "Do you? I didn't know that.",
    "Are you? I didn't know that.",
    "Have you? I didn't know that.",
    "Did you? I didn't know that.",
    "Я работаю в банке.",
    "Я працюю в банку.",
    "Pracuję w banku."
],

[
    "I don't like coffee.",
    "Don't you? I love it.",
    "Aren't you? I love it.",
    "Haven't you? I love it.",
    "Didn't you? I love it.",
    "Мне не нравится кофе.",
    "Мені не подобається кава.",
    "Nie lubię kawy."
],

[
    "I'm feeling tired.",
    "Are you? You should rest.",
    "Do you? You should rest.",
    "Have you? You should rest.",
    "Did you? You should rest.",
    "Я чувствую усталость.",
    "Я почуваюся втомленим.",
    "Jestem zmęczony."
],

[
    "I've finished my work.",
    "Have you? That's great.",
    "Do you? That's great.",
    "Are you? That's great.",
    "Did you? That's great.",
    "Я закончил работу.",
    "Я закінчив роботу.",
    "Skończyłem pracę."
],

[
    "I can swim.",
    "Can you? That's impressive.",
    "Do you? That's impressive.",
    "Are you? That's impressive.",
    "Have you? That's impressive.",
    "Я умею плавать.",
    "Я вмію плавати.",
    "Umiem pływać."
],

[
    "I'm not ready.",
    "Aren't you? Take your time.",
    "Don't you? Take your time.",
    "Haven't you? Take your time.",
    "Didn't you? Take your time.",
    "Я не готов.",
    "Я не готовий.",
    "Nie jestem gotowy."
],

[
    "I was ill last week.",
    "Were you? I hope you're better now.",
    "Did you? I hope you're better now.",
    "Have you? I hope you're better now.",
    "Are you? I hope you're better now.",
    "Я болел на прошлой неделе.",
    "Я хворів минулого тижня.",
    "Byłem chory w zeszłym tygodniu."
],

[
    "I've never been to Spain.",
    "Haven't you? You should visit it.",
    "Don't you? You should visit it.",
    "Didn't you? You should visit it.",
    "Aren't you? You should visit it.",
    "Я никогда не был в Испании.",
    "Я ніколи не був в Іспанії.",
    "Nigdy nie byłem w Hiszpanii."
],

[
    "I enjoy reading.",
    "Do you? What do you read?",
    "Are you? What do you read?",
    "Have you? What do you read?",
    "Did you? What do you read?",
    "Мне нравится читать.",
    "Мені подобається читати.",
    "Lubię czytać."
],

[
    "I won't be here tomorrow.",
    "Won't you? That's a shame.",
    "Don't you? That's a shame.",
    "Haven't you? That's a shame.",
    "Can't you? That's a shame.",
    "Меня не будет завтра.",
    "Мене не буде завтра.",
    "Nie będzie mnie jutro."
],

[
    "I've seen that film.",
    "Have you? Did you like it?",
    "Do you? Did you like it?",
    "Are you? Did you like it?",
    "Will you? Did you like it?",
    "Я видел этот фильм.",
    "Я бачив цей фільм.",
    "Widziałem ten film."
],

[
    "I don't understand.",
    "Don't you? Let me explain.",
    "Aren't you? Let me explain.",
    "Haven't you? Let me explain.",
    "Can't you? Let me explain.",
    "Я не понимаю.",
    "Я не розумію.",
    "Nie rozumiem."
],

[
    "I'm a teacher.",
    "Are you? That's interesting.",
    "Do you? That's interesting.",
    "Have you? That's interesting.",
    "Did you? That's interesting.",
    "Я учитель.",
    "Я вчитель.",
    "Jestem nauczycielem."
],

[
    "I can drive.",
    "Can you? That's useful.",
    "Do you? That's useful.",
    "Are you? That's useful.",
    "Have you? That's useful.",
    "Я умею водить.",
    "Я вмію водити.",
    "Umiem prowadzić samochód."
],

[
    "I haven't eaten yet.",
    "Haven't you? Let's get some food.",
    "Don't you? Let's get some food.",
    "Didn't you? Let's get some food.",
    "Aren't you? Let's get some food.",
    "Я ещё не ел.",
    "Я ще не їв.",
    "Jeszcze nie jadłem."
],

[
    "They are your friends.",
    "Are they? They seem nice.",
    "Do they? They seem nice.",
    "Have they? They seem nice.",
    "Were they? They seem nice.",
    "Они твои друзья.",
    "Вони твої друзі.",
    "To twoi przyjaciele."
],

[
    "I went to Paris last year.",
    "Did you? How was it?",
    "Do you? How was it?",
    "Have you? How was it?",
    "Are you? How was it?",
    "Я ездил в Париж в прошлом году.",
    "Я їздив до Парижа минулого року.",
    "Pojechałem do Paryża w zeszłym roku."
],

[
    "I'm learning English.",
    "Are you? Keep going.",
    "Do you? Keep going.",
    "Have you? Keep going.",
    "Did you? Keep going.",
    "Я учу английский.",
    "Я вивчаю англійську.",
    "Uczę się angielskiego."
],

[
    "I've bought a new car.",
    "Have you? Congratulations.",
    "Do you? Congratulations.",
    "Are you? Congratulations.",
    "Did you? Congratulations.",
    "Я купил новую машину.",
    "Я купив нову машину.",
    "Kupiłem nowy samochód."
],

[
    "I don't watch TV.",
    "Don't you? Neither do I.",
    "Aren't you? Neither do I.",
    "Didn't you? Neither do I.",
    "Haven't you? Neither do I.",
    "Я не смотрю телевизор.",
    "Я не дивлюся телевізор.",
    "Nie oglądam telewizji."
],

[
    "She's your sister.",
    "Is she? I didn't know that.",
    "Does she? I didn't know that.",
    "Has she? I didn't know that.",
    "Was she? I didn't know that.",
    "Она твоя сестра.",
    "Вона твоя сестра.",
    "To twoja siostra."
],

[
    "I was at home yesterday.",
    "Were you? What did you do?",
    "Did you? What did you do?",
    "Have you? What did you do?",
    "Are you? What did you do?",
    "Я был дома вчера.",
    "Я був удома вчора.",
    "Byłem w domu wczoraj."
],

[
    "I've forgotten his name.",
    "Have you? That happens.",
    "Do you? That happens.",
    "Are you? That happens.",
    "Did you? That happens.",
    "Я забыл его имя.",
    "Я забув його ім'я.",
    "Zapomniałem jego imienia."
],

[
    "I can't find my phone.",
    "Can't you? Let's look for it.",
    "Don't you? Let's look for it.",
    "Haven't you? Let's look for it.",
    "Aren't you? Let's look for it.",
    "Я не могу найти телефон.",
    "Я не можу знайти телефон.",
    "Nie mogę znaleźć telefonu."
],

[
    "They're married.",
    "Are they? Good for them.",
    "Do they? Good for them.",
    "Have they? Good for them.",
    "Were they? Good for them.",
    "Они женаты.",
    "Вони одружені.",
    "Są małżeństwem."
],

[
    "I usually get up early.",
    "Do you? I wish I could.",
    "Are you? I wish I could.",
    "Have you? I wish I could.",
    "Did you? I wish I could.",
    "Я обычно рано встаю.",
    "Я зазвичай рано встаю.",
    "Zwykle wcześnie wstaję."
],

[
    "I've been very busy.",
    "Have you? Take care.",
    "Do you? Take care.",
    "Are you? Take care.",
    "Did you? Take care.",
    "Я был очень занят.",
    "Я був дуже зайнятий.",
    "Byłem bardzo zajęty."
],

[
    "I'm not joking.",
    "Aren't you? You sound serious.",
    "Don't you? You sound serious.",
    "Haven't you? You sound serious.",
    "Didn't you? You sound serious.",
    "Я не шучу.",
    "Я не жартую.",
    "Nie żartuję."
],

[
"I've lost my key.",
"Have you?",
"Are you?",
"Don't you?",
"Did you?",
"Я потерял свой ключ.",
"Я загубив свій ключ.",
"Zgubiłem klucz."
],
[
"I'm tired.",
"Are you?",
"Have you?",
"Don't you?",
"Did you?",
"Я устал.",
"Я втомився.",
"Jestem zmęczony."
],
[
"We bought a new car.",
"Did you?",
"Have you?",
"Are you?",
"Don't you?",
"Мы купили новую машину.",
"Ми купили нову машину.",
"Kupiliśmy nowy samochód."
],
[
"I can't swim.",
"Can't you?",
"Do you?",
"Have you?",
"Are you?",
"Я не умею плавать.",
"Я не вмію плавати.",
"Nie umiem pływać."
],
[
"Kate doesn't eat meat.",
"Doesn't she?",
"Is she?",
"Has she?",
"Won't she?",
"Кейт не ест мясо.",
"Кейт не їсть м'яса.",
"Kate nie je mięsa."
],
[
"I was late yesterday.",
"Were you?",
"Have you?",
"Do you?",
"Are you?",
"Я вчера опоздал.",
"Я вчора запізнився.",
"Wczoraj się spóźniłem."
],
[
"Tom has gone home.",
"Has he?",
"Is he?",
"Did he?",
"Does he?",
"Том ушёл домой.",
"Том пішов додому.",
"Tom poszedł do domu."
],
[
"I don't like coffee.",
"Don't you?",
"Are you?",
"Have you?",
"Didn't you?",
"Я не люблю кофе.",
"Я не люблю каву.",
"Nie lubię kawy."
],
[
"We'll be there soon.",
"Will you?",
"Have you?",
"Do you?",
"Were you?",
"Мы скоро будем там.",
"Ми скоро будемо там.",
"Wkrótce tam będziemy."
],
[
"Sarah is ill.",
"Is she?",
"Has she?",
"Did she?",
"Does she?",
"Сара больна.",
"Сара хвора.",
"Sarah jest chora."
],
[
"I've never been to London.",
"Have you?",
"Are you?",
"Did you?",
"Don't you?",
"Я никогда не был в Лондоне.",
"Я ніколи не був у Лондоні.",
"Nigdy nie byłem w Londynie."
],
[
"They live in Canada.",
"Do they?",
"Have they?",
"Are they?",
"Will they?",
"Они живут в Канаде.",
"Вони живуть у Канаді.",
"Mieszkają w Kanadzie."
],
[
"I wasn't sleeping.",
"Weren't you?",
"Don't you?",
"Have you?",
"Are you?",
"Я не спал.",
"Я не спав.",
"Nie spałem."
],
[
"We've finished the work.",
"Have you?",
"Did you?",
"Are you?",
"Were you?",
"Мы закончили работу.",
"Ми закінчили роботу.",
"Skończyliśmy pracę."
],
[
"My sister can drive.",
"Can she?",
"Does she?",
"Has she?",
"Is she?",
"Моя сестра умеет водить.",
"Моя сестра вміє водити.",
"Moja siostra umie prowadzić."
],
[
"I didn't see Mike.",
"Didn't you?",
"Don't you?",
"Haven't you?",
"Aren't you?",
"Я не видел Майка.",
"Я не бачив Майка.",
"Nie widziałem Mike'a."
],
[
"The shop is closed.",
"Is it?",
"Has it?",
"Does it?",
"Did it?",
"Магазин закрыт.",
"Магазин зачинений.",
"Sklep jest zamknięty."
],
[
"We were surprised.",
"Were you?",
"Are you?",
"Have you?",
"Do you?",
"Мы были удивлены.",
"Ми були здивовані.",
"Byliśmy zaskoczeni."
],
[
"John doesn't work here.",
"Doesn't he?",
"Isn't he?",
"Hasn't he?",
"Won't he?",
"Джон здесь не работает.",
"Джон тут не працює.",
"John tu nie pracuje."
],
[
"I'll call you tomorrow.",
"Will you?",
"Do you?",
"Have you?",
"Did you?",
"Я позвоню тебе завтра.",
"Я подзвоню тобі завтра.",
"Zadzwonię do ciebie jutro."
],

[
"They've sold their house.",
"Have they?",
"Did they?",
"Are they?",
"Will they?",
"Они продали свой дом.",
"Вони продали свій будинок.",
"Sprzedali swój dom."
],
[
"I can speak Spanish.",
"Can you?",
"Do you?",
"Have you?",
"Are you?",
"Я умею говорить по-испански.",
"Я вмію говорити іспанською.",
"Umiem mówić po hiszpańsku."
],
[
"She isn't coming tonight.",
"Isn't she?",
"Doesn't she?",
"Hasn't she?",
"Won't she?",
"Она не придёт сегодня вечером.",
"Вона не прийде сьогодні ввечері.",
"Nie przyjdzie dziś wieczorem."
],
[
"We were very busy.",
"Were you?",
"Are you?",
"Have you?",
"Do you?",
"Мы были очень заняты.",
"Ми були дуже зайняті.",
"Byliśmy bardzo zajęci."
],
[
"I've seen that movie.",
"Have you?",
"Did you?",
"Were you?",
"Do you?",
"Я видел этот фильм.",
"Я бачив цей фільм.",
"Widziałem ten film."
],
[
"Tom works in a bank.",
"Does he?",
"Is he?",
"Has he?",
"Did he?",
"Том работает в банке.",
"Том працює в банку.",
"Tom pracuje w banku."
],
[
"I won't be late.",
"Won't you?",
"Don't you?",
"Haven't you?",
"Didn't you?",
"Я не опоздаю.",
"Я не запізнюся.",
"Nie spóźnię się."
],
[
"They aren't ready yet.",
"Aren't they?",
"Haven't they?",
"Didn't they?",
"Don't they?",
"Они ещё не готовы.",
"Вони ще не готові.",
"Oni jeszcze nie są gotowi."
],
[
"I forgot her name.",
"Did you?",
"Have you?",
"Are you?",
"Do you?",
"Я забыл её имя.",
"Я забув її ім'я.",
"Zapomniałem jej imienia."
],
[
"Mary has three children.",
"Does she?",
"Has she?",
"Is she?",
"Did she?",
"У Мэри трое детей.",
"У Мері троє дітей.",
"Mary ma troje dzieci."
],
[
"We can't stay longer.",
"Can't you?",
"Won't you?",
"Don't you?",
"Haven't you?",
"Мы не можем остаться дольше.",
"Ми не можемо залишитися довше.",
"Nie możemy zostać dłużej."
],
[
"I was born in 1990.",
"Were you?",
"Are you?",
"Have you?",
"Do you?",
"Я родился в 1990 году.",
"Я народився у 1990 році.",
"Urodziłem się w 1990 roku."
],
[
"The children are asleep.",
"Are they?",
"Were they?",
"Do they?",
"Have they?",
"Дети спят.",
"Діти сплять.",
"Dzieci śpią."
],
[
"I haven't finished yet.",
"Haven't you?",
"Don't you?",
"Didn't you?",
"Aren't you?",
"Я ещё не закончил.",
"Я ще не закінчив.",
"Jeszcze nie skończyłem."
],
[
"We met Sarah yesterday.",
"Did you?",
"Have you?",
"Are you?",
"Do you?",
"Мы встретили Сару вчера.",
"Ми зустріли Сару вчора.",
"Spotkaliśmy Sarę wczoraj."
],
[
"My brother can cook.",
"Can he?",
"Does he?",
"Has he?",
"Is he?",
"Мой брат умеет готовить.",
"Мій брат уміє готувати.",
"Mój brat umie gotować."
],
[
"It isn't raining now.",
"Isn't it?",
"Doesn't it?",
"Hasn't it?",
"Won't it?",
"Сейчас не идёт дождь.",
"Зараз не йде дощ.",
"Teraz nie pada."
],
[
"I've just had lunch.",
"Have you?",
"Did you?",
"Do you?",
"Are you?",
"Я только что пообедал.",
"Я щойно пообідав.",
"Dopiero co zjadłem obiad."
],
[
"They study English.",
"Do they?",
"Are they?",
"Have they?",
"Did they?",
"Они изучают английский.",
"Вони вивчають англійську.",
"Uczą się angielskiego."
],
[
"She couldn't understand.",
"Couldn't she?",
"Doesn't she?",
"Hasn't she?",
"Won't she?",
"Она не могла понять.",
"Вона не могла зрозуміти.",
"Nie mogła zrozumieć."
],

[
"You should see a doctor.",
"Should I?",
"Have I?",
"Am I?",
"Did I?",
"Тебе стоит обратиться к врачу.",
"Тобі варто звернутися до лікаря.",
"Powinieneś pójść do lekarza."
],
[
"I must leave now.",
"Must you?",
"Do you?",
"Have you?",
"Are you?",
"Я должен сейчас уйти.",
"Я мушу зараз піти.",
"Muszę teraz wyjść."
],
[
"She has passed her exam.",
"Has she?",
"Did she?",
"Is she?",
"Does she?",
"Она сдала экзамен.",
"Вона склала іспит.",
"Zdała egzamin."
],
[
"We don't watch TV.",
"Don't you?",
"Haven't you?",
"Aren't you?",
"Didn't you?",
"Мы не смотрим телевизор.",
"Ми не дивимося телевізор.",
"Nie oglądamy telewizji."
],
[
"I was very nervous.",
"Were you?",
"Have you?",
"Do you?",
"Are you?",
"Я очень нервничал.",
"Я дуже нервував.",
"Byłem bardzo zdenerwowany."
],
[
"They can help us.",
"Can they?",
"Do they?",
"Have they?",
"Are they?",
"Они могут нам помочь.",
"Вони можуть нам допомогти.",
"Mogą nam pomóc."
],
[
"It wasn't expensive.",
"Wasn't it?",
"Isn't it?",
"Hasn't it?",
"Doesn't it?",
"Это было недорого.",
"Це було недорого.",
"To nie było drogie."
],
[
"I've forgotten my password.",
"Have you?",
"Did you?",
"Are you?",
"Do you?",
"Я забыл свой пароль.",
"Я забув свій пароль.",
"Zapomniałem hasła."
],
[
"We'll need more time.",
"Will you?",
"Do you?",
"Have you?",
"Did you?",
"Нам понадобится больше времени.",
"Нам знадобиться більше часу.",
"Będziemy potrzebowali więcej czasu."
],
[
"Tom isn't married.",
"Isn't he?",
"Doesn't he?",
"Hasn't he?",
"Won't he?",
"Том не женат.",
"Том не одружений.",
"Tom nie jest żonaty."
],
[
"I could swim when I was six.",
"Could you?",
"Can you?",
"Have you?",
"Do you?",
"Я умел плавать в шесть лет.",
"Я вмів плавати у шість років.",
"Umiałem pływać w wieku sześciu lat."
],
[
"They've moved to Berlin.",
"Have they?",
"Did they?",
"Are they?",
"Will they?",
"Они переехали в Берлин.",
"Вони переїхали до Берліна.",
"Przeprowadzili się do Berlina."
],
[
"She doesn't drive.",
"Doesn't she?",
"Isn't she?",
"Hasn't she?",
"Didn't she?",
"Она не водит машину.",
"Вона не водить машину.",
"Ona nie prowadzi samochodu."
],
[
"I'm learning English.",
"Are you?",
"Have you?",
"Do you?",
"Did you?",
"Я изучаю английский.",
"Я вивчаю англійську.",
"Uczę się angielskiego."
],
[
"We had a great time.",
"Did you?",
"Have you?",
"Are you?",
"Will you?",
"Мы отлично провели время.",
"Ми чудово провели час.",
"Świetnie się bawiliśmy."
],
[
"The train has arrived.",
"Has it?",
"Is it?",
"Did it?",
"Does it?",
"Поезд прибыл.",
"Потяг прибув.",
"Pociąg przyjechał."
],
[
"I won't tell anyone.",
"Won't you?",
"Don't you?",
"Haven't you?",
"Didn't you?",
"Я никому не скажу.",
"Я нікому не скажу.",
"Nie powiem nikomu."
],
[
"They weren't surprised.",
"Weren't they?",
"Aren't they?",
"Haven't they?",
"Don't they?",
"Они не были удивлены.",
"Вони не були здивовані.",
"Nie byli zaskoczeni."
],
[
"My father works abroad.",
"Does he?",
"Is he?",
"Has he?",
"Did he?",
"Мой отец работает за границей.",
"Мій батько працює за кордоном.",
"Mój ojciec pracuje za granicą."
],
[
"I've already paid.",
"Have you?",
"Did you?",
"Are you?",
"Do you?",
"Я уже заплатил.",
"Я вже заплатив.",
"Już zapłaciłem."
],

[
"She will join us later.",
"Will she?",
"Does she?",
"Has she?",
"Is she?",
"Она присоединится к нам позже.",
"Вона приєднається до нас пізніше.",
"Dołączy do nas później."
],
[
"I haven't read that book.",
"Haven't you?",
"Don't you?",
"Didn't you?",
"Aren't you?",
"Я не читал эту книгу.",
"Я не читав цю книгу.",
"Nie czytałem tej książki."
],
[
"We can finish today.",
"Can you?",
"Do you?",
"Have you?",
"Will you?",
"Мы можем закончить сегодня.",
"Ми можемо закінчити сьогодні.",
"Możemy skończyć dzisiaj."
],
[
"He isn't at home.",
"Isn't he?",
"Doesn't he?",
"Hasn't he?",
"Won't he?",
"Его нет дома.",
"Його немає вдома.",
"Nie ma go w domu."
],
[
"I met her last week.",
"Did you?",
"Have you?",
"Do you?",
"Are you?",
"Я встретил её на прошлой неделе.",
"Я зустрів її минулого тижня.",
"Spotkałem ją w zeszłym tygodniu."
],
[
"They were angry.",
"Were they?",
"Are they?",
"Have they?",
"Do they?",
"Они были злы.",
"Вони були злі.",
"Byli źli."
],
[
"I can drive a truck.",
"Can you?",
"Do you?",
"Have you?",
"Were you?",
"Я умею водить грузовик.",
"Я вмію водити вантажівку.",
"Umiem prowadzić ciężarówkę."
],
[
"We've been very busy.",
"Have you?",
"Were you?",
"Did you?",
"Do you?",
"Мы были очень заняты.",
"Ми були дуже зайняті.",
"Byliśmy bardzo zajęci."
],
[
"Tom doesn't like fish.",
"Doesn't he?",
"Isn't he?",
"Hasn't he?",
"Didn't he?",
"Том не любит рыбу.",
"Том не любить рибу.",
"Tom nie lubi ryb."
],
[
"I'm feeling better now.",
"Are you?",
"Have you?",
"Do you?",
"Did you?",
"Сейчас мне лучше.",
"Зараз мені краще.",
"Czuję się teraz lepiej."
],
[
"The bus was late.",
"Was it?",
"Is it?",
"Has it?",
"Does it?",
"Автобус опоздал.",
"Автобус запізнився.",
"Autobus się spóźnił."
],
[
"She has a new job.",
"Does she?",
"Has she?",
"Is she?",
"Did she?",
"У неё новая работа.",
"У неї нова робота.",
"Ma nową pracę."
],
[
"I couldn't sleep.",
"Couldn't you?",
"Didn't you?",
"Haven't you?",
"Don't you?",
"Я не мог уснуть.",
"Я не міг заснути.",
"Nie mogłem zasnąć."
],
[
"They'll arrive tomorrow.",
"Will they?",
"Have they?",
"Do they?",
"Are they?",
"Они приедут завтра.",
"Вони приїдуть завтра.",
"Przyjadą jutro."
],
[
"We aren't ready.",
"Aren't you?",
"Haven't you?",
"Don't you?",
"Weren't you?",
"Мы не готовы.",
"Ми не готові.",
"Nie jesteśmy gotowi."
],
[
"I've lost my wallet.",
"Have you?",
"Did you?",
"Are you?",
"Do you?",
"Я потерял кошелёк.",
"Я загубив гаманець.",
"Zgubiłem portfel."
],
[
"Sarah can speak French.",
"Can she?",
"Does she?",
"Has she?",
"Is she?",
"Сара говорит по-французски.",
"Сара говорить французькою.",
"Sarah mówi po francusku."
],
[
"It wasn't difficult.",
"Wasn't it?",
"Isn't it?",
"Hasn't it?",
"Doesn't it?",
"Это было нетрудно.",
"Це було неважко.",
"To nie było trudne."
],
[
"I don't watch football.",
"Don't you?",
"Haven't you?",
"Aren't you?",
"Didn't you?",
"Я не смотрю футбол.",
"Я не дивлюся футбол.",
"Nie oglądam piłki nożnej."
],
[
"They've bought a house.",
"Have they?",
"Did they?",
"Are they?",
"Do they?",
"Они купили дом.",
"Вони купили будинок.",
"Kupili dom."
],

[
"You should get some rest.",
"Should I?",
"Am I?",
"Have I?",
"Did I?",
"Тебе стоит немного отдохнуть.",
"Тобі варто трохи відпочити.",
"Powinieneś trochę odpocząć."
],
[
"I must be careful.",
"Must you?",
"Do you?",
"Have you?",
"Are you?",
"Я должен быть осторожным.",
"Я мушу бути обережним.",
"Muszę być ostrożny."
],
[
"She should arrive soon.",
"Should she?",
"Is she?",
"Has she?",
"Does she?",
"Она должна скоро приехать.",
"Вона повинна скоро приїхати.",
"Powinna wkrótce przyjechać."
],
[
"We must hurry.",
"Must you?",
"Do you?",
"Have you?",
"Are you?",
"Мы должны поторопиться.",
"Ми повинні поспішати.",
"Musimy się pospieszyć."
],
[
"I'd like some coffee.",
"Would you?",
"Do you?",
"Have you?",
"Are you?",
"Я бы хотел кофе.",
"Я б хотів кави.",
"Chciałbym kawy."
],
[
"They would never do that.",
"Would they?",
"Do they?",
"Have they?",
"Are they?",
"Они никогда бы так не поступили.",
"Вони ніколи б так не зробили.",
"Nigdy by tego nie zrobili."
],
[
"She might be right.",
"Might she?",
"Is she?",
"Has she?",
"Does she?",
"Возможно, она права.",
"Можливо, вона має рацію.",
"Może mieć rację."
],
[
"I could help you tomorrow.",
"Could you?",
"Can you?",
"Have you?",
"Do you?",
"Я мог бы помочь тебе завтра.",
"Я міг би допомогти тобі завтра.",
"Mógłbym ci jutro pomóc."
],
[
"We shouldn't wait.",
"Shouldn't you?",
"Don't you?",
"Haven't you?",
"Aren't you?",
"Нам не стоит ждать.",
"Нам не варто чекати.",
"Nie powinniśmy czekać."
],
[
"He must work tonight.",
"Must he?",
"Does he?",
"Has he?",
"Is he?",
"Он должен работать сегодня вечером.",
"Він мусить працювати сьогодні ввечері.",
"Musi dziś wieczorem pracować."
],
[
"I won't forget.",
"Won't you?",
"Don't you?",
"Haven't you?",
"Didn't you?",
"Я не забуду.",
"Я не забуду.",
"Nie zapomnę."
],
[
"They can't stay here.",
"Can't they?",
"Don't they?",
"Haven't they?",
"Aren't they?",
"Они не могут остаться здесь.",
"Вони не можуть залишитися тут.",
"Nie mogą tu zostać."
],
[
"She was very happy.",
"Was she?",
"Is she?",
"Has she?",
"Does she?",
"Она была очень счастлива.",
"Вона була дуже щаслива.",
"Była bardzo szczęśliwa."
],
[
"We aren't lost.",
"Aren't you?",
"Don't you?",
"Haven't you?",
"Weren't you?",
"Мы не заблудились.",
"Ми не заблукали.",
"Nie zgubiliśmy się."
],
[
"I've found my keys.",
"Have you?",
"Did you?",
"Are you?",
"Do you?",
"Я нашёл свои ключи.",
"Я знайшов свої ключі.",
"Znalazłem swoje klucze."
],
[
"Tom can fix it.",
"Can he?",
"Does he?",
"Has he?",
"Is he?",
"Том может это починить.",
"Том може це полагодити.",
"Tom może to naprawić."
],
[
"The meeting was cancelled.",
"Was it?",
"Is it?",
"Has it?",
"Does it?",
"Встречу отменили.",
"Зустріч скасували.",
"Spotkanie zostało odwołane."
],
[
"I don't remember.",
"Don't you?",
"Didn't you?",
"Haven't you?",
"Aren't you?",
"Я не помню.",
"Я не пам'ятаю.",
"Nie pamiętam."
],
[
"They've already left.",
"Have they?",
"Did they?",
"Are they?",
"Do they?",
"Они уже ушли.",
"Вони вже пішли.",
"Oni już wyszli."
],
[
"Sarah will call later.",
"Will she?",
"Does she?",
"Has she?",
"Is she?",
"Сара позвонит позже.",
"Сара подзвонить пізніше.",
"Sarah zadzwoni później."
],

];

// console.log(unit35.length);
// unit35.push(...extending(unit35, "Don't ", "Do not "));
// unit35.push(...extending(unit35, "don't ", "do not "));
// unit35.push(...extending(unit35, "Let's ", "Let us "));
// console.log(unit35.length);

// Если это свойство есть, то оно попадает в заголовок теста
unit41.nameLeson = "Have you? Are you? Don't you? etc";

//--созданными предложениями.
unit41.lengthTrue = 5;

// console.log(unit33.length);

// расширение числа подмассивов за счёт замены местами нулевого и первого индекса
unit41.push(...extendForArray(unit41));

unit41.push(...extendForArray2(unit41));

export { unit41 };


