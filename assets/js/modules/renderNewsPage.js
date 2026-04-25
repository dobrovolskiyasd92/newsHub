function renderNewsPage() {
    const rootEl = document.createElement('form')
    rootEl.setAttribute('method', 'POST');
    rootEl.setAttribute('id', 'newsBlockAdd');
    rootEl.className = 'addNewsForm';

    const titleInputTitleEl = document.createElement('span');
    titleInputTitleEl.textContent = 'addNewsTitle'

    const inputNewsTitleEl = document.createElement('input');
    inputNewsTitleEl.setAttribute('name', 'inputNewsTitle');
    inputNewsTitleEl.setAttribute('id', 'inputNewsTitle');
    inputNewsTitleEl.textContent = 'addNewsTitle'

    const titleInputNewsBodyEl = document.createElement('span');
    titleInputNewsBodyEl.textContent = 'addNewsBody'

    const inputNewsBodyEl = document.createElement('input');
    inputNewsBodyEl.setAttribute('name', 'inputNewsBody');
    inputNewsBodyEl.setAttribute('id', 'inputNewsBody');
    // inputNewsBodyEl.setAttribute('label',)
    // inputNewsBodyEl.textContent = 'addNewsBody'

    const addNewsBtnEl = document.createElement('button');
    addNewsBtnEl.setAttribute('type', 'submit');
    addNewsBtnEl.setAttribute('id', 'addNewsBtn');
    addNewsBtnEl.className = 'addNewsBtn';
    addNewsBtnEl.textContent = 'addNewsBtn';

    document.body.append(rootEl);
    rootEl.append(titleInputTitleEl, inputNewsTitleEl, titleInputNewsBodyEl, inputNewsBodyEl, addNewsBtnEl);


    postNews()

}

function postNews() {
    addEventListener('submit', (e) => {
        e.preventDefault();
    })
}

export default renderNewsPage;