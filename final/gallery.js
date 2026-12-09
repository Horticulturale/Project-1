const galleryGrid = document.getElementById('galleryGrid');

fetch("data.json").
    then(res => res.json()).
    then(sections => {
        sections.forEach(section => {
            // Gallery creator code; sections are unique
            const gallerySection = document.createElement('section');
            const heading = document.createElement('h2');
            const about = document.createElement('p');
            const photoGrid = document.createElement('div');
            heading.textContent = section.name;
            about.textContent = section.about;
            photoGrid.className = 'photoGrid';

            section.photos.forEach(photo => {
                const figure = document.createElement('figure');
                const img = document.createElement('img');
                const caption = document.createElement('figcaption');
                const desc = document.createElement('p');
                const button = document.createElement('button');
                img.src = photo.src;
                img.alt = photo.alt;

                caption.textContent = photo.cap;
                desc.textContent = photo.desc;
                button.textContent = '⭐';
                button.id = photo.src;
                button.addEventListener('click', () => toggleFavorite(photo.src));

                if (localStorage.getItem(photo.src) === "true") {
                    button.classList.add('favorite');
                }

                figure.appendChild(img);
                figure.appendChild(caption);
                figure.appendChild(desc);
                figure.appendChild(button);
                photoGrid.appendChild(figure);
            });

            gallerySection.className = 'gallerySection';
            gallerySection.appendChild(heading);
            gallerySection.appendChild(about);
            gallerySection.appendChild(photoGrid);
            galleryGrid.appendChild(gallerySection);
        })
    })
    .catch(err => {
        // Error handling if fetch fails or JSON is invalid
        galleryGrid.textContent = 'Could not load gallery.';
        console.error(err);
    });

// Allows toggling of favorites on index.html, also changing their color
function toggleFavorite(photoSource) {
    const button = document.getElementById(photoSource);
    button.classList.toggle('favorite');
    if (localStorage.getItem(photoSource) === "true") {
        localStorage.setItem(photoSource, false);
    } else {
        localStorage.setItem(photoSource, true);
    }
}