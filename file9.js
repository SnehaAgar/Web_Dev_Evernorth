document.addEventListener('DOMContentLoaded', () => {

    const images = [
        'https://via.placeholder.com',
        'https://via.placeholder.com',
        'https://via.placeholder.com',
        'https://via.placeholder.com',
        'https://via.placeholder.com'
    ];

    const mainImage = document.getElementById('mainImage');
    const thumbnailContainer = document.getElementById('thumbnailContainer');

    function updateMainImage(event) {
        const clickedThumbnailSrc = event.target.src;
        
        mainImage.src = clickedThumbnailSrc;

        const currentActive = document.querySelector('.thumbnail.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }

        event.target.classList.add('active');
    }

    images.forEach((imageUrl, index) => {
        const thumbnail = document.createElement('img');
        thumbnail.src = imageUrl;
        thumbnail.alt = `Thumbnail ${index + 1}`;
        thumbnail.classList.add('thumbnail');

        thumbnail.addEventListener('click', updateMainImage);
        if (index === 0) {
            thumbnail.classList.add('active');
        }

        thumbnailContainer.appendChild(thumbnail);
    });
    mainImage.src = images[0];
});
