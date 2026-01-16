// JavaScript för framtida funktionalitet

document.addEventListener('DOMContentLoaded', function() {
    console.log('Sidan är laddad');
    
    const rectangles = document.querySelectorAll('.rectangle');
    const header = document.querySelector('header h1');
    let activeInterval = null;
    let lastActiveRect = null;
    let changeCount = 0;
    let maxChanges = 0;
    
    // Hämta alla aktiverade rektanglar (inte inaktiva)
    function getActiveRectangles() {
        return Array.from(rectangles).filter(rect => !rect.classList.contains('inactive'));
    }
    
    // Funktion för att välja en ny aktiv rektangel
    function selectNewActive() {
        const activeRects = getActiveRectangles();
        
        // Om det inte finns några aktiverade rektanglar, stoppa animationen
        if (activeRects.length === 0) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            return;
        }
        
        // Ta bort aktiv klass från alla rektanglar
        rectangles.forEach(rect => rect.classList.remove('active'));
        
        // Välj en random rektangel från de aktiverade som inte är samma som förra
        let newRect;
        do {
            const randomIndex = Math.floor(Math.random() * activeRects.length);
            newRect = activeRects[randomIndex];
        } while (activeRects.length > 1 && newRect === lastActiveRect);
        
        // Sätt den nya som aktiv
        newRect.classList.add('active');
        lastActiveRect = newRect;
        
        // Öka räknaren
        changeCount++;
        
        // Om vi har nått max antal byten, stoppa animationen
        if (changeCount >= maxChanges) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            lastActiveRect = null;
        }
    }
    
    // Funktion för att starta animationen
    function startAnimation() {
        // Om det redan finns en aktiv interval, stoppa den först
        if (activeInterval) {
            clearInterval(activeInterval);
        }
        
        // Kontrollera att det finns aktiverade rektanglar
        const activeRects = getActiveRectangles();
        if (activeRects.length === 0) {
            return; // Inga aktiverade rektanglar, starta inte animationen
        }
        
        // Välj ett slumpmässigt antal byten mellan 4 och 8
        maxChanges = Math.floor(Math.random() * 5) + 4; // 4-8
        changeCount = 0;
        lastActiveRect = null;
        
        // Ta bort aktiv klass från alla rektanglar först
        rectangles.forEach(rect => rect.classList.remove('active'));
        
        // Välj första aktiva direkt
        selectNewActive();
        
        // Starta interval som byter var 0.5s
        activeInterval = setInterval(selectNewActive, 500);
    }
    
    // Funktion för att växla aktiv/inaktiv status på en rektangel
    function toggleRectangle(rect) {
        if (rect.classList.contains('inactive')) {
            // Aktivera rektangeln
            rect.classList.remove('inactive');
        } else {
            // Inaktivera rektangeln
            rect.classList.remove('active'); // Ta bort aktiv om den är aktiv
            rect.classList.add('inactive');
        }
    }
    
    // Lägg till klick-event på varje rektangel för att aktivera/inaktivera
    rectangles.forEach(rect => {
        rect.addEventListener('click', function(e) {
            e.stopPropagation(); // Förhindra att eventet bubblar upp
            toggleRectangle(rect);
        });
    });
    
    // Lägg till klick-event på header
    header.addEventListener('click', startAnimation);
});
