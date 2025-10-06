document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path.endsWith('cars-promo-site/')) {
        initHome();
    } else if (path.includes('characters.html')) {
        initCharacters();
    } else if (path.includes('gallery.html')) {
        initGallery();
    }
});

function initHome() {
    const car = document.getElementById('car');
    const track = document.getElementById('track');
    const coinsContainer = document.getElementById('coins-container');
    const startBtn = document.getElementById('start-btn');
    const gameTimeElem = document.getElementById('game-time');
    const coinCountElem = document.getElementById('coin-count');

    let posX = 0;
    let speed = 5;
    let moveLeft = false;
    let moveRight = false;
    let gameStarted = false;
    let gameTime = 0;
    let coinCount = 0;
    let coins = [];
    let gameInterval;
    let coinSpawnTimeout;

    function createCoin() {
        const coin = document.createElement('div');
        coin.classList.add('coin');
        coin.style.position = 'absolute';
        coin.style.width = '20px';
        coin.style.height = '20px';
        coin.style.backgroundColor = 'gold';
        coin.style.borderRadius = '50%';
        coin.style.top = Math.random() * (track.clientHeight - 20) + 'px';
        coin.style.left = Math.random() * (track.clientWidth - 20) + 'px';
        coinsContainer.appendChild(coin);
        coins.push(coin);
    }

    function spawnCoinRandomly() {
        if (!gameStarted) return;
        createCoin();
        const nextSpawn = Math.random() * 4000 + 3000; // 3-7 seconds
        coinSpawnTimeout = setTimeout(spawnCoinRandomly, nextSpawn);
    }

    function checkCoinCollision() {
        const carRect = car.getBoundingClientRect();
        coins = coins.filter(coin => {
            const coinRect = coin.getBoundingClientRect();
            const overlap = !(carRect.right < coinRect.left ||
                              carRect.left > coinRect.right ||
                              carRect.bottom < coinRect.top ||
                              carRect.top > coinRect.bottom);
            if (overlap) {
                coin.remove();
                coinCount++;
                coinCountElem.textContent = coinCount;
                return false;
            }
            return true;
        });
    }

    function animate() {
        if (!gameStarted) {
            requestAnimationFrame(animate);
            return;
        }
        if (moveLeft) posX -= speed;
        if (moveRight) posX += speed;

        // Boundaries for car inside track
        posX = Math.max(0, Math.min(track.clientWidth - car.offsetWidth, posX));

        car.style.left = posX + 'px';

        checkCoinCollision();

        requestAnimationFrame(animate);
    }

    // Add vertical position and movement for car
    let posY = track.clientHeight - car.offsetHeight;
    let moveUp = false;
    let moveDown = false;

    function animateVertical() {
        if (!gameStarted) {
            requestAnimationFrame(animateVertical);
            return;
        }
        if (moveUp) posY -= speed;
        if (moveDown) posY += speed;

        // Boundaries for car inside track vertically
        posY = Math.max(0, Math.min(track.clientHeight - car.offsetHeight, posY));

        car.style.top = posY + 'px';

        requestAnimationFrame(animateVertical);
    }

    animateVertical();

    document.addEventListener('keydown', (e) => {
        if (!gameStarted) return;
        if (e.key === 'ArrowUp') moveUp = true;
        else if (e.key === 'ArrowDown') moveDown = true;
    });

    document.addEventListener('keyup', (e) => {
        if (!gameStarted) return;
        if (e.key === 'ArrowUp') moveUp = false;
        else if (e.key === 'ArrowDown') moveDown = false;
    });

    function startGame() {
        if (gameStarted) return;
        gameStarted = true;
        startBtn.style.display = 'none';
        gameTime = 0;
        coinCount = 0;
        coinCountElem.textContent = coinCount;
        gameTimeElem.textContent = gameTime;
        coins.forEach(c => c.remove());
        coins = [];
        gameInterval = setInterval(() => {
            gameTime++;
            gameTimeElem.textContent = gameTime;
        }, 1000);
        spawnCoinRandomly();
        animate();
    }

    function stopGame() {
        gameStarted = false;
        clearInterval(gameInterval);
        clearTimeout(coinSpawnTimeout);
        coins.forEach(c => c.remove());
        coins = [];
        startBtn.style.display = 'block';
    }

    startBtn.addEventListener('click', startGame);

    document.addEventListener('keydown', (e) => {
        if (!gameStarted) return;
        if (e.key === 'ArrowLeft') moveLeft = true;
        else if (e.key === 'ArrowRight') moveRight = true;
        else if (e.key === 'ArrowUp') moveUp = true;
        else if (e.key === 'ArrowDown') moveDown = true;
    });

    document.addEventListener('keyup', (e) => {
        if (!gameStarted) return;
        if (e.key === 'ArrowLeft') moveLeft = false;
        else if (e.key === 'ArrowRight') moveRight = false;
        else if (e.key === 'ArrowUp') moveUp = false;
        else if (e.key === 'ArrowDown') moveDown = false;
    });
}

function initCharacters() {
    const characters = document.querySelectorAll('.character');
    const descName = document.getElementById('desc-name');
    const descText = document.getElementById('desc-text');
    const descImg = document.getElementById('desc-img');
    const modal = document.getElementById('character-modal');
    const modalClose = document.getElementById('modal-close');
    let selectedIndex = 0;

    const descriptions = {
        "Lightning McQueen": {
            name: "Молния Маккуин",
            text: "Главный герой мультфильма, гоночный автомобиль, амбициозный и уверенный в себе. Стремится стать чемпионом и учится дружбе.",
            img: "https://sneg.top/uploads/posts/2023-06/1687987122_sneg-top-p-tachki-ava-multik-krasivo-9.jpg"
        },
        "Mater": {
            name: "Мэтр",
            text: "Лучший друг Молнии, старый эвакуатор с добрым сердцем и чувством юмора. Помогает Молнии понять важность дружбы.",
            img: "https://avatars.mds.yandex.net/i?id=1c29177cf1620da0a37576dd175d7230_l-16397087-images-thumbs&n=13"
        },
        "Sally": {
            name: "Салли Каррера",
            text: "Юрист и владелица отеля в Радиатор-Спрингс. Молния влюбляется в неё, она поддерживает его и помогает адаптироваться.",
            img: "https://wallpapers.com/images/hd/disney-cars-1920-x-1080-background-dlrvim3pq2x3wz6v.jpg"
        },
        "Doc Hudson": {
            name: "Док Хадсон",
            text: "Бывший чемпион гонок и мудрый наставник Молнии. Помогает ему понять, что важнее не победа, а честная игра.",
            img: "https://avatars.mds.yandex.net/i?id=d6a35e6067509a97256c1b6e889bb0c4_l-5214808-images-thumbs&n=13"
        },
        "Ramone": {
            name: "Рамон",
            text: "Художник и владелец автомастерской, известен своим стилем и креативностью. Друг Молнии и жителей Радиатор-Спрингс.",
            img: "https://distribution.faceit-cdn.net/images/ca27b789-80c5-4b44-9e0c-4cc7af538cb2.jpeg"
        },
        "Flo": {
            name: "Фло",
            text: "Владелица кафе и заправки в Радиатор-Спрингс. Заботится о гостях и поддерживает атмосферу города.",
            img: "https://i.pinimg.com/474x/37/ec/9f/37ec9f69c07943105003ef8bd242e763.jpg"
        }
    };

    function openModal(index) {
        const charName = characters[index].getAttribute('data-name');
        if (descriptions[charName]) {
            descName.textContent = descriptions[charName].name;
            descText.textContent = descriptions[charName].text;
            descImg.src = descriptions[charName].img;
            descImg.alt = descriptions[charName].name;
            modal.style.display = 'block';
        }
    }

    function closeModal() {
        modal.style.display = 'none';
    }

    characters.forEach((char, index) => {
        char.addEventListener('click', () => {
            animateBounce(char);
            selectedIndex = index;
            openModal(index);
        });
    });

    modalClose.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    function animateBounce(element) {
        element.style.transform = 'scale(1.2)';
        setTimeout(() => element.style.transform = 'scale(1)', 300);
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' && selectedIndex > 0) selectedIndex--;
        else if (e.key === 'ArrowRight' && selectedIndex < characters.length - 1) selectedIndex++;
        else if (e.key === 'ArrowUp' && selectedIndex >= 3) selectedIndex -= 3;
        else if (e.key === 'ArrowDown' && selectedIndex < characters.length - 3) selectedIndex += 3;
        else if (e.key === 'Enter') {
            animateBounce(characters[selectedIndex]);
            openModal(selectedIndex);
        }
    });
}

function initGallery() {
    const images = document.querySelectorAll('.gallery-img');
    let currentIndex = 0;
    let playing = true;
    let interval;

    function showImage(index) {
        images.forEach((img, i) => {
            img.classList.toggle('active', i === index);
        });
    }
    showImage(0);

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    function startSlideshow() {
        interval = setInterval(nextImage, 2000);
    }

    function stopSlideshow() {
        clearInterval(interval);
    }

    if (playing) startSlideshow();

    document.addEventListener('click', () => {
        playing = !playing;
        if (playing) startSlideshow();
        else stopSlideshow();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevImage();
        else if (e.key === 'ArrowRight') nextImage();
        else if (e.key === ' ') {
            e.preventDefault();
            playing = !playing;
            if (playing) startSlideshow();
            else stopSlideshow();
        }
    });
}
