
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const open = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(open));
            menuToggle.setAttribute("aria-label",
                open ? "Close navigation menu" : "Open navigation menu");
        });
    }


    // =====================================
    // 2. HOMEPAGE SERVICE SEARCH
    // =====================================

    const searchForm = document.getElementById("searchForm");
    const serviceSearch = document.getElementById("serviceSearch");
    const searchMessage = document.getElementById("searchMessage");

    if (searchForm && serviceSearch && searchMessage) {

        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const query = serviceSearch.value.trim().toLowerCase();

            if (!query) {
                searchMessage.textContent =
                    "Please enter a service or activity to search.";
                serviceSearch.focus();
                return;
            }

            // Each entry: the page to open and the words that lead there.
            // Specific destinations come before the broad "community" term.
            const searchTargets = [
                { url: "register.html",
                  words: ["register", "registration", "sign up", "signup",
                          "book", "booking", "join", "enrol"] },
                { url: "contact.html",
                  words: ["contact", "phone", "telephone", "call", "ring",
                          "email", "address", "visit", "help", "enquiry",
                          "support team", "number"] },
                { url: "news.html",
                  words: ["news", "stories", "story", "update", "article"] },
                { url: "services.html#mental-health",
                  words: ["mental", "counselling", "counseling", "stress",
                          "anxiety", "depression", "emotional", "crisis",
                          "talk", "therapy", "wellbeing", "well-being",
                          "mind", "lonely", "loneliness"] },
                { url: "services.html#physical-activity",
                  words: ["fitness", "yoga", "walk", "exercise", "gym",
                          "active", "activity", "sport", "nutrition",
                          "healthy", "health", "diet"] },
                { url: "events.html",
                  words: ["event", "events", "calendar", "workshop",
                          "session", "class", "lunch", "meetup", "social",
                          "what's on", "whats on", "date", "when"] },
                { url: "services.html#family-support",
                  words: ["family", "families", "caregiver", "carer",
                          "child", "children", "parent", "volunteer",
                          "community", "support", "service", "services"] }
            ];

            const match = searchTargets.find(function (target) {
                // Match at the start of a word, so "walk" finds "walking"
                // but "ring" does not match "volunteering".
                return target.words.some(function (word) {
                    return new RegExp("\\b" + word).test(query);
                });
            });

            if (match) {
                window.location.href = match.url;
            } else {
                searchMessage.textContent =
                    "No matching result found. Try a word such as " +
                    "mental health, fitness, events, register or phone, " +
                    "or choose a category below.";
            }
        });
    }


    // =====================================
    // 3. EVENTS PAGE CATEGORY FILTERS
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-item");
    const noEventsMessage = document.getElementById("noEventsMessage");

    if (filterButtons.length > 0 && eventCards.length > 0) {

        filterButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const selectedFilter =
                    button.dataset.filter ||
                    button.dataset.category ||
                    "all";

                let visibleEvents = 0;

                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                eventCards.forEach(function (card) {

                    const category =
                        card.dataset.category || "";

                    const showEvent =
                        selectedFilter === "all" ||
                        category === selectedFilter;

                    card.style.display = showEvent ? "" : "none";

                    if (showEvent) {
                        visibleEvents++;
                    }
                });

                if (noEventsMessage) {
                    noEventsMessage.style.display =
                        visibleEvents === 0 ? "block" : "none";
                }
            });
        });
    }


    // =====================================
    // 4. EVENTS CALENDAR
    // =====================================

    const calendarGrid = document.getElementById("calendarGrid");
    const calendarTitle = document.getElementById("calendarTitle");
    const calendarMessage = document.getElementById("calendarMessage");

    const previousMonth = document.getElementById("previousMonth");
    const nextMonth = document.getElementById("nextMonth");

    // Sample calendar events
    const calendarEvents = {
        "2026-12-05": "Community Walking Group – 9:00 AM",
        "2026-12-08": "Free Fitness and Yoga – 10:00 AM",
        "2026-12-12": "Community Wellbeing Workshop – 2:00 PM",
        "2026-12-15": "Community Lunch and Social Meetup – 12:00 PM"
    };

    if (
        calendarGrid &&
        calendarTitle &&
        calendarMessage &&
        previousMonth &&
        nextMonth
    ) {

        let displayedYear = 2026;
        let displayedMonth = 11;
        let selectedDate = null;

        function renderCalendar() {

            // Remove previously generated dates
            calendarGrid.querySelectorAll(".calendar-date").forEach(
                function (date) {
                    date.remove();
                }
            );

            // Display month and year
            const monthName = new Date(
                displayedYear,
                displayedMonth
            ).toLocaleString("en", { month: "long" });

            calendarTitle.textContent =
                monthName + " " + displayedYear;

            // Find first weekday
            const firstDay = new Date(
                displayedYear,
                displayedMonth,
                1
            ).getDay();

            // Find number of days in month
            const daysInMonth = new Date(
                displayedYear,
                displayedMonth + 1,
                0
            ).getDate();

            // Create empty spaces before the first date
            for (let i = 0; i < firstDay; i++) {
                const emptySpace = document.createElement("div");
                emptySpace.className = "calendar-date empty";
                emptySpace.setAttribute("aria-hidden", "true");

                calendarGrid.appendChild(emptySpace);
            }

            // Create calendar dates
            for (let day = 1; day <= daysInMonth; day++) {

                const dateKey =
                    displayedYear + "-" +
                    String(displayedMonth + 1).padStart(2, "0") + "-" +
                    String(day).padStart(2, "0");

                const dateButton = document.createElement("button");

                dateButton.type = "button";
                dateButton.className = "calendar-date";
                dateButton.textContent = day;

                // Mark dates that have events
                if (calendarEvents[dateKey]) {
                    dateButton.classList.add("has-event");
                }

                // Mark the selected date
                if (selectedDate === dateKey) {
                    dateButton.classList.add("selected");
                    dateButton.setAttribute("aria-pressed", "true");
                } else {
                    dateButton.setAttribute("aria-pressed", "false");
                }

                // Select a date when clicked
                dateButton.addEventListener("click", function () {

                    selectedDate = dateKey;

                    if (calendarEvents[dateKey]) {
                        calendarMessage.textContent =
                            calendarEvents[dateKey];
                    } else {
                        calendarMessage.textContent =
                            "You selected " + day + " " + monthName +
                            ". No event is scheduled for this date.";
                    }

                    renderCalendar();
                });

                calendarGrid.appendChild(dateButton);
            }
        }

        // Previous month
        previousMonth.addEventListener("click", function () {

            displayedMonth--;

            if (displayedMonth < 0) {
                displayedMonth = 11;
                displayedYear--;
            }

            selectedDate = null;

            calendarMessage.textContent =
                "Select a date to view its event.";

            renderCalendar();
        });

        // Next month
        nextMonth.addEventListener("click", function () {

            displayedMonth++;

            if (displayedMonth > 11) {
                displayedMonth = 0;
                displayedYear++;
            }

            selectedDate = null;

            calendarMessage.textContent =
                "Select a date to view its event.";

            renderCalendar();
        });

        // Display calendar
        renderCalendar();
    }

});

    // =====================================
    // 5. EVENT REGISTRATION FORM
    // =====================================

    const registrationForm = document.getElementById("registrationForm");
    const registrationMessage = document.getElementById("registrationMessage");

    if (registrationForm && registrationMessage) {

        // Select event automatically from the URL
        const urlParameters = new URLSearchParams(window.location.search);
        const selectedEvent = urlParameters.get("event");

        const eventNames = {
            "walking-group": "Community Walking Group",
            "yoga-session": "Free Fitness and Yoga",
            "wellbeing-workshop": "Community Wellbeing Workshop",
            "community-lunch": "Community Lunch and Social Meetup"
        };

        const eventSelect = document.getElementById("event");

        if (selectedEvent && eventNames[selectedEvent]) {
            eventSelect.value = eventNames[selectedEvent];
        }

        registrationForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();

            registrationMessage.textContent =
                "Thank you, " + fullName +
                "! Your demonstration registration has been completed.";

            registrationMessage.className = "registration-message success";

            registrationForm.reset();
        });
    }

    // =====================================
    // 6. CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const contactFormMessage = document.getElementById("contactFormMessage");

    if (contactForm && contactFormMessage) {

        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();

            contactFormMessage.textContent =
                "Thank you, " + name +
                "! Your demonstration message has been received.";

            contactFormMessage.className =
                "registration-message success";

            contactForm.reset();
        });
    }

