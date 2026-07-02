// Like Button Feature
function toggleLike(button) {
    const icon = button.querySelector('i');
    const countSpan = button.querySelector('span');
    let currentCount = parseInt(countSpan.innerText);

    if (button.classList.contains('liked')) {
        button.classList.remove('liked');
        icon.classList.replace('fa-solid', 'fa-regular');
        countSpan.innerText = currentCount - 1;
    } else {
        button.classList.add('liked');
        icon.classList.replace('fa-regular', 'fa-solid');
        countSpan.innerText = currentCount + 1;
    }
}

// Simulated Voice Search Action for Premium Feel
function startVoice() {
    alert("🎤 माइक चालू है... कृपया बोलें (जैसे: 'किसान योजना' या 'स्कूल एडमिशन')");
}

function showAlert() {
    alert("🔐 यह सुविधा जल्द ही 'सूर्यपुरा डिजिटल कार्ड' धारकों के लिए लाइव होगी!");
}