/*

    //нестандартные атрибуты, dataset
//код находит элемент с  пометкой и показывает в селектор в HTML
let user={
    name:"Pete",
    age:25,
};

for(let div of document.querySelectorAll('[show-info]')){
    //вставляем соотвествующую информацию в селектор в  HTML
    let field =div.getAttribute('show-info');
    div.innerHTML = user[field];//сначала Pete в name, потом 25 в age
}

//методы для работы с атрибутами
// elem.hasAttribute(name) -  проверить на наличие
// elem.getAttribute(name) -  получить значение
// elem.setAttribute(name) -  установить значение
// elem.removeAttribute(name) -   удалить атрибут
// elem.attributes(name) -   это коллекция всех атрибутов

//1.7 Изменене документа
let div =document.createElement('div');
div.className='alert';
div.innerHTML='<strong>Всем привет!</strong>Вы прочитали сообщение важное вообщето.';
document.body.append(div);
//mode.append(..nodes or strings) - добавляет узлы или строки в конце node
//mode.append(..nodes or strings) - вставляет узлы или строки в начало узла node
//mode.append(..nodes or strings) - вставляет узлы или строки до узла node
//mode.append(..nodes or strings) - добавляет узлы или строки после node
//mode.append(..nodes or strings) - заменяет node заданными  узлы или строки
    ol.before('before');
    ol.after('after');

    let liFirst=document.createElement('li');
    liFirst.innerHTML='propper';
    ol.prepend(liFirst);//ВСТАВИМ liFirst в начало <ol>

    let liLast=document.createElement('li');
    liLast.innerHTML = 'append';
    ol.append(liLast);//ВСТАВИМ liFirst в конце <ol>

    document.body.insertAdjacentHTML( "afterbegin", <div class="alert">
        <strong>ВСЕМ ПРИВЕТ!</strong>Вы прочитали сообщение важное вообщето.</div>);

    document.body.append(div);
    setTimeout( ()=> div.remove(), 1000);


    let div2 = div.cloneNode(true);// клонировать сообщение
    div2.querySelector('strong').innerHTML = 'Всем пока!';
    div.after(div2);

    //1.8 стили и классы
    //className - строковое значение, удобно для управления всем набором классов
    //elem.classList.add/remove("class") -добавить/удалить класс
    //elem.classList.toggle("class") - добавить класс, если его нет, иначе удалить
    //elem.classList.contains("class") -проверка наличия класса, возвращает true/false
    document.body.style.backgroundColor = prompt('background color?', 'green');
    //1.9 Размеры и прокрутка элементов
    //offsetParent – ближайший CSS-позиционированный родитель или ближайший td, th, table, body.
    // offsetLeft/offsetTop – позиция в пикселях верхнего левого угла относительно offsetParent.
    // offsetWidth/offsetHeight – «внешняя» ширина/высота элемента, включая рамки.
    // clientLeft/clientTop – расстояние от верхнего левого внешнего угла до внутренного. Для операционных систем с ориентацией слева-направо эти свойства равны ширинам левой/верхней рамки. Если язык ОС таков, что ориентация справа налево, так что вертикальная полоса прокрутки находится не справа, а слева, то clientLeft включает в своё значение её ширину.
    // clientWidth/clientHeight – ширина/высота содержимого вместе с внутренними отступами padding, но без полосы прокрутки.
    // scrollWidth/scrollHeight – ширина/высота содержимого, аналогично clientWidth/Height, но учитывают прокрученную, невидимую область элемента.
    // scrollLeft/scrollTop – ширина/высота прокрученной сверху части элемента, считается от верхнего левого угла.


    // 1.10 Размеры и прокрутка окна
    //Ширина/высота окна
    let scrollHeight = Math.max(
    document.body.scrollHeight, document.documentElement.scrollHeight,
    document.body.offsetHeight, document.documentElement.offsetHeight,
    document.body.clientHeight, document.documentElement.clientHeight
    );

    alert('Полная высота документа с прокручиваемой частью: '+ scrollHeight);

    //Получение текущей прокрутки
alert('Текущая прокрутка сверху: ' + window.pageYOffset);
alert('Текущая прокрутка слева: ' + window.pageXOffset);

//прокрутка: scrollTo, scrollBy, scrolllntoView
// top – то же самое, что y/pageY
//
// left – то же самое, что x/pageX
//
// behavior – определяет, каким образом будет прокручиваться страница:
//
// "smooth" – плавно (не поддерживается в IE и в старых версиях Safari)
// "instant" – мгновенно
// "auto" – определяется браузером (зависит от CSS-свойства scroll-behavior)


//Итого
// Размеры:
//
// Ширина/высота видимой части документа (ширина/высота области содержимого): document.documentElement.clientWidth/Height

//Прокрутка:
//
// Прокрутку окна можно получить так: window.pageYOffset/pageXOffset.
//
// Изменить текущую прокрутку:
//
// window.scrollTo(pageX,pageY) – абсолютные координаты,
// window.scrollBy(x,y) – прокрутка относительно текущего места,
// elem.scrollIntoView(top) – прокрутить страницу так, чтобы сделать elem видимым (выровнять относительно верхней/нижней части окна).

//1.11 Координаты
//При прокрутке документа:
// pageY – координата точки относительно документа осталась без изменений, так как отсчёт по-прежнему ведётся от верхней границы документа (сейчас она прокручена наверх).
// clientY – координата точки относительно окна изменилась (стрелка на рисунке стала короче), так как точка стала ближе к верхней границе окна.
// Координаты относительно окна: getBoundingClientRect
// Метод elem.getBoundingClientRect() возвращает координаты в контексте окна для минимального по размеру прямоугольника, который заключает в себе элемент elem, в виде объекта встроенного класса DOMRect.
//
// Основные свойства объекта типа DOMRect:
//
// x/y – X/Y-координаты начала прямоугольника относительно окна,
// width/height – ширина/высота прямоугольника (могут быть отрицательными).
// Дополнительные, «зависимые», свойства:
//
// top/bottom – Y-координата верхней/нижней границы прямоугольника,
// left/right – X-координата левой/правой границы прямоугольника.
//elementFromPoint(x, y)
let centerX = document.documentElement.clientWidth / 2;
let centerY = document.documentElement.clientHeight / 2;

let elem = document.elementFromPoint(centerX, centerY);

elem.style.background = "red";
alert(elem.tagName);

//Координаты относительно документа
// получаем координаты элемента в контексте документа
function getCoords(elem) {
    let box = elem.getBoundingClientRect();

    return {
        top: box.top + window.pageYOffset,
        right: box.right + window.pageXOffset,
        bottom: box.bottom + window.pageYOffset,
        left: box.left + window.pageXOffset
    };
}

function createMessageUnder(elem, html) {
    let message = document.createElement('div');
    message.style.cssText = "position:absolute; color: red";

    let coords = getCoords(elem);

    message.style.left = coords.left + "px";
    message.style.top = coords.bottom + "px";

    message.innerHTML = html;

    return message;
}


function  countRabbits(){
    for(let i =1; i <= 3; i++){
        console.log("Кролик номер"+ i)
    }
}
//addEventListener(event.handler,[options]
//event -имя события, например "click"
//handler - ссылка на функцию обработчик
//options - доп объект со свойствами
element.onclick = function(event){
    console.log(event.type + "на" + event.currentTarget);
    console.log("координаты: "+ event.clientX + ":" + event.clientY);
}
//Объект обработчик handleEvent
element1.addEventListener("click",{
    handlerEvent(event){
        console.log(event.type +"на" + event.currentTarget);
    }
});
// 2.2 всплытие и погружение
for(let elem of document.querySelectorAll('*')){
    elem.addEventListener("click",e => console.log(`Погружение: ${elem.tagName}`), true
    elem.addEventListener("click", e => console.log(`Погружение: ${elem.tagName}`));
}
//class menu
class Menu{
    constructor(elem){
        elem.onclick =this.onclick.bind(this);
    }
    save(){
        console.log('Сохраняю');
    }
    load(){
        console.log('Загружаю');

    }
    search(){
        console.log('Ищу');

    }
    onclick(event) {
        let action = event.target.dataset.action;
        if(action){
            this[action]();
        }
    }
}
new Menu(menu);

//2.4 Действия браузера по умолчанию
//event.defaultPrevented - установлено   в  true, если действие по умолчанию было предотвращено и false, если нет
elem2.oncontextmenu= function(event) {
    event.preventDefault();
    console.log("контекстное меню кнопки");
};
document.oncontextmenu= function(event) {
    if (event.defaultPrevented)return ;
    event.preventDefault();
    console.log("Контекстное меню документа");
}
//2.5 Генерация пользовательских событий
//event.preventDefault

function hide() {
    let event =new CustomEvent("hide", {
        Cancelable: true
    });
    if (!rabbit.dispatchEvent(event)) {
        alert('Действие отменено обработчиком');
    } else {
        rabbit.hidden = true;
    }
}

rabbit.addEventListener('hide', function(event) {
    if (confirm("Вызвать preventDefault?")) {
        event.preventDefault();
    }
});
*/






