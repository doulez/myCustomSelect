const buttonSelect = document.querySelector('.mySelect__button');
const listSelect = document.querySelector('.mySelect__list');

buttonSelect.addEventListener('click', ()=>{
    buttonSelect.classList.toggle('mySelect__button--active')
    buttonSelect.classList.toggle('mySelect__button--activeChevron')
    listSelect.classList.toggle('mySelect__list--visible')
})

const itemSelect = document.querySelectorAll('.mySelect__item')

itemSelect.forEach((item)=>{
    item.addEventListener('click',(e)=>{
        e.stopPropagation()
        buttonSelect.textContent = item.textContent;
        const inputSelect = document.querySelector('.mySelect__input--hidden');
        inputSelect.value = item.dataset.value;
        
        buttonSelect.classList.remove('mySelect__button--active')
        buttonSelect.classList.remove('mySelect__button--activeChevron')
        listSelect.classList.remove('mySelect__list--visible')
    })
})

document.addEventListener('keydown', (e)=>{
    if(e.key === 'Tab' || e.key === 'Escape'){
        buttonSelect.classList.remove('mySelect__button--active')
        buttonSelect.classList.remove('mySelect__button--activeChevron')
        listSelect.classList.remove('mySelect__list--visible')
        buttonSelect.blur();
    }
})

document.addEventListener('click',(e)=>{
    if(e.target != buttonSelect){
        buttonSelect.classList.remove('mySelect__button--active')
        buttonSelect.classList.remove('mySelect__button--activeChevron')
        listSelect.classList.remove('mySelect__list--visible')
        buttonSelect.blur();
    }
})