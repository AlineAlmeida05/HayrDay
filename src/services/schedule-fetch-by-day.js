import dayjs from "dayjs";
import { apiConfig } from "./api-config.js";

export async function scheduleFetchByDay({ date }) {
    try {
       // faz a requisição
        const response = await fetch(`${apiConfig.baseUrl}/schedules`)

        //converte para JSON
        const data = await response.json();


        //filtra os agendamentos pelo dia selecionado
        const dailySchedules = data.filter((schedule) =>
            dayjs(date).isSame(schedule.when, 'day')
    );
    const idsDoDia = dailySchedules.map(s => s.id);

    return dailySchedules;

    } catch (error) {
        console.error(error);
        alert("Não foi possível buscar os agendamentos para o dia selecionado.");
    }
}