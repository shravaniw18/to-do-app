# your to-do friend

A beautiful, modern habit tracker and to-do web application built with Flask. Track your daily activities and habits with a clean, self-care-focused aesthetic featuring a pink leopard print background and smooth, minimal design.

## Features

- ✨ **Daily Habit Tracking** - Track activities day by day throughout the month
- 📅 **Monthly Calendar View** - See all days of the current month at a glance
- 📊 **Weekly & Monthly Progress** - Automatic calculation of weekly and monthly completion rates
- 💾 **Local Storage** - Your data is saved automatically in your browser
- 🎨 **Beautiful UI** - Soft self-care aesthetic with frosted glass effects
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ➕ **Add/Delete Activities** - Easy management of your habits and tasks
- ✅ **Interactive Checkboxes** - Mark activities as complete with smooth animations

## Tech Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Fonts**: Poppins (headings), Inter (body text), Rapunled (custom)
- **Storage**: Browser LocalStorage

## Project Structure

```
to-do app/
├── app.py                 # Flask application
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── style.css         # Stylesheet
│   ├── script.js         # JavaScript functionality
│   ├── pinkyleopard.jpg  # Background image
│   └── Rapunled.otf      # Custom font file
└── README.md             # This file
```

## Setup Instructions

### Prerequisites

- Python 3.6 or higher
- pip (Python package manager)

### Installation

1. **Clone or download this repository**

2. **Install Flask** (if not already installed):
   ```bash
   pip install flask
   ```

3. **Ensure all files are in place**:
   - `app.py` in the root directory
   - `templates/index.html`
   - `static/style.css`
   - `static/script.js`
   - `static/pinkyleopard.jpg`
   - `static/Rapunled.otf`

## Running the Application

1. **Navigate to the project directory**:
   ```bash
   cd "to-do app"
   ```

2. **Run the Flask app**:
   ```bash
   python app.py
   ```

3. **Open your browser** and visit:
   ```
   http://127.0.0.1:5000/
   ```

The app will automatically reload when you make changes to the code (debug mode is enabled).

## Usage

1. **Start Tracking**: Click the "Start Listing Your Activities" button
2. **Add Activities**: Type your habit or activity in the input field and click "Add" or press Enter
3. **Track Daily Progress**: Check off the boxes for each day you complete an activity
4. **View Progress**: See your weekly and monthly completion rates in the summary columns
5. **Delete Activities**: Click the "Delete" button next to any activity you want to remove

## Features in Detail

### Daily Tracking
- Each activity gets a row with checkboxes for every day of the current month
- Simply click to mark a day as complete
- Your progress is saved automatically in browser localStorage

### Progress Tracking
- **Weekly Summary**: Shows completion rate for each week (e.g., "5/7")
- **Monthly Summary**: Displays overall progress for the month
- Progress is color-coded for easy visual feedback

### Data Persistence
- All your activities and checkmarks are saved in your browser's localStorage
- Data persists between browser sessions
- No server-side database required

## Customization

### Changing the Background
Replace `static/pinkyleopard.jpg` with your own background image (keep the same filename, or update the path in `static/style.css`).

### Fonts
- The app uses **Poppins** for headings (loaded from Google Fonts)
- **Inter** for body text (loaded from Google Fonts)
- **Rapunled** custom font is loaded from `static/Rapunled.otf`

### Colors
Main colors used in the design:
- Primary Pink: `#FF5C8A` to `#FF87AB` (gradient)
- Text: `#5A2A3C` (deep berry brown)
- Subtitle: `#FFE6F0` (soft pastel pink)
- Background: Frosted glass effect with `rgba(255, 255, 255, 0.25)`

## Browser Compatibility

- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development

### Debug Mode
Debug mode is enabled by default in `app.py`. This provides:
- Auto-reload on code changes
- Detailed error messages
- Interactive debugger

To disable debug mode, change `app.run(debug=True)` to `app.run(debug=False)` in `app.py`.

### LocalStorage
The app uses browser localStorage to store data. Data is stored with the key `todoActivities`. To clear all data, you can run this in your browser console:
```javascript
localStorage.clear();
```

## License

This project is open source and available for personal and educational use.

## Credits

- Fonts: Poppins & Inter (Google Fonts), Rapunled (custom)
- Built with Flask

## Notes

- This is a client-side application with server-side rendering via Flask
- No database or authentication is implemented
- Data is stored locally in each user's browser
- The app automatically detects and displays the current month

---

**Made with ❤️ for achieving your goals**