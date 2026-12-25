# Open UI в проекте «Порядок в голове»

## Что подключено

[21ar/open-ui](https://github.com/21ar/open-ui) — каталог записанных UI-взаимодействий и руководств по их устройству. Это не готовый npm-пакет компонентов и не библиотека, которую нужно загружать в браузер. Здесь нет API вида `import { Calendar } from "open-ui"`.

Поэтому подключение к этому проекту сделано как **design reference для разработчика и OpenCode**:
- `/AGENTS.md` задаёт обязательный процесс поиска и адаптации референсов при UI-задачах.
- Эта инструкция содержит примеры, согласованные с текущей архитектурой планера.
- Исходные записи и руководства остаются в upstream-репозитории; в приложение не добавляются внешние скрипты, зависимости, тяжёлые медиафайлы или сетевые запросы.

Проект сейчас — один `index.html`, обычные HTML/CSS/vanilla JS, с существующими CSS-токенами. Поэтому примеры ниже показывают перенос поведения, а не копирование Swift/нативных компонентов.

## Как выбирать референсы

1. Открыть [AI.md](https://github.com/21ar/open-ui/blob/main/AI.md).
2. Найти нужное приложение/паттерн в [guides/index.json](https://github.com/21ar/open-ui/blob/main/guides/index.json).
3. Прочитать руководство и конкретный `DESIGN.md`, посмотреть запись.
4. Зафиксировать: что запускает действие, что остаётся на месте, что меняется, как отменяется и куда возвращается фокус.
5. Перенести только принцип взаимодействия, используя текущие токены и разметку планера.

## Пример 1. Открытие деталей дня в нижней панели

**Референс:** Amie, [1847992053 — Drag to Calendar Morph](https://github.com/21ar/open-ui/blob/main/guides/references/1847992053/DESIGN.md). В оригинале большая панель задач при перетаскивании превращается в компактный dock; содержимое исчезает, а компактное представление появляется. Для планера полезен сам принцип: контентная панель может менять высоту, сохраняя контекст календаря.

Для простого варианта без drag-жеста:

```html
<button class="go" type="button" aria-controls="day-sheet"
        aria-expanded="false" id="open-day-sheet">
  Открыть день
</button>

<section class="day-sheet" id="day-sheet" hidden
         role="region" aria-labelledby="day-sheet-title">
  <h3 id="day-sheet-title">Дела на выбранный день</h3>
  <p>Список задач и привычек выбранной даты.</p>
  <button type="button" id="close-day-sheet">Закрыть</button>
</section>
```

```css
.day-sheet {
  position: fixed;
  z-index: 20;
  inset: auto 0 0;
  max-height: min(72dvh, 620px);
  overflow: auto;
  padding: 22px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -12px 40px rgb(0 0 0 / .14);
  transform: translateY(0);
  animation: sheet-in .22s ease-out;
}
@keyframes sheet-in {
  from { transform: translateY(18px); opacity: .7; }
  to   { transform: translateY(0); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .day-sheet { animation: none; }
}
```

```js
const opener = document.querySelector('#open-day-sheet');
const sheet = document.querySelector('#day-sheet');
const closer = document.querySelector('#close-day-sheet');

function closeDaySheet() {
  sheet.hidden = true;
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
}
opener.addEventListener('click', () => {
  sheet.hidden = false;
  opener.setAttribute('aria-expanded', 'true');
  closer.focus();
});
closer.addEventListener('click', closeDaySheet);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !sheet.hidden) closeDaySheet();
});
```

Это демонстрационный фрагмент: перед переносом в `index.html` нужно встроить его в существующий рендер и связать выбранную дату с текущей моделью данных. Не создавать второй источник задач.

## Пример 2. Переключатель «День / Неделя / Месяц»

**Референс:** Amie, [1551272824 — Calendar View Picker Sheet](https://github.com/21ar/open-ui/blob/main/guides/references/1551272824/DESIGN.md). В записи выбор режима сделан сегментированным переключателем внутри нижней панели; после выбора панель закрывается, а календарь обновляет представление.

```html
<div class="view-switch" role="group" aria-label="Вид календаря">
  <button type="button" aria-pressed="true" data-view="day">День</button>
  <button type="button" aria-pressed="false" data-view="week">Неделя</button>
  <button type="button" aria-pressed="false" data-view="month">Месяц</button>
</div>
```

```css
.view-switch {
  display: inline-flex;
  gap: 3px;
  padding: 4px;
  border-radius: 14px;
  background: var(--bg);
}
.view-switch button {
  border: 0;
  border-radius: 10px;
  padding: 8px 12px;
  color: var(--mut);
  background: transparent;
}
.view-switch button[aria-pressed="true"] {
  color: var(--on);
  background: var(--ink);
}
```

```js
document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-view]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
    // Здесь вызывается существующая функция отрисовки календаря:
    renderCalendar(button.dataset.view);
  });
});
```

`renderCalendar` здесь — точка интеграции, а не новая функция, которую следует добавлять вслепую. Нужно использовать фактическое имя и текущую логику проекта.

## Пример 3. Переход из календаря к событию

**Референс:** Apple Calendar, [1637014975 — Buttons Morph Interaction](https://github.com/21ar/open-ui/blob/main/guides/references/1637014975/DESIGN.md). При открытии события служебные кнопки навигации уходят на второй план, а кнопка «Назад» и содержимое события появляются. Важный принцип — сохранить визуальный якорь и переносить фокус только после того, как экран деталей доступен.

Для веб-планера это можно сделать через состояние класса, не меняя DOM целиком:

```css
.calendar-view,
.event-view {
  transition: opacity .18s ease, transform .18s ease;
}
.event-view[hidden] { display: none; }
.view.is-opening .calendar-view {
  opacity: 0;
  transform: translateY(-4px);
}
.view.is-opening .event-view {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  .calendar-view, .event-view { transition: none; }
}
```

При реализации следует оставить заголовок/дату события визуальным якорем, дать понятную кнопку возврата и вернуть фокус на исходную ячейку календаря. Для этого примера конкретная структура экранов должна соответствовать уже существующей разметке — не добавлять дублирующие вкладки или маршруты.

## Пример 4. Сворачиваемый список

**Референс:** Amie, [1317709420 — List Accordion and Menu Sheet](https://github.com/21ar/open-ui/blob/main/guides/references/1317709420/DESIGN.md). Заголовок списка раскрывает дополнительные элементы; выбор другого списка закрывает раскрытие. Для планера этот паттерн подходит для компактного показа групп задач/привычек, если такое изменение будет отдельно запрошено.

```html
<button type="button" class="list-toggle"
        aria-expanded="false" aria-controls="task-groups">
  Категории <span aria-hidden="true">⌄</span>
</button>
<div id="task-groups" hidden>
  <!-- Существующие категории; не дублировать данные -->
</div>
```

```js
const toggle = document.querySelector('.list-toggle');
const groups = document.querySelector('#task-groups');
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  groups.hidden = expanded;
});
```

## Правила применения к этому проекту

- Не устанавливать Open UI через `npm`: это каталог примеров, а не runtime-библиотека.
- Не скачивать весь архив (репозиторий содержит большие медиа-коллекции); читать только выбранные руководства и записи.
- Не подключать чужие изображения/видео к пользовательскому интерфейсу. Использовать их только как исследовательские референсы.
- Не менять дизайн-токены, структуру вкладок, хранение данных, Supabase-синхронизацию или существующие сценарии без отдельного требования.
- Любой новый жест должен иметь доступную кнопку/клавиатурный путь. Проверять мобильную ширину и `prefers-reduced-motion`.
- Сначала показать локальный дифф и проверить конкретный сценарий; не переписывать весь файл ради одного эффекта.
