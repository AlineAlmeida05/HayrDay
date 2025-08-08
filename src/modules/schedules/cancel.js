import { schedulesDay } from "./load.js";
import { scheduleCancel } from "../../services/schedule-cancel.js";

const periods = document.querySelectorAll('.period');


//gera evento de clique para cada lista (manhã, tarde, noite)
periods.forEach((period) => {

    period.addEventListener('click', async (event) => {
        if(event.target.classList.contains("cancel-icon")) {
            //oobtém a li pai do elemento clicado
            const item = event.target.closest('li');

            //pega o id do elemento para remover
            const {id} = item.dataset;

            //confirma que o id foi selecionado
            if(id) {
                //confirma se o usuário quer cancelar
                const isConfirm = confirm(
                    "Tem certeza que deseja cancelar o agendamento?"
                );
                
                if(isConfirm) {
                    //faz a requisição pra cancelar
                    await scheduleCancel({ id });

                    //recarrega a lista de agendamentos
                    schedulesDay();
                }

            }
        };
    })
})