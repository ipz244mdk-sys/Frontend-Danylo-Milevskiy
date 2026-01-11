document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
        const item = this.parentElement;
        const content = this.nextElementSibling; 
        const icon = this.querySelector('.icon');

        
        const isOpen = item.classList.contains('active');

        
        document.querySelectorAll('.accordion-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                
                const otherIcon = otherItem.firstElementChild.querySelector('.icon');
                if (otherIcon) otherIcon.textContent = '+';
            }
        });


        if (!isOpen) {
            item.classList.add('active');
            icon.textContent = '−'; 
        } else {
            item.classList.remove('active');
            icon.textContent = '+'; 
        }


        if (content && content.previousElementSibling === this) {
            console.log("Клік по заголовку, що стоїть перед контентом");
        }
    });
});