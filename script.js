// Game State
let currentRoom = 1;
let timeRemaining = 60 * 60; // 60 minutes in seconds
let timerInterval;
let gameCompleted = false;

// DOM Elements
const timerElement = document.getElementById('timer');
const currentRoomElement = document.getElementById('currentRoom');
const finalTimeElement = document.getElementById('finalTime');

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    startTimer();
    showRoom(1);
});

// Timer functionality
function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
        
        // Add warning classes based on time remaining
        if (timeRemaining <= 300) { // 5 minutes
            timerElement.classList.add('danger');
        } else if (timeRemaining <= 600) { // 10 minutes
            timerElement.classList.add('warning');
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerElement.textContent = timeString;
}

function timeUp() {
    alert('Time\'s up! Mission failed. Please refresh to try again.');
    // Optionally redirect to a failure page or show failure screen
}

// Room navigation
function showRoom(roomNumber) {
    // Hide all rooms
    const rooms = document.querySelectorAll('.room');
    rooms.forEach(room => {
        room.style.display = 'none';
    });
    
    // Show the current room
    const currentRoomElement = document.getElementById(`room${roomNumber}`);
    if (currentRoomElement) {
        currentRoomElement.style.display = 'block';
        currentRoomElement.style.animation = 'fadeInUp 0.6s ease-out';
    }
    
    // Update progress display
    document.getElementById('currentRoom').textContent = roomNumber;
    currentRoom = roomNumber;
}

function goToRoom(roomNumber) {
    if (roomNumber <= 5) {
        showRoom(roomNumber);
    }
}

// Answer checking functions
function checkRoom1() {
    const dropdowns = document.querySelectorAll('#room1 .answer-dropdown');
    let allCorrect = true;
    
    dropdowns.forEach(dropdown => {
        const selectedValue = dropdown.value;
        const correctValue = dropdown.getAttribute('data-correct');
        
        if (selectedValue === correctValue) {
            dropdown.parentElement.classList.add('correct');
        } else {
            dropdown.parentElement.classList.remove('correct');
            allCorrect = false;
        }
    });
    
    if (allCorrect) {
        document.getElementById('code1').style.display = 'block';
        // Add success animation
        dropdowns.forEach(dropdown => {
            dropdown.parentElement.style.animation = 'correctAnswer 0.6s ease-out';
        });
    } else {
        alert('Not all answers are correct. Please review your selections.');
    }
}

function checkRoom2() {
    const gateAnswer = document.querySelector('input[name="gate"]:checked');
    const programmesAnswer = document.querySelector('#room2 .answer-dropdown').value;
    
    if (gateAnswer && gateAnswer.value === 'GATE' && programmesAnswer === '42') {
        document.getElementById('code2').style.display = 'block';
        // Add success styling
        const puzzleItems = document.querySelectorAll('#room2 .puzzle-item');
        puzzleItems.forEach(item => {
            item.classList.add('correct');
        });
    } else {
        alert('Please select the correct answers for both questions.');
    }
}

function checkRoom3() {
    const cinemaAnswer = document.querySelector('input[name="cinema"]:checked');
    const purposeBuiltAnswer = document.querySelector('input[name="purpose-built"]:checked');
    
    if (cinemaAnswer && cinemaAnswer.value === 'Sangre Grande' && 
        purposeBuiltAnswer && purposeBuiltAnswer.value === 'Chaguanas') {
        document.getElementById('code3').style.display = 'block';
        // Add success styling
        const puzzleItems = document.querySelectorAll('#room3 .puzzle-item');
        puzzleItems.forEach(item => {
            item.classList.add('correct');
        });
    } else {
        alert('Please select the correct answers for both questions.');
    }
}

function checkRoom4() {
    const awardAnswer = document.querySelector('input[name="award"]:checked');
    const compassAnswer = document.querySelector('#room4 .answer-dropdown').value;
    
    if (awardAnswer && awardAnswer.value === 'IDB President\'s Award' && 
        compassAnswer === 'Compensatory Programmes and Academic Support Services') {
        document.getElementById('code4').style.display = 'block';
        // Add success styling
        const puzzleItems = document.querySelectorAll('#room4 .puzzle-item');
        puzzleItems.forEach(item => {
            item.classList.add('correct');
        });
    } else {
        alert('Please select the correct answers for both questions.');
    }
}

function checkRoom5() {
    const pillarAnswer = document.querySelector('input[name="pillar"]:checked');
    const degreesAnswer = document.querySelector('input[name="degrees"]:checked');
    
    if (pillarAnswer && degreesAnswer) {
        // Check if pillar answer is one of the correct strategic pillars
        const correctPillars = ['Global Pathways', 'Sustainable Futures', 'Digital Transformation'];
        const isPillarCorrect = correctPillars.includes(pillarAnswer.value);
        const isDegreesCorrect = degreesAnswer.value === 'Over 20,000';
        
        if (isPillarCorrect && isDegreesCorrect) {
            document.getElementById('code5').style.display = 'block';
            // Add success styling
            const puzzleItems = document.querySelectorAll('#room5 .puzzle-item');
            puzzleItems.forEach(item => {
                item.classList.add('correct');
            });
        } else {
            alert('Please select the correct answers for both questions.');
        }
    } else {
        alert('Please answer both questions.');
    }
}

// Mission completion
function completeMission() {
    gameCompleted = true;
    clearInterval(timerInterval);
    
    // Hide all rooms
    const rooms = document.querySelectorAll('.room');
    rooms.forEach(room => {
        room.style.display = 'none';
    });
    
    // Show celebration screen
    const celebration = document.getElementById('celebration');
    celebration.style.display = 'block';
    
    // Update final time
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    finalTimeElement.textContent = timeString;
    
    // Add completion animation
    celebration.style.animation = 'celebrationFadeIn 1s ease-out';
}

// Replay functionality
function replayMission() {
    // Reset game state
    currentRoom = 1;
    timeRemaining = 60 * 60;
    gameCompleted = false;
    
    // Reset all form elements
    const dropdowns = document.querySelectorAll('.answer-dropdown');
    dropdowns.forEach(dropdown => {
        dropdown.value = '';
        dropdown.parentElement.classList.remove('correct');
    });
    
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.checked = false;
        radio.parentElement.parentElement.classList.remove('correct');
    });
    
    // Hide all code reveals
    const codeReveals = document.querySelectorAll('.code-reveal');
    codeReveals.forEach(code => {
        code.style.display = 'none';
    });
    
    // Hide celebration screen
    document.getElementById('celebration').style.display = 'none';
    
    // Show first room
    showRoom(1);
    
    // Restart timer
    startTimer();
    
    // Reset timer styling
    timerElement.classList.remove('warning', 'danger');
}

// Certificate download functionality
function downloadCertificate() {
    // Create a simple certificate as a downloadable text file
    const certificateContent = `COSTAATT @ 25: The Legacy Retrieval Mission

🎉 CERTIFICATE OF COMPLETION 🎉

This is to certify that the participant has successfully completed
"COSTAATT @ 25: The Legacy Retrieval Mission" virtual escape room.

Mission Details:
- Rooms Completed: 5/5
- Final Time: ${finalTimeElement.textContent}
- Mission Status: SUCCESS
- Completion Date: ${new Date().toLocaleDateString()}

Congratulations on restoring the legacy of COSTAATT!

This certificate represents the successful completion of all five rooms:
1. COSTAATT Origins - FOUND2000
2. Growth & GATE Era - GROWTH42
3. Campus Development - BUILDUP
4. Innovation & Today - AICONNECT25
5. Strategic Vision - LEGACY25

Mission accomplished! 🚀`;

    const blob = new Blob([certificateContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'COSTAATT_Legacy_Mission_Certificate.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Add visual feedback for correct answers
function addCorrectAnswerFeedback(element) {
    element.classList.add('correct');
    setTimeout(() => {
        element.classList.remove('correct');
    }, 2000);
}

// Keyboard navigation support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        // Find the current room's check answers button and click it
        const currentRoomElement = document.querySelector(`#room${currentRoom}`);
        if (currentRoomElement) {
            const checkButton = currentRoomElement.querySelector('.check-answers-btn');
            if (checkButton) {
                checkButton.click();
            }
        }
    }
});

// Add hover effects for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to puzzle items
    const puzzleItems = document.querySelectorAll('.puzzle-item');
    puzzleItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add focus styles for accessibility
    const interactiveElements = document.querySelectorAll('button, select, input');
    interactiveElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #4a90e2';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
});

// Auto-save progress (optional feature)
function saveProgress() {
    const progress = {
        currentRoom: currentRoom,
        timeRemaining: timeRemaining,
        completedRooms: []
    };
    
    // Check which rooms are completed
    for (let i = 1; i <= 5; i++) {
        const codeElement = document.getElementById(`code${i}`);
        if (codeElement && codeElement.style.display !== 'none') {
            progress.completedRooms.push(i);
        }
    }
    
    localStorage.setItem('costaattEscapeRoomProgress', JSON.stringify(progress));
}

// Load saved progress (optional feature)
function loadProgress() {
    const savedProgress = localStorage.getItem('costaattEscapeRoomProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        currentRoom = progress.currentRoom;
        timeRemaining = progress.timeRemaining;
        
        // Restore completed rooms
        progress.completedRooms.forEach(roomNum => {
            const codeElement = document.getElementById(`code${roomNum}`);
            if (codeElement) {
                codeElement.style.display = 'block';
            }
        });
        
        showRoom(currentRoom);
        updateTimerDisplay();
    }
}

// Auto-save every 30 seconds
setInterval(saveProgress, 30000);

// Load progress on page load
window.addEventListener('load', loadProgress);
