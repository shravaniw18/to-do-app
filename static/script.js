// Get current date info
const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth();
const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

// Generate day headers for the current month
function generateDayHeaders() {
    const headers = ['Activity'];
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        headers.push(`${dayName} ${day}`);
    }
    
    // Add week summary columns (Week 1, Week 2, etc.)
    const weeksInMonth = Math.ceil(daysInMonth / 7);
    for (let week = 1; week <= weeksInMonth; week++) {
        headers.push(`Week ${week}`);
    }
    
    // Add month summary
    headers.push('Month');
    
    return headers;
}

// Get week number for a given day
function getWeekNumber(day) {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const firstDayOfWeek = firstDay.getDay();
    const weekNumber = Math.ceil((day + firstDayOfWeek) / 7);
    return weekNumber;
}

// Initialize data from localStorage
let activities = JSON.parse(localStorage.getItem('todoActivities')) || [];

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('todoActivities', JSON.stringify(activities));
}

// Create the tracker table
function createTrackerTable() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';
    
    const trackerContainer = document.createElement('div');
    trackerContainer.className = 'tracker-container';
    
    // Add section
    const addSection = document.createElement('div');
    addSection.className = 'add-section';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'add-input';
    input.placeholder = 'Add a new activity or habit...';
    input.id = 'activityInput';
    
    const addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.textContent = 'Add';
    addBtn.onclick = addActivity;
    
    // Enter key to add
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addActivity();
        }
    });
    
    addSection.appendChild(input);
    addSection.appendChild(addBtn);
    
    // Table wrapper
    const tableWrapper = document.createElement('div');
    tableWrapper.className = 'table-wrapper';
    
    const table = document.createElement('table');
    
    // Create header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    
    const headers = generateDayHeaders();
    headers.forEach((header, index) => {
        const th = document.createElement('th');
        th.textContent = header;
        if (index === 0) {
            th.className = 'activity-header';
        } else if (header.startsWith('Week')) {
            th.className = 'week-header';
        } else if (header === 'Month') {
            th.className = 'month-header';
        }
        headerRow.appendChild(th);
    });
    
    thead.appendChild(headerRow);
    table.appendChild(thead);
    
    // Create tbody
    const tbody = document.createElement('tbody');
    
    if (activities.length === 0) {
        const emptyRow = document.createElement('tr');
        const emptyCell = document.createElement('td');
        emptyCell.colSpan = headers.length;
        emptyCell.className = 'empty-message';
        emptyCell.textContent = 'No activities yet! Add your first habit above.';
        emptyRow.appendChild(emptyCell);
        tbody.appendChild(emptyRow);
    } else {
        activities.forEach((activity, activityIndex) => {
            const row = document.createElement('tr');
            
            // Activity name cell with delete button
            const activityCell = document.createElement('td');
            const activityDiv = document.createElement('div');
            activityDiv.style.display = 'flex';
            activityDiv.style.justifyContent = 'space-between';
            activityDiv.style.alignItems = 'center';
            
            const activityName = document.createElement('span');
            activityName.textContent = activity.name;
            activityName.style.flex = '1';
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteActivity(activityIndex);
            
            activityDiv.appendChild(activityName);
            activityDiv.appendChild(deleteBtn);
            activityCell.appendChild(activityDiv);
            row.appendChild(activityCell);
            
            // Day checkboxes
            for (let day = 1; day <= daysInMonth; day++) {
                const cell = document.createElement('td');
                cell.className = 'checkbox-cell';
                
                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'custom-checkbox';
                checkbox.dataset.day = day;
                checkbox.dataset.activityIndex = activityIndex;
                
                // Check if this day is already checked
                const dayKey = `day_${day}`;
                if (activity.checkedDays && activity.checkedDays[dayKey]) {
                    checkbox.checked = true;
                }
                
                checkbox.addEventListener('change', () => {
                    updateActivityCheck(activityIndex, day, checkbox.checked);
                });
                
                cell.appendChild(checkbox);
                row.appendChild(cell);
            }
            
            // Week summary cells
            const weeksInMonth = Math.ceil(daysInMonth / 7);
            for (let week = 1; week <= weeksInMonth; week++) {
                const weekCell = document.createElement('td');
                weekCell.className = 'week-summary';
                
                // Calculate checked days in this week
                const weekStart = (week - 1) * 7 + 1;
                const weekEnd = Math.min(week * 7, daysInMonth);
                let checkedCount = 0;
                let totalDays = 0;
                
                for (let day = weekStart; day <= weekEnd; day++) {
                    totalDays++;
                    const dayKey = `day_${day}`;
                    if (activity.checkedDays && activity.checkedDays[dayKey]) {
                        checkedCount++;
                    }
                }
                
                weekCell.textContent = `${checkedCount}/${totalDays}`;
                weekCell.style.fontWeight = 'bold';
                weekCell.style.color = checkedCount === totalDays ? '#90EE90' : 'white';
                
                row.appendChild(weekCell);
            }
            
            // Month summary cell
            const monthCell = document.createElement('td');
            monthCell.className = 'month-summary';
            
            let totalChecked = 0;
            for (let day = 1; day <= daysInMonth; day++) {
                const dayKey = `day_${day}`;
                if (activity.checkedDays && activity.checkedDays[dayKey]) {
                    totalChecked++;
                }
            }
            
            monthCell.textContent = `${totalChecked}/${daysInMonth}`;
            monthCell.style.fontWeight = 'bold';
            monthCell.style.color = totalChecked === daysInMonth ? '#90EE90' : 'white';
            
            row.appendChild(monthCell);
            tbody.appendChild(row);
        });
    }
    
    table.appendChild(tbody);
    tableWrapper.appendChild(table);
    
    trackerContainer.appendChild(addSection);
    trackerContainer.appendChild(tableWrapper);
    mainContent.appendChild(trackerContainer);
}

// Add new activity
function addActivity() {
    const input = document.getElementById('activityInput');
    const activityName = input.value.trim();
    
    if (activityName === '') {
        return;
    }
    
    const newActivity = {
        name: activityName,
        checkedDays: {}
    };
    
    activities.push(newActivity);
    saveToLocalStorage();
    createTrackerTable();
    
    input.value = '';
    input.focus();
}

// Delete activity
function deleteActivity(index) {
    if (confirm('Are you sure you want to delete this activity?')) {
        activities.splice(index, 1);
        saveToLocalStorage();
        createTrackerTable();
    }
}

// Update activity check
function updateActivityCheck(activityIndex, day, isChecked) {
    if (!activities[activityIndex].checkedDays) {
        activities[activityIndex].checkedDays = {};
    }
    
    const dayKey = `day_${day}`;
    if (isChecked) {
        activities[activityIndex].checkedDays[dayKey] = true;
    } else {
        delete activities[activityIndex].checkedDays[dayKey];
    }
    
    saveToLocalStorage();
    createTrackerTable();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('startBtn');
    
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            createTrackerTable();
        });
    }
    
    // If there are existing activities, show the tracker immediately
    if (activities.length > 0) {
        createTrackerTable();
    }
});