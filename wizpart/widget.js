(function() {
    // URL gde se nalazi tvoj bot (promeni port ako je drugačiji)
    const BOT_URL = 'https://wizpart-backend.onrender.com/'; 

    const iframe = document.createElement('iframe');
    iframe.src = BOT_URL;
    iframe.id = 'wizpart-bot-iframe';
    
    // Početna veličina - mala kockica (taman za dugme + malo prostora za hover animaciju)
    iframe.style.cssText = `
        position: fixed; 
        bottom: 0px; 
        right: 0px; 
        width: 140px; 
        height: 140px; 
        border: none; 
        background: transparent; 
        z-index: 999999; 
        transition: width 0.3s ease, height 0.3s ease;
    `;
    
    document.body.appendChild(iframe);

    // Slušamo komande iz bota da širimo/skupljamo iframe
    window.addEventListener('message', (event) => {
        if (event.data === 'otvoriOkvir') {
            // Širimo okvir tako da bot i njegove senke stanu bez sečenja
            iframe.style.width = '500px';
            iframe.style.height = '900px'; 
        } 
        if (event.data === 'zatvoriOkvir') {
            // Vraćamo na početnu veličinu (veličina dugmeta)
            iframe.style.width = '140px';
            iframe.style.height = '140px'; 
        }
    });

})();
