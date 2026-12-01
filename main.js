

AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        
        item.classList.toggle('active');
        
        setTimeout(() => {
            AOS.refresh();
        }, 300);
    });
});


AOS.init({
    duration: 1000,  
    once: false,      
    mirror: true,     
    offset: 120,      
    easing: 'ease-in-out' 
});