document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const clickedPanel = header.closest('.accordion-panel');
            
            const isActive = clickedPanel.classList.contains('is-active');
            document.querySelectorAll('.accordion-panel').forEach(panel => {
                panel.classList.remove('is-active');
            });

            if (!isActive) {
                clickedPanel.classList.add('is-active');
            }
        });
    });
});
