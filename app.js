const el=id=>document.getElementById(id);
el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',el('nav').classList.toggle('open'));
el('nav').onclick=()=>{el('nav').classList.remove('open');el('menu').setAttribute('aria-expanded','false')};
const paths=[
['Учёба','Сохрани расписание на неделю. К каждой паре добавь номер корпуса, аудиторию и время на дорогу. Схему переходов найдёшь по ссылке в гиде.','Открыть гид','guide'],
['Проекты','Попробуй собрать мини-кампанию для студенческого события. Начни с понятной задачи: кого пригласить и почему им захочется прийти?','Выбрать событие','events'],
['Сообщество','Напиши в чат группы, чем хочешь заняться и кто нужен в команду. Например, «Хочу снять ролик о первом курсе. Кто поможет с монтажом в пятницу?»','Найти свою роль','quiz'],
['Карьера','Заведи папку для портфолио. Сохрани задачу, пару черновиков и результат. Добавь короткую подпись о том, за что отвечал именно ты.','История студентки','reviews']];
document.querySelectorAll('[data-path]').forEach((btn,i)=>btn.onclick=()=>{const [title,copy,cta,id]=paths[i];el('inside').innerHTML='<img alt="" src="'+btn.firstElementChild.src+'"><h2>'+title+'</h2><p>'+copy+'</p><a class="cta" href="#'+id+'">'+cta+' →</a>';el('detail').showModal()});
el('close').onclick=()=>el('detail').close();
el('inside').onclick=e=>{if(e.target.closest('a'))el('detail').close()};
const roles=[
['Стратег','Ты связываешь интересы аудитории с идеей проекта.','Опиши будущего гостя фестиваля и придумай для него приглашение в одно предложение.'],
['Дизайнер','Ты замечаешь, как цвет, форма и композиция меняют впечатление.','Собери две версии афиши и проверь, на какой быстрее находят время и место.'],
['Продюсер','Ты превращаешь замысел в план и помогаешь людям договориться.','Раздели подготовку события на задачи и согласуй с командой сроки первой репетиции.'],
['Аналитик','Тебе интересно проверять догадки и искать закономерности.','Спроси у пяти однокурсников, что влияет на выбор события, и сравни ответы.'],
['Медиа','Тебе близки живые истории и общение с аудиторией.','Запиши короткое интервью с участником команды и с его разрешения собери ролик.']];
const questions=[
['Готовим фестиваль ВШКИ. За что возьмёшься?','Придумать концепцию','Создать афишу','Собрать команду и составить план','Изучить интересы аудитории','Снять ролик для соцсетей'],
['До запуска неделя. Что проверишь в первую очередь?','Ясна ли главная идея','Читается ли программа с телефона','Всё ли готово на площадке','Сколько человек уже записались','Какие вопросы пришли в комментариях'],
['Гости теряются у входа. Как поможешь?','Придумаю маршрут для каждого гостя','Нарисую указатели','Расставлю волонтёров','Найду, где чаще сбиваются с пути','Опубликую видео с маршрутом'],
['Что ты хочешь забрать в портфолио?','Концепцию кампании','Оформление фестиваля','План и смету события','Исследование аудитории','Серию интервью'],
['Как подведёшь итоги?','Сравню результат с замыслом','Соберу лучшие кадры в коллаж','Проведу встречу команды','Посчитаю посещаемость','Напишу репортаж']];
let step=0,answers=[];
const box=el('test');
function show(focus=false){
const q=questions[step];
if(!q){const scores=roles.map((_,i)=>answers.filter(a=>a===i).length),best=scores.map((n,i)=>n===Math.max(...scores)?i:-1).filter(i=>i>=0);
if(best.length===1)return result(best[0]);
box.innerHTML='<small>Равный счёт</small><h3>Какую роль хочешь попробовать первой?</h3>'+best.map(i=>'<button class="option" data-id="'+i+'">'+roles[i][0]+'</button>').join('')+'<button id="prev">← Назад</button>';
box.querySelectorAll('.option').forEach(b=>b.onclick=()=>result(+b.dataset.id));
}else{
box.innerHTML='<small>Вопрос '+(step+1)+' из 5</small><h3>'+q[0]+'</h3>'+q.slice(1).map((a,i)=>'<button aria-pressed="'+(answers[step]===i)+'" class="option '+(answers[step]===i?'selected':'')+'">'+a+'</button>').join('')+'<div class="controls"><button id="prev" '+(!step?'disabled':'')+'>← Назад</button><button class="cta" id="next" '+(answers[step]==null?'disabled':'')+'>'+(step===4?'Результат':'Дальше')+' →</button></div>';
const options=box.querySelectorAll('.option');options.forEach((b,i)=>b.onclick=()=>{answers[step]=i;options.forEach((btn,j)=>{btn.classList.toggle('selected',i===j);btn.setAttribute('aria-pressed',i===j)});el('next').disabled=false});
el('next').onclick=()=>{step++;show(true)};
}
el('prev').onclick=()=>{step--;show(true)};if(focus)alignQuiz()
}
function alignQuiz(){const h=box.querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})}
function result(i){const [title,desc,action]=roles[i];box.innerHTML='<small>Твоя роль</small><h3>'+title+'</h3><p>'+desc+'</p><b>Первое задание</b><p>'+action+'</p><div class="controls"><button id="again">Пройти ещё раз</button><a href="#events" class="link">Афиша →</a></div>';el('again').onclick=()=>{answers=[];step=0;show(true)};alignQuiz()}
show();
el('ask').onsubmit=e=>{e.preventDefault();const msg=el('msg').value.trim();if(!msg){el('status').textContent='Напиши вопрос.';return}el('status').textContent='Если почта не открылась, скопируй вопрос и напиши на hsci.abiturient@rea.ru.';location.href='mailto:hsci.abiturient@rea.ru?subject='+encodeURIComponent('Вопрос о поступлении в ВШКИ')+'&body='+encodeURIComponent(msg)};
