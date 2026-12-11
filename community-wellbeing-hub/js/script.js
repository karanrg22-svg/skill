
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
    // 2. HOMEPAGE SITE SEARCH
    // =====================================
    // Searches the titles and descriptions of the site's own content, so
    // the results do not depend on a hand-picked list of trigger words.

    const searchIndex = [
        { title: "Mental Health Support", url: "services.html#mental-health",
          text: "emotional wellbeing support groups counselling information stress management workshops crisis support services" },
        { title: "Physical Activity", url: "services.html#physical-activity",
          text: "stay active health walking groups fitness sessions gentle exercise yoga nutrition healthy lifestyle workshops" },
        { title: "Family and Community Support", url: "services.html#family-support",
          text: "families caregivers carers support groups community lunches social activities volunteering opportunities" },
        { title: "Community Walking Group", url: "events.html",
          text: "event friendly group walk gentle physical activity 5 December Community Park free" },
        { title: "Free Fitness and Yoga Session", url: "events.html",
          text: "event gentle exercise session movement healthy lifestyle 8 December Community Hall free seated options" },
        { title: "Community Wellbeing Workshop", url: "events.html",
          text: "event workshop managing stress emotional wellbeing 12 December Community Centre free" },
        { title: "Community Lunch and Social Meetup", url: "events.html",
          text: "event meet residents share a meal gathering 15 December Community Hall free dietary requirements" },
        { title: "Events calendar", url: "events.html",
          text: "upcoming events calendar dates schedule plan ahead filter category" },
        { title: "Register for an event", url: "register.html",
          text: "registration sign up book booking join form details accessibility requirements" },
        { title: "Contact our support team", url: "contact.html",
          text: "contact get in touch help question enquiry message form" },
        { title: "Phone support", url: "contact.html",
          text: "telephone call ring speak with our team phone number assistance" },
        { title: "Email support", url: "contact.html",
          text: "email address send questions enquiries" },
        { title: "Visit us", url: "contact.html",
          text: "community wellbeing centre address location where find us" },
        { title: "Community news and stories", url: "news.html",
          text: "latest community updates stories news articles success stories" },
        { title: "Walking Together, Staying Healthy", url: "news.html",
          text: "story walking groups stay active meet new people outdoors" },
        { title: "Creating Space for Mental Wellbeing", url: "news.html",
          text: "story supportive conversations feel less alone loneliness" },
        { title: "Bringing Neighbours Together", url: "news.html",
          text: "story community lunches social activities make friends neighbours" }
    ];

    // Spelling variants only; the searchable content is the index above.
    const spellingVariants = {
        counseling: "counselling", counselor: "counselling",
        carer: "caregiver", carers: "caregivers", caregiver: "carers",
        "well-being": "wellbeing", signup: "sign up", telephone: "phone",
        mobile: "phone", lonely: "alone", anxiety: "stress",
        depression: "mental", therapy: "counselling"
    };

    function normaliseWords(text) {
        return text.toLowerCase().replace(/[^a-z0-9\s-]/g, " ")
            .split(/\s+/).filter(function (w) { return w.length > 1; });
    }

    // True when the words are equal, share a prefix, or differ by one letter
    function wordMatches(queryWord, indexWord) {
        if (indexWord.indexOf(queryWord) === 0 ||
            queryWord.indexOf(indexWord) === 0 && indexWord.length >= 4) {
            return true;
        }
        if (queryWord.length < 5 || Math.abs(queryWord.length - indexWord.length) > 1) {
            return false;
        }
        let i = 0, j = 0, edits = 0;
        while (i < queryWord.length && j < indexWord.length) {
            if (queryWord[i] === indexWord[j]) { i++; j++; continue; }
            if (++edits > 1) { return false; }
            if (queryWord.length > indexWord.length) { i++; }
            else if (queryWord.length < indexWord.length) { j++; }
            else { i++; j++; }
        }
        return edits + (queryWord.length - i) + (indexWord.length - j) <= 1;
    }

    function searchSite(query) {
        let words = [];
        if (/what'?s on/i.test(query)) { words.push("events"); }
        normaliseWords(query).forEach(function (w) {
            words.push(w);
            if (spellingVariants[w]) {
                words = words.concat(normaliseWords(spellingVariants[w]));
            }
        });

        return searchIndex.map(function (entry) {
            const titleWords = normaliseWords(entry.title);
            const textWords = normaliseWords(entry.text);
            let score = 0;
            words.forEach(function (w) {
                if (titleWords.some(function (t) { return wordMatches(w, t); })) {
                    score += 3;
                } else if (textWords.some(function (t) { return wordMatches(w, t); })) {
                    score += 1;
                }
            });
            return { entry: entry, score: score };
        }).filter(function (r) { return r.score > 0; })
          .sort(function (a, b) { return b.score - a.score; })
          .slice(0, 5);
    }

    const searchForm = document.getElementById("searchForm");
    const serviceSearch = document.getElementById("serviceSearch");
    const searchMessage = document.getElementById("searchMessage");

    if (searchForm && serviceSearch && searchMessage) {

        const searchResults = document.createElement("ul");
        searchResults.id = "searchResults";
        searchResults.className = "search-results";
        searchMessage.insertAdjacentElement("afterend", searchResults);

        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            searchResults.innerHTML = "";

            const query = serviceSearch.value.trim();

            if (!query) {
                searchMessage.textContent =
                    "Please enter a service or activity to search.";
                serviceSearch.focus();
                return;
            }

            const results = searchSite(query);

            if (results.length === 0) {
                searchMessage.textContent =
                    "No results for “" + query + "”. Try a different " +
                    "word, or choose a category below.";
                return;
            }

            searchMessage.textContent = results.length === 1
                ? "1 result for “" + query + "”:"
                : results.length + " results for “" + query + "”:";

            results.forEach(function (r) {
                const li = document.createElement("li");
                const link = document.createElement("a");
                link.href = r.entry.url;
                link.textContent = r.entry.title;
                li.appendChild(link);
                searchResults.appendChild(li);
            });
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

