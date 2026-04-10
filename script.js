function showFeedback(menuName) {
    const feedback = document.getElementById('nav-feedback');
    
    // Visual Feedback
    feedback.style.opacity = "0";
    
    setTimeout(() => {
        feedback.innerHTML = `Selected: <strong>${menuName}</strong>`;
        feedback.style.opacity = "1";
    }, 100);
}