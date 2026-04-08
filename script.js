// State
let selectedColor = '#4facfe';
let selectedTemplate = 1;
let uploadedImage = null;

// DOM Elements
const colorOptions = document.querySelectorAll('.color-option');
const templateCards = document.querySelectorAll('.template-card');
const colorPicker = document.getElementById('colorPicker');
const imageUpload = document.getElementById('imageUpload');
const imageInput = document.getElementById('imageInput');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const businessCard = document.getElementById('businessCard');
const previewName = document.getElementById('previewName');
const previewSubtitle = document.getElementById('previewSubtitle');
const previewEmail = document.getElementById('previewEmail');
const previewWebsite = document.getElementById('previewWebsite');
const previewBackName = document.getElementById('previewBackName');
const previewImage = document.getElementById('previewImage');

// Color picker
colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        colorOptions.forEach(opt => opt.classList.remove('selected'));
        option.classList.add('selected');
        selectedColor = option.dataset.color;
    });
});

// Template selection
templateCards.forEach(card => {
    card.addEventListener('click', () => {
        templateCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedTemplate = parseInt(card.dataset.template);
    });
});

// Image upload
imageUpload.addEventListener('click', () => {
    imageInput.click();
});

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            uploadedImage = event.target.result;
            previewImage.src = uploadedImage;
            previewImage.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

// Generate card
generateBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value || 'Nome Completo';
    const subtitle = document.getElementById('subtitle').value || 'Cargo/Profissão';
    const email = document.getElementById('email').value || 'email@exemplo.com';
    const website = document.getElementById('website').value || 'www.website.pt';
    
    // Update preview
    previewName.textContent = name;
    previewSubtitle.textContent = subtitle;
    previewEmail.textContent = email;
    previewWebsite.textContent = website;
    previewBackName.textContent = name;
    
    // Update colors based on template
    updateTemplateColors();
    
    // Garantir que a frente do cartão está visível
    const cardFront = businessCard.querySelector('.card-front');
    const cardBack = businessCard.querySelector('.card-back');
    cardFront.style.transform = 'rotateY(0deg)';
    cardBack.style.transform = 'rotateY(180deg)';
    
    // Show download button
    downloadBtn.style.display = 'block';
});

// Update template colors
function updateTemplateColors() {
    const frontCard = businessCard.querySelector('.card-front');
    const backCard = businessCard.querySelector('.card-back');
    
    switch(selectedTemplate) {
        case 1:
            frontCard.style.background = `linear-gradient(135deg, ${selectedColor}, ${getSecondaryColor(selectedColor)})`;
            backCard.style.background = `linear-gradient(135deg, ${getSecondaryColor(selectedColor)}, ${selectedColor})`;
            break;
        case 2:
            frontCard.style.background = `linear-gradient(135deg, ${getSecondaryColor(selectedColor)}, ${selectedColor})`;
            backCard.style.background = `linear-gradient(135deg, ${selectedColor}, ${getSecondaryColor(selectedColor)})`;
            break;
        case 3:
            frontCard.style.background = `linear-gradient(135deg, ${selectedColor}, #feca57)`;
            backCard.style.background = `linear-gradient(135deg, #feca57, ${selectedColor})`;
            break;
        case 4:
            frontCard.style.background = `linear-gradient(135deg, ${selectedColor}, #a29bfe)`;
            backCard.style.background = `linear-gradient(135deg, #a29bfe, ${selectedColor})`;
            break;
    }
}

// Helper to get secondary color
function getSecondaryColor(primary) {
    const colors = {
        '#4facfe': '#00f2fe',
        '#00f2fe': '#4facfe',
        '#43e97b': '#38f9d7',
        '#38f9d7': '#43e97b',
        '#f9d423': '#ffd700',
        '#ffd700': '#f9d423',
        '#ff6b6b': '#ff8a80',
        '#ff8a80': '#ff6b6b',
        '#6c5ce7': '#a29bfe',
        '#a29bfe': '#6c5ce7'
    };
    return colors[primary] || primary;
}

// Download card
downloadBtn.addEventListener('click', () => {
    const card = document.getElementById('businessCard');
    html2canvas(card, {
        scale: 2,
        backgroundColor: null,
        logging: false,
        useCORS: true
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'cartao-visita.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
});