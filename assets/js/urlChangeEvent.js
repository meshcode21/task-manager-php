// A helper to create a custom event whenever the URL is pushed/replaced
const originalPushState = history.pushState;

history.pushState = function() {
    originalPushState.apply(this, arguments);
    window.dispatchEvent(new Event('urlchange'));
};

// Now you can listen to your custom 'urlchange' event
window.addEventListener('urlchange', () => {
    console.log("URL was changed by code!");
    const params = new URLSearchParams(window.location.search);
    // Update your dashboard or modal here
    currentTasksLoader();
    loadTasksInContainer(currentTasks);
});