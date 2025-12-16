function displayCurrentDateTime() {
    const now = new Date(); 
    
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    };
    
    const formattedDateTime = now.toLocaleDateString('ar-EG', options);
    
    const dateElement = document.getElementById('current-date');
    
    if (dateElement) {
        dateElement.textContent = formattedDateTime;
    }
}

displayCurrentDateTime();

setInterval(displayCurrentDateTime, 1000);