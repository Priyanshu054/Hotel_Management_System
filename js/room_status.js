document.addEventListener('DOMContentLoaded', function() {
    // Floating message function for better UX
    function showMessage(message, type = 'success') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `floating-message ${type}`;
        messageDiv.textContent = message;
        
        // Add styles
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
            font-weight: 500;
        `;
        
        document.body.appendChild(messageDiv);
        
        // Remove after 4 seconds
        setTimeout(() => {
            messageDiv.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 4000);
    }

    // Check if user is logged in as admin
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');

    // If not logged in or not an admin, redirect to login page
    if (!isLoggedIn || userType !== 'admin') {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message with admin name
    const welcomeMessage = document.getElementById('welcome-message');
    welcomeMessage.textContent = `Welcome, ${username}`;

    // Handle logout button click
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', function() {
        // Clear session storage
        sessionStorage.clear();
        // Redirect to login page
        window.location.href = 'login.html';
    });

    // Elements
    const floorBtns = document.querySelectorAll('.floor-btn');
    const floorRooms = document.getElementById('floor-rooms');
    const roomInfo = document.getElementById('room-info');
    const noRoomSelected = document.getElementById('no-room-selected');
    const occupancyDetails = document.getElementById('occupancy-details');
    const changeStatusBtn = document.getElementById('change-status-btn');
    const statusModal = document.getElementById('status-modal');
    const closeModal = document.querySelector('.close-modal');
    const newStatus = document.getElementById('new-status');
    const maintenanceReasonGroup = document.getElementById('maintenance-reason-group');
    const saveStatusBtn = document.getElementById('save-status-btn');
    const cancelStatusBtn = document.getElementById('cancel-status-btn');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const roomTypeFilter = document.getElementById('room-type-filter');
    const statusFilter = document.getElementById('status-filter');

    // Summary elements
    const totalRooms = document.getElementById('total-rooms');
    const availableRooms = document.getElementById('available-rooms');
    const occupiedRooms = document.getElementById('occupied-rooms');
    const maintenanceRooms = document.getElementById('maintenance-rooms');

    // Room data
    const rooms = {
        1: [
            { number: '101', type: 'Standard Room', status: 'available', floor: 1, capacity: 2, rate: 100 },
            { number: '102', type: 'Standard Room', status: 'occupied', floor: 1, capacity: 2, rate: 100,
              guest: 'John Smith', userId: 'USER789012', checkIn: '2025-08-15', checkOut: '2025-08-20' },
            { number: '103', type: 'Deluxe Room', status: 'available', floor: 1, capacity: 2, rate: 150 },
            { number: '104', type: 'Deluxe Room', status: 'occupied', floor: 1, capacity: 2, rate: 150,
              guest: 'Jane Doe', userId: 'USER345678', checkIn: '2025-08-16', checkOut: '2025-08-18' },
            { number: '105', type: 'Executive Suite', status: 'maintenance', floor: 1, capacity: 3, rate: 250,
              maintenanceReason: 'AC repair' },
            { number: '106', type: 'Standard Room', status: 'available', floor: 1, capacity: 2, rate: 100 },
            { number: '107', type: 'Family Room', status: 'available', floor: 1, capacity: 4, rate: 200 },
            { number: '108', type: 'Family Room', status: 'occupied', floor: 1, capacity: 4, rate: 200,
              guest: 'Bob Johnson', userId: 'USER234567', checkIn: '2025-08-14', checkOut: '2025-08-22' },
            { number: '109', type: 'Standard Room', status: 'available', floor: 1, capacity: 2, rate: 100 },
            { number: '110', type: 'Deluxe Room', status: 'available', floor: 1, capacity: 2, rate: 150 }
        ],
        2: [
            { number: '201', type: 'Standard Room', status: 'available', floor: 2, capacity: 2, rate: 100 },
            { number: '202', type: 'Deluxe Room', status: 'occupied', floor: 2, capacity: 2, rate: 150,
              guest: 'Alice Brown', userId: 'USER456789', checkIn: '2025-08-16', checkOut: '2025-08-21' },
            { number: '203', type: 'Deluxe Room', status: 'available', floor: 2, capacity: 2, rate: 150 },
            { number: '204', type: 'Executive Suite', status: 'occupied', floor: 2, capacity: 3, rate: 250,
              guest: 'Michael Wilson', userId: 'USER567890', checkIn: '2025-08-13', checkOut: '2025-08-19' },
            { number: '205', type: 'Executive Suite', status: 'maintenance', floor: 2, capacity: 3, rate: 250,
              maintenanceReason: 'Bathroom renovation' },
            { number: '206', type: 'Standard Room', status: 'available', floor: 2, capacity: 2, rate: 100 },
            { number: '207', type: 'Standard Room', status: 'occupied', floor: 2, capacity: 2, rate: 100,
              guest: 'Sarah Johnson', userId: 'USER678901', checkIn: '2025-08-15', checkOut: '2025-08-18' },
            { number: '208', type: 'Family Room', status: 'available', floor: 2, capacity: 4, rate: 200 },
            { number: '209', type: 'Family Room', status: 'occupied', floor: 2, capacity: 4, rate: 200,
              guest: 'David Lee', userId: 'USER789012', checkIn: '2025-08-16', checkOut: '2025-08-22' },
            { number: '210', type: 'Deluxe Room', status: 'available', floor: 2, capacity: 2, rate: 150 }
        ],
        3: [
            { number: '301', type: 'Standard Room', status: 'occupied', floor: 3, capacity: 2, rate: 100,
              guest: 'Emma Garcia', userId: 'USER890123', checkIn: '2025-08-14', checkOut: '2025-08-19' },
            { number: '302', type: 'Standard Room', status: 'available', floor: 3, capacity: 2, rate: 100 },
            { number: '303', type: 'Deluxe Room', status: 'maintenance', floor: 3, capacity: 2, rate: 150,
              maintenanceReason: 'Carpet replacement' },
            { number: '304', type: 'Deluxe Room', status: 'available', floor: 3, capacity: 2, rate: 150 },
            { number: '305', type: 'Executive Suite', status: 'occupied', floor: 3, capacity: 3, rate: 250,
              guest: 'James Martinez', userId: 'USER901234', checkIn: '2025-08-16', checkOut: '2025-08-20' },
            { number: '306', type: 'Executive Suite', status: 'available', floor: 3, capacity: 3, rate: 250 },
            { number: '307', type: 'Standard Room', status: 'occupied', floor: 3, capacity: 2, rate: 100,
              guest: 'Sophia Robinson', userId: 'USER012345', checkIn: '2025-08-15', checkOut: '2025-08-21' },
            { number: '308', type: 'Standard Room', status: 'available', floor: 3, capacity: 2, rate: 100 },
            { number: '309', type: 'Deluxe Room', status: 'occupied', floor: 3, capacity: 2, rate: 150,
              guest: 'William Clark', userId: 'USER123456', checkIn: '2025-08-14', checkOut: '2025-08-17' },
            { number: '310', type: 'Family Room', status: 'available', floor: 3, capacity: 4, rate: 200 }
        ],
        4: [
            { number: '401', type: 'Standard Room', status: 'available', floor: 4, capacity: 2, rate: 100 },
            { number: '402', type: 'Standard Room', status: 'occupied', floor: 4, capacity: 2, rate: 100,
              guest: 'Olivia Lewis', userId: 'USER234567', checkIn: '2025-08-15', checkOut: '2025-08-19' },
            { number: '403', type: 'Deluxe Room', status: 'maintenance', floor: 4, capacity: 2, rate: 150,
              maintenanceReason: 'Furniture replacement' },
            { number: '404', type: 'Deluxe Room', status: 'available', floor: 4, capacity: 2, rate: 150 },
            { number: '405', type: 'Executive Suite', status: 'available', floor: 4, capacity: 3, rate: 250 },
            { number: '406', type: 'Family Room', status: 'occupied', floor: 4, capacity: 4, rate: 200,
              guest: 'Noah Walker', userId: 'USER345678', checkIn: '2025-08-16', checkOut: '2025-08-22' },
            { number: '407', type: 'Family Room', status: 'available', floor: 4, capacity: 4, rate: 200 },
            { number: '408', type: 'Standard Room', status: 'occupied', floor: 4, capacity: 2, rate: 100,
              guest: 'Ava Hall', userId: 'USER456789', checkIn: '2025-08-14', checkOut: '2025-08-18' },
            { number: '409', type: 'Standard Room', status: 'available', floor: 4, capacity: 2, rate: 100 },
            { number: '410', type: 'Deluxe Room', status: 'occupied', floor: 4, capacity: 2, rate: 150,
              guest: 'Mason Young', userId: 'USER567890', checkIn: '2025-08-15', checkOut: '2025-08-20' }
        ],
        5: [
            { number: '501', type: 'Deluxe Room', status: 'occupied', floor: 5, capacity: 2, rate: 150,
              guest: 'Charlotte Allen', userId: 'USER678901', checkIn: '2025-08-14', checkOut: '2025-08-19' },
            { number: '502', type: 'Deluxe Room', status: 'available', floor: 5, capacity: 2, rate: 150 },
            { number: '503', type: 'Executive Suite', status: 'occupied', floor: 5, capacity: 3, rate: 250,
              guest: 'Elijah King', userId: 'USER789012', checkIn: '2025-08-16', checkOut: '2025-08-21' },
            { number: '504', type: 'Executive Suite', status: 'maintenance', floor: 5, capacity: 3, rate: 250,
              maintenanceReason: 'Water damage repair' },
            { number: '505', type: 'Family Room', status: 'available', floor: 5, capacity: 4, rate: 200 },
            { number: '506', type: 'Family Room', status: 'occupied', floor: 5, capacity: 4, rate: 200,
              guest: 'Amelia Scott', userId: 'USER890123', checkIn: '2025-08-15', checkOut: '2025-08-22' },
            { number: '507', type: 'Deluxe Room', status: 'available', floor: 5, capacity: 2, rate: 150 },
            { number: '508', type: 'Deluxe Room', status: 'occupied', floor: 5, capacity: 2, rate: 150,
              guest: 'Logan Adams', userId: 'USER901234', checkIn: '2025-08-16', checkOut: '2025-08-20' },
            { number: '509', type: 'Executive Suite', status: 'available', floor: 5, capacity: 3, rate: 250 },
            { number: '510', type: 'Executive Suite', status: 'occupied', floor: 5, capacity: 3, rate: 250,
              guest: 'Abigail Green', userId: 'USER012345', checkIn: '2025-08-14', checkOut: '2025-08-18' }
        ]
    };

    // Variables
    let currentFloor = 1;
    let selectedRoom = null;

    // Initialize room counts
    updateRoomCounts();

    // Initialize room display for floor 1
    displayRooms(currentFloor);

    // Floor button click
    floorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const floor = parseInt(this.getAttribute('data-floor'));
            
            // Remove active class from all buttons
            floorBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Change current floor and display rooms
            currentFloor = floor;
            displayRooms(currentFloor);
            
            // Hide room details
            roomInfo.classList.add('hidden');
            noRoomSelected.classList.remove('hidden');
        });
    });

    // Display rooms for a specific floor
    function displayRooms(floor) {
        floorRooms.innerHTML = '';
        
        // Apply filters
        const roomTypeValue = roomTypeFilter.value;
        const statusValue = statusFilter.value;
        
        const filteredRooms = rooms[floor].filter(room => {
            if (roomTypeValue !== 'all' && room.type !== roomTypeValue) return false;
            if (statusValue !== 'all' && room.status !== statusValue) return false;
            
            // Apply search if any
            const searchValue = searchInput.value.trim().toLowerCase();
            if (searchValue && !room.number.toLowerCase().includes(searchValue)) return false;
            
            return true;
        });
        
        // Display filtered rooms
        filteredRooms.forEach(room => {
            const roomCard = document.createElement('div');
            roomCard.className = `room-card ${room.status}`;
            roomCard.innerHTML = `
                <div class="room-number">${room.number}</div>
                <div class="room-type">${room.type}</div>
            `;
            
            // Add click event to show room details
            roomCard.addEventListener('click', function() {
                // Remove selected class from all room cards
                document.querySelectorAll('.room-card').forEach(card => {
                    card.classList.remove('selected');
                });
                
                // Add selected class to clicked room card
                this.classList.add('selected');
                
                // Show room details
                showRoomDetails(room);
            });
            
            floorRooms.appendChild(roomCard);
        });
        
        // If no rooms match filters
        if (filteredRooms.length === 0) {
            floorRooms.innerHTML = '<div class="no-rooms">No rooms match your filters.</div>';
        }
    }

    // Show room details
    function showRoomDetails(room) {
        selectedRoom = room;
        
        document.getElementById('detail-room-number').textContent = room.number;
        document.getElementById('detail-status').textContent = room.status.charAt(0).toUpperCase() + room.status.slice(1);
        document.getElementById('detail-status').className = room.status;
        document.getElementById('detail-room-type').textContent = room.type;
        document.getElementById('detail-floor').textContent = room.floor;
        document.getElementById('detail-capacity').textContent = `${room.capacity} Guests`;
        document.getElementById('detail-rate').textContent = `$${room.rate}/night`;
        
        // Show/hide occupancy details based on room status
        if (room.status === 'occupied') {
            document.getElementById('detail-guest').textContent = room.guest;
            document.getElementById('detail-user-id').textContent = room.userId;
            document.getElementById('detail-check-in').textContent = room.checkIn;
            document.getElementById('detail-check-out').textContent = room.checkOut;
            occupancyDetails.classList.remove('hidden');
        } else {
            occupancyDetails.classList.add('hidden');
        }
        
        // Show room info
        noRoomSelected.classList.add('hidden');
        roomInfo.classList.remove('hidden');
    }

    // Change status button click
    changeStatusBtn.addEventListener('click', function() {
        if (!selectedRoom) return;
        
        // Populate modal with current room's status
        newStatus.value = selectedRoom.status;
        
        // Show/hide maintenance reason field based on selected status
        updateMaintenanceField();
        
        // Show the modal
        statusModal.classList.remove('hidden');
        statusModal.classList.add('active');
    });

    // Close modal button click
    closeModal.addEventListener('click', function() {
        statusModal.classList.remove('active');
        setTimeout(() => {
            statusModal.classList.add('hidden');
        }, 300);
    });

    // Cancel button click
    cancelStatusBtn.addEventListener('click', function() {
        statusModal.classList.remove('active');
        setTimeout(() => {
            statusModal.classList.add('hidden');
        }, 300);
    });

    // New status change
    newStatus.addEventListener('change', updateMaintenanceField);

    function updateMaintenanceField() {
        if (newStatus.value === 'maintenance') {
            maintenanceReasonGroup.classList.remove('hidden');
        } else {
            maintenanceReasonGroup.classList.add('hidden');
        }
    }

    // Save status button click
    saveStatusBtn.addEventListener('click', function() {
        if (!selectedRoom) return;
        
        const oldStatus = selectedRoom.status;
        const newStatusValue = newStatus.value;
        
        // Check if status actually changed
        if (oldStatus === newStatusValue) {
            statusModal.classList.remove('active');
            setTimeout(() => {
                statusModal.classList.add('hidden');
            }, 300);
            return;
        }
        
        // If changing to maintenance, require reason
        if (newStatusValue === 'maintenance') {
            const reason = document.getElementById('maintenance-reason').value.trim();
            if (!reason) {
                showMessage('Please enter a maintenance reason.', 'error');
                return;
            }
            selectedRoom.maintenanceReason = reason;
        }
        
        // If changing from occupied, confirm
        if (oldStatus === 'occupied' && !confirm('This room is currently occupied. Are you sure you want to change its status?')) {
            return;
        }
        
        // Update room status
        selectedRoom.status = newStatusValue;
        
        // If changing from occupied, clear guest info
        if (oldStatus === 'occupied' && newStatusValue !== 'occupied') {
            delete selectedRoom.guest;
            delete selectedRoom.userId;
            delete selectedRoom.checkIn;
            delete selectedRoom.checkOut;
        }
        
        // Update the UI
        document.getElementById('detail-status').textContent = newStatusValue.charAt(0).toUpperCase() + newStatusValue.slice(1);
        document.getElementById('detail-status').className = newStatusValue;
        
        if (newStatusValue === 'occupied') {
            // In a real app, you would assign a guest here
            showMessage('In a real application, you would be prompted to assign a guest to this room.', 'info');
            // For demo, we'll add dummy data
            selectedRoom.guest = 'New Guest';
            selectedRoom.userId = 'USER999999';
            selectedRoom.checkIn = new Date().toISOString().split('T')[0];
            const checkOut = new Date();
            checkOut.setDate(checkOut.getDate() + 5);
            selectedRoom.checkOut = checkOut.toISOString().split('T')[0];
            
            // Show occupancy details
            document.getElementById('detail-guest').textContent = selectedRoom.guest;
            document.getElementById('detail-user-id').textContent = selectedRoom.userId;
            document.getElementById('detail-check-in').textContent = selectedRoom.checkIn;
            document.getElementById('detail-check-out').textContent = selectedRoom.checkOut;
            occupancyDetails.classList.remove('hidden');
        } else {
            occupancyDetails.classList.add('hidden');
        }
        
        // Update the room card
        const roomCards = document.querySelectorAll('.room-card');
        roomCards.forEach(card => {
            const roomNumber = card.querySelector('.room-number').textContent;
            if (roomNumber === selectedRoom.number) {
                // Remove old status class
                card.classList.remove('available', 'occupied', 'maintenance');
                // Add new status class
                card.classList.add(newStatusValue);
            }
        });
        
        // Update room counts
        updateRoomCounts();
        
        // Close the modal
        statusModal.classList.remove('active');
        setTimeout(() => {
            statusModal.classList.add('hidden');
        }, 300);
        
        // Show success message
        showMessage(`Room status updated to "${newStatusValue}".`);
    });

    // Search button click
    searchBtn.addEventListener('click', function() {
        displayRooms(currentFloor);
    });

    // Filter change
    roomTypeFilter.addEventListener('change', function() {
        displayRooms(currentFloor);
    });

    statusFilter.addEventListener('change', function() {
        displayRooms(currentFloor);
    });

    // Search input enter key
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchBtn.click();
        }
    });

    // Update room counts
    function updateRoomCounts() {
        let availCount = 0;
        let occupiedCount = 0;
        let maintenanceCount = 0;
        let total = 0;
        
        for (const floor in rooms) {
            rooms[floor].forEach(room => {
                total++;
                
                if (room.status === 'available') {
                    availCount++;
                } else if (room.status === 'occupied') {
                    occupiedCount++;
                } else if (room.status === 'maintenance') {
                    maintenanceCount++;
                }
            });
        }
        
        totalRooms.textContent = total;
        availableRooms.textContent = availCount;
        occupiedRooms.textContent = occupiedCount;
        maintenanceRooms.textContent = maintenanceCount;
    }
});