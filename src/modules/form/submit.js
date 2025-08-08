import dayjs from "dayjs";
import { scheduleNew } from "../../services/schedule-new.js";
import { schedulesDay } from "../schedules/load.js"

const form = document.querySelector('form');
const clientName = document.getElementById("client");
const selectedDate = document.querySelector('#date');

//data atual para formatar o input date
const inputToday = dayjs(new Date()).format('YYYY-MM-DD');

//carrega a data atual e define a data mínima como a data atual
selectedDate.value = inputToday;
selectedDate.min = inputToday;


form.onsubmit = async (event) => {

  //previne o comportamento padrão do formulário de carregar a página
  event.preventDefault();

  try {
    //recuperando o nome do cliente
    const name = clientName.value.trim()

    if(!name){
      return alert("Por favor, informe o nome do cliente!");
    }

    //recuperando a data selecionada
    const hourSelected = document.querySelector('.hour-selected');

    //recuperando a data selecionada
    if(!hourSelected){
      return alert("Por favor, selecione um horário!");
    }

    //recuperar somente a hora selecionada
    const [hour] = hourSelected.innerText.split(':');


    //inserir a hora na data
    const when = dayjs(selectedDate.value).add(hour, "hour");


    //gera um ID único para o agendamento
    const id = new Date().getTime();

    //faz o agendamento
     await scheduleNew({
      id,
      name,
      when,
     });

     //recarrega os agendamentos
     await schedulesDay();

     //limpa o input de nome do cliente
     clientName.value = '';

  }catch (error) {
    alert("Não foi possível realizar o Agendamento!");
    console.log(error);
  }


}