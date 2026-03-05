(function() {
    // 1. GDE SE NALAZI TVOJ BOT (Promeni ovo ako ti je bot na drugom portu)
    const BOT_URL = 'http://localhost:3000'; 

    const container = document.createElement('div');
    container.id = 'wizpart-bot-injector';
    
    Object.assign(container.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '440px',   
        height: '750px',  
        zIndex: '999999',
        background: 'transparent',
        overflow: 'hidden',
        pointerEvents: 'none' // Da ne blokira klikove dok se ne otvori
    });

    const iframe = document.createElement('iframe');
    iframe.src = BOT_URL;
    iframe.id = 'wizpart-bot-iframe';
    
    Object.assign(iframe.style, {
        width: '100%',
        height: '100%',
        border: 'none',
        background: 'transparent',
        pointerEvents: 'all' // Dozvoljava klikove unutar Iframe-a
    });

    iframe.setAttribute('allowtransparency', 'true');
    container.appendChild(iframe);
    document.body.appendChild(container);
})();