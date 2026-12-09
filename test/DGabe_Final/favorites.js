

const galleryGrid = document.getElementById('galleryGrid');

fetch("data.json").
    then(res => res.json()).
    then(sections => {
        // Favorite gallery creator code; only one unlabeled section is ever used
        const gallerySection = document.createElement('section');
        const photoGrid = document.createElement('div');
        photoGrid.className = 'photoGrid';
        sections.forEach(section => {
            section.photos.forEach(photo => {
                if (localStorage.getItem(photo.src) === "true") {
                    const figure = document.createElement('figure');
                    const img = document.createElement('img');
                    const caption = document.createElement('figcaption');
                    const button = document.createElement('button');
                    img.src = photo.src;
                    img.alt = photo.alt;

                    caption.textContent = photo.cap;
                    button.textContent = '⭐';
                    button.id = photo.src;
                    button.addEventListener('click', () => toggleFavorite(photo.src, figure));

                    if (localStorage.getItem(photo.src) === "true") {
                        button.classList.add('favorite');
                    }
                    figure.appendChild(img);
                    figure.appendChild(caption);
                    figure.appendChild(button);
                    photoGrid.appendChild(figure);
                }
            });
        });

        if (photoGrid.children.length > 0) {
            gallerySection.className = 'gallerySection';
            gallerySection.appendChild(photoGrid);
            galleryGrid.appendChild(gallerySection);
        } else {
            showNoFavoritesMessage();
        }
    }).catch(err => {
        // Error handling if fetch fails or JSON is invalid
        galleryGrid.textContent = 'Could not load gallery.';
        console.error(err);
    });

    // Allows toggling of favorites on favorites.html, also changing their color
function toggleFavorite(photoSource, figure) {
    const button = document.getElementById(photoSource);
    button.classList.toggle('favorite');
    localStorage.removeItem(photoSource);
    const photoGrid = figure.closest('.photoGrid');
    figure.remove();

    // Live-created gallery, so if no favorites present, it displays this
    if (photoGrid && photoGrid.children.length === 0) {
        photoGrid.closest('.gallerySection').remove();
        showNoFavoritesMessage();
    }
}

// Simple function for the above
function showNoFavoritesMessage() {
    if (document.getElementById('noFavoritesMessage')) {
        return;
    }

    const message = document.createElement('p');
    message.id = 'noFavoritesMessage';
    message.textContent = 'No favorites to display.';
    galleryGrid.appendChild(message);
}