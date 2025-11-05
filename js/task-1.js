    const categoriesList = document.querySelector('#categories');
    const categoryItems = categoriesList.querySelectorAll('.item');

    console.log(`Кількість категорій: ${categoryItems.length}`);

    categoryItems.forEach(item => {
        const title = item.querySelector('h2').textContent;
        const elements = item.querySelectorAll('ul li').length;
        console.log(`Категорія: ${title}, Кількість елементів: ${elements}`);
    });

