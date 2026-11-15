const fontFamily = document.getElementById('fontFamily');
const fontFamilyDropdown = document.querySelector('.font-family-dropdown');
const editor = document.querySelector('.editor');
const tabs = ['home', 'view', 'insert', 'layout', 'design'];

const fontFamilies = [
    { name: "Arial" , font: 'arial' },
    { name: "Times New Roman" , font: 'times-new-roman' },
    { name: "Roboto" , font: 'roboto' },
    { name: "Style Script" , font: 'style-script-regular' },
    { name: 'Prosto One', font: 'prosto-one-regular' },
];

let selectedIndex = -1;

// 2. Refactored Tab Logic
function switchTab(activeTabName) {
    tabs.forEach(name => {
        const tabBtn = document.querySelector(`.${name}`);
        const stylingDiv = document.querySelector(`.${name}-styling`);
        if (tabBtn && stylingDiv) {
            const isActive = name === activeTabName;
            tabBtn.style.backgroundColor = isActive ? 'white' : 'transparent';
            stylingDiv.style.display = isActive ? 'block' : 'none';
        }
    });
}

tabs.forEach(name => {
    document.querySelector(`.${name}`)?.addEventListener('click', () => switchTab(name));
});

// 3. Improved Font Search & Navigation
function searchFontFamilies() {
    const query = fontFamily.value.trim().toLowerCase();
    fontFamilyDropdown.innerHTML = '';
    fontFamilyDropdown.style.display = 'grid';
    selectedIndex = -1;

    const filtered = query === '' 
        ? fontFamilies 
        : fontFamilies.filter(f => f.name.toLowerCase().includes(query));

    if (filtered.length === 0) {
        fontFamilyDropdown.textContent = 'No results found.';
    } else {
        filtered.forEach(item => {
            const p = document.createElement('p');
            p.textContent = item.name;
            p.classList.add(item.font);
            editor.classList.add(item.font);
            // Use mousedown to ensure it fires before the input's blur
            p.addEventListener('mousedown', () => {
                fontFamily.value = item.name;
                fontFamilyDropdown.style.display = 'none';
            });
            fontFamilyDropdown.appendChild(p);
        });
    }
}

fontFamily?.addEventListener('input', searchFontFamilies);
fontFamily?.addEventListener('focus', searchFontFamilies);
fontFamily?.addEventListener('blur', () => {
    fontFamilyDropdown.style.display = 'none';
});

fontFamily?.addEventListener('keydown', (e) => {
    const items = fontFamilyDropdown.querySelectorAll('p');
    if (items.length === 0) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        // Clear previous style
        if (selectedIndex >= 0) {
            items[selectedIndex].style.border = 'none';
            items[selectedIndex].style.borderLeft = 'none';
        }

        if (e.key === 'ArrowDown') {
            selectedIndex = (selectedIndex + 1) % items.length;
        } else {
            selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        }

        // Apply new style
        fontFamily.value = items[selectedIndex].textContent;
        items[selectedIndex].style.border = '1px solid black';
        items[selectedIndex].style.borderLeft = '3px solid black';
        items[selectedIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
        fontFamily.value = items[selectedIndex].textContent;
        fontFamilyDropdown.style.display = 'none';
        fontFamily.blur();
    }
});