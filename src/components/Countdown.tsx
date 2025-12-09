
// src/components/Countdown.tsx
import { useEffect, useMemo, useState } from "react";
import { useGetTimeLeftQuery, type TimeLeft } from "../services/christmasApi";
import { useDispatch } from "react-redux";
import { setLastData } from "../store/timerSlice";
// 1. Функция нормализации данных
function normalize(t: TimeLeft) {
 return {
 days: Math.floor(t.days),
 hours: Math.floor(t.hours % 24),
 minutes: Math.floor(t.minutes % 60),

 seconds: Math.floor(t.seconds % 60),
 };
}
export function Countdown() {
 // 2. Получаем dispatch для отправки actions
 const dispatch = useDispatch();
 // 3. Запрашиваем данные с помощью RTK Query
 const { data } = useGetTimeLeftQuery();
 // 4. Мемоизируем нормализованное начальное время
 const initialTime = useMemo(() => {
 // Если data есть — нормализуем её
 // Если data ещё нет — возвращаем нули
 return data
 ? normalize(data)
 : { days: 0, hours: 0, minutes: 0, seconds: 0 };
 }, [data]);
 // 5. Локальное состояние для текущего отображаемого времени
 const [time, setTime] = useState(initialTime);
 // 6. Сохраняем исходные данные API в Redux при каждом обновлении data
 useEffect(() => {
 if (data) {
 dispatch(setLastData(data));
 }
 }, [data, dispatch]);
 // 7. Обновляем локальное состояние при изменении initialTime
 useEffect(() => {
 setTime(initialTime);
 }, [initialTime]);

 // 8. Тикающий таймер, который каждую секунду уменьшает время
 useEffect(() => {
 // setInterval будет вызываться каждые 1000 мс
 const id = setInterval(() => {
 setTime((prev) => {
 // Распаковываем предыдущее значение времени
 let { days, hours, minutes, seconds } = prev;
 // Логика уменьшения:
 if (seconds > 0) {
 // Если есть секунды — просто уменьшаем на 1
 seconds--;
 } else {
 // Если секунды = 0 — нужно “занять” минуту
 seconds = 59;
 if (minutes > 0) {
 minutes--;
 } else {
 // Минуты тоже 0 — “занимаем” час
 minutes = 59;
 if (hours > 0) {
 hours--;
 } else {
 // Часы тоже 0 — “занимаем” день
 hours = 23;
 if (days > 0) {
 days--;
 }
 }
 }
 }
 // Возвращаем новое состояние

 return { days, hours, minutes, seconds };
 });
 }, 1000);
 // ВАЖНО: очищаем интервал при размонтировании компонента
 return () => clearInterval(id);
 }, []);
 
// 9. Отображение результата
 
 return (
    <div style={{ fontSize: "3rem", fontWeight: "bold", textAlign: "center", marginTop: "2rem",background:"green" }}>
      🎄 До Рождества осталось:
      <br />
      {time.days} дн. {time.hours} ч. {time.minutes} мин. {time.seconds} сек.
    </div>
  );

}


// 8.2. Подробный разбор по шагам
// Импорты
// import { useEffect, useMemo, useState } from "react";
// import { useGetTimeLeftQuery, type TimeLeft } from "../services/christmasAp
// i";
// import { useDispatch } from "react-redux";
// Christmas Lab 12
// import { setLastData } from "../store/timerSlice";
// useState — локальное состояние для текущего времени отсчёта.
// useEffect — побочные эффекты: работа с API-данными и интервал.
// useMemo — мемоизация нормализованных данных.
// useGetTimeLeftQuery — хук для запроса времени до Рождества.
// useDispatch — для отправки экшена в Redux.
// setLastData — экшен для сохранения последних данных API.
// Функция normalize
// function normalize(t: TimeLeft) {
//  return {
//  days: Math.floor(t.days),
//  hours: Math.floor(t.hours % 24),
//  minutes: Math.floor(t.minutes % 60),
//  seconds: Math.floor(t.seconds % 60),
//  };
// }
// Гарантируем “красивое” время с правильными диапазонами.
// Получаем dispatch и данные с API
// const dispatch = useDispatch();
// const { data } = useGetTimeLeftQuery();
// useGetTimeLeftQuery() автоматически запускает запрос при монтировании
// компонента.
// Christmas Lab 13
// В data придёт объект TimeLeft (или undefined , пока запрос выполняется).
// Мемоизация нормализованного начального времени
// const initialTime = useMemo(() => {
//  return data
//  ? normalize(data)
//  : { days: 0, hours: 0, minutes: 0, seconds: 0 };
// }, [data]);
// useMemo пересчитает значение только при изменении data .
// Если данные ещё не пришли ( data === undefined ), возвращаем всё по нулям.
// Как только data появится — будет вычислено нормализованное начальное
// время.
// Локальное состояние времени
// const [time, setTime] = useState(initialTime);
// time — то, что мы будем показывать на экране.
// Оно будет уменьшаться каждую секунду.
// Сохранение последних данных в Redux
// useEffect(() => {
//  if (data) {
//  dispatch(setLastData(data));
//  }
// }, [data, dispatch]);
// Christmas Lab 14
// Этот эффект срабатывает каждый раз, когда меняется data .
// Если data не undefined , отправляем экшен setLastData(data) .
// Обновление локального состояния при изменении initialTime
// useEffect(() => {
//  setTime(initialTime);
// }, [initialTime]);
// Когда с сервера пришли новые данные (и, соответственно, обновился
// initialTime ), мы:
// перезаписываем локальное состояние
// тем самым “перезапускаем” обратный отсчёт от новых значений
// Логика тикающего таймера
// useEffect(() => {
//  const id = setInterval(() => {
//  setTime((prev) => {
//  let { days, hours, minutes, seconds } = prev;
//  if (seconds > 0) {
//  seconds--;
//  } else {
//  seconds = 59;
//  if (minutes > 0) {
//  minutes--;
//  } else {
//  minutes = 59;
//  if (hours > 0) {
//  hours--;
// Christmas Lab 15
//  } else {
//  hours = 23;
//  if (days > 0) {
//  days--;
//  }
//  }
//  }
//  }
//  return { days, hours, minutes, seconds };
//  });
//  }, 1000);
//  return () => clearInterval(id);
// }, []);
// Что здесь происходит:
// 1. useEffect(..., []) — запускается один раз при монтировании компонента.
// 2. setInterval — каждые 1000 ms вызывается функция.
// 3. Внутри setTime(prev => {...}) :
// Мы берём предыдущее значение времени prev .
// Если seconds > 0 , просто уменьшаем секунды.
// Если секунды были 0:
// ставим seconds = 59 и уменьшаем minutes (если они > 0)
// если и minutes = 0 — делаем то же самое с hours
// если и hours = 0 — уменьшаем days , при этом часы ставим 23,
// минуты — 59, секунды — 59.
// 4. Обязательно: return () => clearInterval(id);
// При размонтировании компонента интервал очищается.
// Christmas Lab 16
// Это предотвращает утечки памяти и ускоренное многократное
// срабатывание таймера.
// Отображение
// return (
//  <divstyle={{
//  fontSize: "3rem",
//  fontWeight: "bold",
//  textAlign: "center",
//  marginTop: "2rem",
//  }}
//  >
//  🎄 До Рождества осталось:
//  <br />
//  {time.days} дн. {time.hours} ч. {time.minutes} мин. {time.seconds} сек.
//  </div>
// );
// fontSize: "3rem" — крупный текст
// fontWeight: "bold" — жирный
// textAlign: "center" — по центру
// Простой, понятный формат: X дн. Y ч. Z мин. N сек.

