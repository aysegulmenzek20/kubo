document.addEventListener('DOMContentLoaded', () => {
    const heartPulse = document.querySelector('.heart-pulse');
    const loveCard = document.querySelector('.love-card');

    heartPulse.addEventListener('click', () => {
        // Mevcut kalp animasyonunu durdur
        heartPulse.style.animation = 'none';
        
        // "Nah" emojisi oluştur
        const nahEmoji = document.createElement('span');
        nahEmoji.textContent = '🖕'; // Nah emojisi
        nahEmoji.classList.add('nah-emoji');

        // Emojiyi kalp ile aynı yere veya yakın bir yere yerleştir
        const heartRect = heartPulse.getBoundingClientRect();
        nahEmoji.style.position = 'absolute';
        nahEmoji.style.left = `${heartRect.left + heartRect.width / 2 - 20}px`; // Ortala
        nahEmoji.style.top = `${heartRect.top + window.scrollY - 50}px`; // Kalbin biraz üstüne
        nahEmoji.style.fontSize = '3em'; // Büyük olsun
        nahEmoji.style.opacity = '0'; // Başlangıçta görünmez
        nahEmoji.style.transition = 'all 0.5s ease-out'; // Yumuşak geçiş
        nahEmoji.style.zIndex = '1000'; // En üstte görünsün

        document.body.appendChild(nahEmoji);

        // Emojinin yavaşça belirmesi ve yukarı kayması animasyonu
        setTimeout(() => {
            nahEmoji.style.opacity = '1';
            nahEmoji.style.transform = 'translateY(-30px)'; // Biraz yukarı kaydır
        }, 10); // Küçük bir gecikme

        // Bir süre sonra emojiyi yok et
        setTimeout(() => {
            nahEmoji.style.opacity = '0';
            nahEmoji.style.transform = 'translateY(-60px)'; // Daha da yukarı kaydır ve yok et
            nahEmoji.addEventListener('transitionend', () => {
                nahEmoji.remove();
                // Orijinal kalp animasyonunu geri getir (isteğe bağlı)
                heartPulse.style.animation = 'pulse 1.5s infinite';
            });
        }, 2000); // 2 saniye sonra kaybolmaya başla
    });
});