
function updateURLParams(params) {
    // 1. Get current URL parameters
    const url = new URL(window.location);
    
    // 2. Loop through the object and update each parameter
    Object.keys(params).forEach(key => {
        if (params[key] === null || params[key] === undefined) {
            url.searchParams.delete(key); // Remove if value is null
        } else {
            url.searchParams.set(key, params[key]); // Add or Update
        }
    });

    // 3. Push to history
    window.history.pushState({}, '', url);
}

function handleCategoryClick(categoryBtn){
    if(categoryBtn.innerText === "All Task"){
        updateURLParams({category: null})
    }else{
        updateURLParams({category: `${categoryBtn.innerText}`})
    }

    const container = document.getElementById('allCategoryListContainer');

    container.querySelector('.active-project').classList.remove('active-project');
    categoryBtn.classList.add('active-project');
}

function handleStatusClick(statusBtn){
    console.log()
    if(statusBtn.getAttribute('data_filter') === "all"){
        updateURLParams({status: null})
    }else{
        updateURLParams({status: `${statusBtn.getAttribute('data_filter')}`})
    }
    const filterBtn = document.getElementById('filterBtn');
    filterBtn.querySelector('.active').classList.remove('active');
    statusBtn.classList.add('active');
}