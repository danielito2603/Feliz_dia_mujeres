const dictionary = {
    liz: {
        role: "Para la reina de mi vida",
        name: "Liz (Mamá)",
        message: "No hay palabras suficientes para describir la obra de arte que eres, mamá. Tu amor es el refugio donde siempre encuentro paz y tus sacrificios invisibles son mi mayor ejemplo. Hoy te celebro como la mujer más extraordinaria y mi primer gran amor. ¡Feliz Día de la Mujer!",
        specialHearts: true
    },
    serafina: {
        role: "Para la matriarca de oro",
        name: "Serafina (Abuela)",
        message: "Abuelita, eres el poema más hermoso y vivo de nuestra familia. Tus años son sinónimo de sabiduría, y tus abrazos son el lugar más cálido del mundo. Gracias por ser la raíz fuerte y tierna que sostiene nuestra historia. ¡Feliz Día de la gran Mujer que eres!",
        specialHearts: true
    },
    paola: {
        role: "Para mi gran Hermana",
        name: "Paola",
        message: "¡Feliz día, hermanita querida! Me llena de un orgullo infinito ver la mujer tan fuerte, valiente y luchadora en la que te has convertido. Siempre estaré a tu lado, aplaudiendo tus grandes metas y apoyándote en cada paso que des. ¡Te quiero de aquí hasta las estrellas y más allá!"
    },
    cielo: {
        role: "Para mi bella Hermana",
        name: "Cielo",
        message: "¡Feliz día, hermanita hermosa! Eres una chispa infaltable de luz en nuestras vidas. Admiro muchísimo tu brillo único y esa maravillosa y tenaz capacidad que tienes de salir siempre adelante. Nunca dejes de iluminar al mundo. ¡Te quiero con todo mi corazón!"
    },
    susi: {
        role: "Para mi maravillosa Tía",
        name: "Susi",
        message: "Tía querida, tu alegría que contagia, tu energía positiva a mil y tu bondad inmensa hacen que el mundo de quienes te rodeamos sea muchísimo mejor. Gracias por tus consejos exactos y todo tu inmenso cariño. ¡Que tengas un Día de la Mujer tan fabuloso y extraordinario como tú!"
    },
    madhuri: {
        role: "Para mi linda Prima",
        name: "Madhuri",
        message: "¡Feliz Día de la Mujer, prima preciosa! Que la vida te siga sorprendiendo hoy y siempre de formas maravillosas. Eres una mujer muy valiosa, fuerte, imparable y con un corazón súper noble. Sigue firme hacia tus sueños siempre, ¡te quiero muchísimo!"
    },
    ester: {
        role: "Para mi dulce Prima",
        name: "Ester",
        message: "¡Feliz Día de la Mujer, prima querida! Eres una persona verdaderamente excepcional, dulce, radiante y llena de una nobleza que admiro un montón. Que este día sea tan mágico, alegre y hermoso como lo eres tú. ¡Te mando un abrazo gigantesco, te quiero!"
    }
};

const defaultData = {
    role: "Para una mujer espectacular",
    message: "¡Feliz Día de la Mujer! Celebro enormemente tu existencia, tu fortaleza inquebrantable y toda esa luz inagotable que compartes con este mundo. Que hoy y cada día de tu vida seas inmensamente feliz y conquistes cada cosita que tu corazón anhele."
};

function normalizeName(name) {
    return name.trim().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.getElementById('name-input');
    const submitBtn = document.getElementById('submit-btn');
    const errorMsg = document.getElementById('error-msg');
    const greetingCard = document.getElementById('greeting-card');
    const messageCard = document.getElementById('message-card');
    const backBtn = document.getElementById('back-btn');

    const roleTitle = document.getElementById('role-title');
    const personName = document.getElementById('person-name');
    const personalMessage = document.getElementById('personal-message');

    function showMessage() {
        const rawName = inputField.value;
        const name = normalizeName(rawName);

        if (!name) {
            errorMsg.textContent = "¡Uy! Olvidaste escribir tu nombre para tu sorpresa.";
            errorMsg.classList.add('show');
            return;
        }

        errorMsg.classList.remove('show');

        let data;
        let finalName = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();

        let foundKey = Object.keys(dictionary).find(key => name.includes(key));

        if (foundKey) {
            data = dictionary[foundKey];
            finalName = data.name;
        } else {
            data = defaultData;
            data.name = finalName;
        }

        roleTitle.textContent = data.role;
        personName.textContent = finalName;
        personalMessage.textContent = data.message;

        greetingCard.classList.add('fade-out');

        setTimeout(() => {
            greetingCard.style.display = 'none';
            messageCard.style.display = 'block';

            setTimeout(() => {
                messageCard.classList.remove('hidden');
                messageCard.classList.add('fade-in');
            }, 50);

            triggerConfetti(data.specialHearts);
        }, 600);
    }

    function hideMessage() {
        messageCard.classList.remove('fade-in');
        messageCard.classList.add('fade-out');

        setTimeout(() => {
            messageCard.style.display = 'none';
            messageCard.classList.add('hidden');
            greetingCard.style.display = 'block';

            setTimeout(() => {
                greetingCard.classList.remove('fade-out');
                inputField.value = '';
                inputField.focus();
            }, 50);
        }, 600);
    }

    submitBtn.addEventListener('click', showMessage);
    backBtn.addEventListener('click', hideMessage);

    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            showMessage();
        }
    });

    // Nuevo efecto de partículas increíble con flores y corazones
    function triggerConfetti(isSpecial) {
        const count = isSpecial ? 75 : 55;
        for (let i = 0; i < count; i++) {
            setTimeout(() => createParticle(isSpecial), i * (isSpecial ? 15 : 20));
        }
    }

    function createParticle(isSpecial) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        document.body.appendChild(particle);

        const isHeart = isSpecial && Math.random() > 0.6;
        const isFlower = !isHeart && Math.random() > 0.2; // Alta probabilidad de flor!

        if (isHeart) {
            particle.innerHTML = '❤️';
            particle.style.fontSize = `${Math.random() * 20 + 20}px`;
            particle.style.background = 'transparent';
            particle.style.boxShadow = 'none';
        } else if (isFlower) {
            const flowers = ['🌸', '🌺', '🌻', '🌼', '🌷', '🌹'];
            particle.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];
            particle.style.fontSize = `${Math.random() * 20 + 15}px`;
            particle.style.background = 'transparent';
            particle.style.boxShadow = 'none';
        } else {
            const size = Math.random() * 8 + 4;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            const colors = ['#ff4d85', '#ffffff', '#ffb3c6', '#ff75a0', '#ff0055', '#ff99cc'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 10px rgba(255,255,255,0.7)';
        }

        particle.style.position = 'absolute';
        particle.style.top = '50%';
        particle.style.left = '50%';
        particle.style.opacity = '1';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '100';

        const angle = Math.random() * Math.PI * 2;
        const velocity = (isHeart || isFlower ? 110 : 80) + Math.random() * 200;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 120; // Float upwards deeply
        const rot = Math.random() * 360;

        particle.animate([
            { transform: `translate(-50%, -50%) scale(0) rotate(0deg)`, opacity: 0 },
            { transform: `translate(-50%, -50%) scale(1.3) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.9) rotate(${rot}deg)`, opacity: 0 }
        ], {
            duration: 1800 + Math.random() * 1800,
            easing: 'cubic-bezier(0.15, 0.85, 0.35, 1)'
        }).onfinish = () => particle.remove();
    }
});
