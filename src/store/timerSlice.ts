// src/store/timerSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TimeLeft } from "../services/christmasApi";
// 1. Описываем состояние этого слайса
interface TimerState {
 lastData: TimeLeft | null;
}
// 2. Начальное состояние
const initialState: TimerState = {
 lastData: null,
};
// 3. Создаём slice
const timerSlice = createSlice({
 name: "timer", // имя слайса
 initialState, // начальное состояние
 reducers: {
 // 4. Редьюсер для сохранения последних данных с сервера
 setLastData(state, action: PayloadAction<TimeLeft>) {
 state.lastData = action.payload;
 },

 },
});
// 5. Экспортируем action и reducer
export const { setLastData } = timerSlice.actions;
export default timerSlice.reducer;


// Пояснение:
// TimerState — тип, описывающий состояние данного слайса.
// lastData: TimeLeft | null — здесь мы будем хранить последние данные,
// полученные с API.
// setLastData — action, который берёт объект TimeLeft и записывает его в
// состояние.

// 7. Реализация функции нормализации данных
// Данные с сервера могут быть:
// нецелыми числами
// часами/минутами не в привычном диапазоне
// Мы хотим привести их к форме:
// дни — целое число
// часы — от 0 до 23
// минуты — от 0 до 59
// секунды — от 0 до 59
// Создадим функцию:
// // Нормализация данных API
// function normalize(t: TimeLeft) {
//  return {
//  days: Math.floor(t.days),
// Christmas Lab 8
//  hours: Math.floor(t.hours % 24),
//  minutes: Math.floor(t.minutes % 60),
//  seconds: Math.floor(t.seconds % 60),
//  };
// }
// Объяснение:
// Math.floor(t.days) — отбрасываем дробную часть, если была.
// t.hours % 24 — берём остаток от деления на 24 → получаем диапазон 0–23.
// t.minutes % 60 , t.seconds % 60 — аналогично, диапазон 0–59.