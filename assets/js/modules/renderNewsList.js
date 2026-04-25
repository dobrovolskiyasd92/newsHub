async function getNewsList() {
    return await fetch('http://localhost:3000/posts').then(res => res.json());
}

async function renderNewsList() {
    const listItems = await getNewsList();
    listItems.forEach(function item({title, newsBody, views}) {
        const newsBlock = document.querySelector('.newsBlock')
        const rootEl = document.createElement('article');
        const titleEl = document.createElement('h3');
        titleEl.textContent = title;

        const newsBodyEl = document.createElement('p');
        newsBodyEl.textContent = newsBody;

        const viewsEl = document.createElement('p');
        viewsEl.textContent = views;

        newsBlock.append(rootEl);
        rootEl.append(titleEl, newsBodyEl, viewsEl);
    })
}

export default renderNewsList;