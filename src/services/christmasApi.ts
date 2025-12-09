// src/services/christmasApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// 1. Описываем тип данных, которые вернёт сервер
export interface TimeLeft {
 days: number;
 hours: number;
 minutes: number;
 seconds: number;
}
// 2. Создаём API-сервис
export const christmasApi = createApi({
 // Уникальное имя для этого API в Redux
 reducerPath: "christmasApi",
 // Базовый URL для всех запросов
 baseQuery: fetchBaseQuery({
 baseUrl: "https://christmascountdown.live",
 }),
 // Описание доступных endpoints (запросов)
 endpoints: (builder) => ({
 // 3. Endpoint: запрос на получение времени до Рождества
 getTimeLeft: builder.query<TimeLeft, void>({
 // относительный путь к ресурсу
 query: () => "/api/timeleft",
 }),
 }),
});

// 4. Автоматически сгенерированный хук для запроса

export const { useGetTimeLeftQuery } = christmasApi;




// Пояснения по коду:
// 1. interface TimeLeft
// Описывает структуру объекта, который мы ожидаем от API:
// {
//  days: number;
//  hours: number;
//  minutes: number;
//  seconds: number;
// }
// 2. createApi
// Мы создаём “API-сервис” с помощью RTK Query:
// reducerPath: "christmasApi" — имя редьюсера в store.
// baseQuery: fetchBaseQuery({ baseUrl }) — базовая настройка, чтобы не писать
// полный адрес каждый раз.
// endpoints: (builder) => ({ ... }) — здесь мы описываем все запросы.
// 3. getTimeLeft: builder.query<TimeLeft, void>(...)
// <TimeLeft, void> — первый тип: что вернёт сервер; второй — тип
// аргумента (у нас нет аргументов, поэтому void ).
// query: () => "/api/timeleft" — путь относительно baseUrl .
// 4. useGetTimeLeftQuery
// RTK Query автоматически создаёт хук для этого endpoint.
// В компоненте мы сможем написать:
// const { data, isLoading, error } = useGetTimeLeftQuery();