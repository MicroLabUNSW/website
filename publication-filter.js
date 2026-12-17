(() => {
    const list = document.querySelector('#publication-list');
    if (!list) return;
    const groups = [...list.querySelectorAll('.publication-year-block')];
    const filters = document.createElement('div');
    filters.className = 'publication-year-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Filter journal articles by year');
    const status = document.createElement('p');
    status.className = 'publication-filter-status';
    status.setAttribute('role', 'status');
    const buttons = [];
    const selectYear = (year) => {
        let count = 0;
        groups.forEach((group) => {
            const match = year === 'all' || group.querySelector('.publication-year-heading span').textContent === year;
            group.hidden = !match;
            if (match) {
                count += group.querySelectorAll('.modern-publication-item').length;
                if (year !== 'all') {
                    group.querySelector('.publication-year-items').hidden = false;
                    group.querySelector('.publication-year-heading').setAttribute('aria-expanded', 'true');
                    group.querySelector('.publication-year-heading b').textContent = '−';
                }
            }
        });
        buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.year === year)));
        status.textContent = `${count} articles${year === 'all' ? ' across all years' : ` · ${year}`}`;
    };
    const years = groups.map((group) => group.querySelector('.publication-year-heading span').textContent).sort((a, b) => Number(b) - Number(a));
    ['all', ...years].forEach((year) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.year = year;
        button.textContent = year === 'all' ? 'All years' : year;
        button.setAttribute('aria-controls', 'publication-list');
        button.addEventListener('click', () => selectYear(year));
        buttons.push(button);
        filters.append(button);
    });
    list.before(filters, status);
    selectYear('all');
})();
