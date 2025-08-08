
export function hoursClick() {
    const hours = document.querySelectorAll('.hour-available');

    hours.forEach((available) => {
        available.addEventListener('click', (selected) => {


           // remove a classe de todos os elementos
           hours.forEach((hour) => {
                hour.classList.remove('hour-selected');
           })

           //adiciona a classe no elemento clicado
           selected.target.classList.add('hour-selected');
        })
    })

}
