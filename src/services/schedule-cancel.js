import { apiConfig } from "./api-config.js";

export async function scheduleCancel({ id }) {
    console.log(id);
    try {
        // Verifica se o agendamento existe
        const getResponse = await fetch(`${apiConfig.baseUrl}/schedules/${id}`);
        if (!getResponse.ok) {
            alert("Agendamento não encontrado.");
            return;
        }

        // Se existir, faz o DELETE
        const deleteResponse = await fetch(`${apiConfig.baseUrl}/schedules/${id}`, {
            method: 'DELETE',
        });

        if (deleteResponse.ok) {
            alert("Agendamento cancelado com sucesso!");
        } else {
            alert("Não foi possível cancelar o agendamento. Tente novamente mais tarde.");
        }
    } catch (error) {
        console.log(error);
        alert("Não foi possível cancelar o agendamento. Tente novamente mais tarde.");
    }
}