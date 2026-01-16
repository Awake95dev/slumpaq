// JavaScript för framtida funktionalitet

document.addEventListener('DOMContentLoaded', function() {
    console.log('Sidan är laddad');
    
    const randomSeatsButton = document.getElementById('randomSeats');
    const randomTablesButton = document.getElementById('randomTables');
    const katederButton = document.querySelector('.header-center');
    const rectangles = document.querySelectorAll('.rectangle');
    let activeInterval = null;
    let lastActiveSquare = null;
    let lastActiveRectangle = null;
    let changeCount = 0;
    let maxChanges = 0;
    let animationMode = 'seats'; // 'seats' eller 'tables'
    
    // Hämta alla kvadrater
    function getAllSquares() {
        return document.querySelectorAll('.square');
    }
    
    // Hämta alla aktiverade kvadrater (inte inaktiva)
    function getActiveSquares() {
        const squares = getAllSquares();
        return Array.from(squares).filter(square => !square.classList.contains('inactive'));
    }
    
    // Funktion för att välja en ny aktiv kvadrat
    function selectNewActive() {
        const activeSquares = getActiveSquares();
        
        // Om det inte finns några aktiverade kvadrater, stoppa animationen
        if (activeSquares.length === 0) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            return;
        }
        
        // Ta bort aktiv klass från alla kvadrater
        getAllSquares().forEach(square => square.classList.remove('active'));
        
        // Välj en random kvadrat från de aktiverade som inte är samma som förra
        let newSquare;
        do {
            const randomIndex = Math.floor(Math.random() * activeSquares.length);
            newSquare = activeSquares[randomIndex];
        } while (activeSquares.length > 1 && newSquare === lastActiveSquare);
        
        // Sätt den nya som aktiv
        newSquare.classList.add('active');
        lastActiveSquare = newSquare;
        
        // Öka räknaren
        changeCount++;
        
        // Om vi har nått max antal byten, stoppa animationen
        if (changeCount >= maxChanges) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            lastActiveSquare = null;
        }
    }
    
    // Hämta alla rektanglar
    function getAllRectangles() {
        return document.querySelectorAll('.rectangle');
    }
    
    // Hämta alla aktiverade rektanglar (rektanglar som har minst en aktiv kvadrat)
    function getActiveRectangles() {
        const allRects = getAllRectangles();
        return Array.from(allRects).filter(rect => {
            const squares = rect.querySelectorAll('.square');
            return Array.from(squares).some(square => !square.classList.contains('inactive'));
        });
    }
    
    // Funktion för att välja en ny aktiv rektangel
    function selectNewActiveRectangle() {
        const activeRects = getActiveRectangles();
        
        // Om det inte finns några aktiverade rektanglar, stoppa animationen
        if (activeRects.length === 0) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            return;
        }
        
        // Ta bort aktiv klass från alla rektanglar och kvadrater
        getAllRectangles().forEach(rect => {
            rect.classList.remove('active');
            rect.querySelectorAll('.square').forEach(square => square.classList.remove('active'));
        });
        
        // Välj en random rektangel från de aktiverade som inte är samma som förra
        let newRect;
        do {
            const randomIndex = Math.floor(Math.random() * activeRects.length);
            newRect = activeRects[randomIndex];
        } while (activeRects.length > 1 && newRect === lastActiveRectangle);
        
        // Sätt den nya som aktiv (alla kvadrater i rektangeln blir gröna)
        newRect.classList.add('active');
        newRect.querySelectorAll('.square').forEach(square => {
            if (!square.classList.contains('inactive')) {
                square.classList.add('active');
            }
        });
        lastActiveRectangle = newRect;
        
        // Öka räknaren
        changeCount++;
        
        // Om vi har nått max antal byten, stoppa animationen
        if (changeCount >= maxChanges) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            lastActiveRectangle = null;
        }
    }
    
    // Funktion för att starta animationen (stolsvis - kvadrater)
    function startSeatsAnimation() {
        animationMode = 'seats';
        
        // Om det redan finns en aktiv interval, stoppa den först
        if (activeInterval) {
            clearInterval(activeInterval);
        }
        
        // Kontrollera att det finns aktiverade kvadrater
        const activeSquares = getActiveSquares();
        if (activeSquares.length === 0) {
            return; // Inga aktiverade kvadrater, starta inte animationen
        }
        
        // Välj ett slumpmässigt antal byten mellan 4 och 8
        maxChanges = Math.floor(Math.random() * 5) + 4; // 4-8
        changeCount = 0;
        lastActiveSquare = null;
        lastActiveRectangle = null;
        
        // Ta bort aktiv klass från alla kvadrater och rektanglar först
        getAllSquares().forEach(square => square.classList.remove('active'));
        getAllRectangles().forEach(rect => rect.classList.remove('active'));
        
        // Välj första aktiva direkt
        selectNewActive();
        
        // Starta interval som byter var 0.5s
        activeInterval = setInterval(selectNewActive, 500);
    }
    
    // Funktion för att starta animationen (bordsvis - rektanglar)
    function startTablesAnimation() {
        animationMode = 'tables';
        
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
        lastActiveRectangle = null;
        lastActiveSquare = null;
        
        // Ta bort aktiv klass från alla rektanglar och kvadrater först
        getAllRectangles().forEach(rect => {
            rect.classList.remove('active');
            rect.querySelectorAll('.square').forEach(square => square.classList.remove('active'));
        });
        
        // Välj första aktiva direkt
        selectNewActiveRectangle();
        
        // Starta interval som byter var 0.5s
        activeInterval = setInterval(selectNewActiveRectangle, 500);
    }
    
    // Funktion för att återställa alla kvadrater (ta bort alla aktiva och inaktiva)
    function resetAllSquares() {
        // Stoppa eventuell pågående animation
        if (activeInterval) {
            clearInterval(activeInterval);
            activeInterval = null;
            changeCount = 0;
            lastActiveSquare = null;
            lastActiveRectangle = null;
        }
        
        // Ta bort alla aktiva klasser från kvadrater och rektanglar
        getAllSquares().forEach(square => square.classList.remove('active'));
        getAllRectangles().forEach(rect => rect.classList.remove('active'));
        
        // Ta bort alla inaktiva klasser så att alla kvadrater blir aktiverade igen
        getAllSquares().forEach(square => square.classList.remove('inactive'));
    }
    
    // Funktion för att växla aktiv/inaktiv status på en kvadrat
    function toggleSquare(square) {
        if (square.classList.contains('inactive')) {
            // Aktivera kvadraten
            square.classList.remove('inactive');
        } else {
            // Inaktivera kvadraten
            square.classList.remove('active'); // Ta bort aktiv om den är aktiv
            square.classList.add('inactive');
        }
    }
    
    // Lägg till klick-event på varje kvadrat för att aktivera/inaktivera
    getAllSquares().forEach(square => {
        square.addEventListener('click', function(e) {
            e.stopPropagation(); // Förhindra att eventet bubblar upp
            toggleSquare(square);
        });
    });
    
    // Lägg till klick-event på knapparna
    randomSeatsButton.addEventListener('click', startSeatsAnimation);
    randomTablesButton.addEventListener('click', startTablesAnimation);
    katederButton.addEventListener('click', resetAllSquares);
});
