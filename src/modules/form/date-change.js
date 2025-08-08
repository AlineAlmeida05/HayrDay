import { schedulesDay} from "../schedules/load.js";

//seleciona o campo de data
const selectedDate = document.getElementById('date');

//recarrega a lista de horários quando o input mudar
selectedDate.onchange = () => schedulesDay();