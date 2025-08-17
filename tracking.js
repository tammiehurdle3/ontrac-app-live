// File: /tracking.js (your front-end script)

document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENT SELECTORS ---
    const elements = {
        trackingIdHeader: document.getElementById('tracking-id-header'),
        trackingStatusHeader: document.getElementById('tracking-status-header'),
        currentStatus: document.getElementById('current-status'),
        destinationCity: document.getElementById('destination-city'),
        expectedDate: document.getElementById('expected-date'),
        progressBar: document.getElementById('progress-bar'),
        busIcon: document.getElementById('bus-icon'),
        recentEventStatus: document.getElementById('recent-event-status'),
        recentEventLocation: document.getElementById('recent-event-location'),
        recentEventTimestamp: document.getElementById('recent-event-timestamp'),
        recentEventDescription: document.getElementById('recent-event-description'),
        paymentButtonContainer: document.getElementById('payment-button-container'),
        allEventsTable: document.getElementById('all-events-table'),
        shipmentDetailsList: document.getElementById('shipment-details-list'),
        paymentModal: document.getElementById('payment-modal'),
        declineModal: document.getElementById('decline-modal'),
        closeModalBtn: document.getElementById('close-modal-btn'),
        closeDeclineModalBtn: document.getElementById('close-decline-modal-btn'),
        paymentForm: document.getElementById('payment-form')
    };

    // --- GET TRACKING ID FROM URL ---
    const urlParams = new URLSearchParams(window.location.search);
    const trackingId = urlParams.get('id');

    if (!trackingId) {
        elements.currentStatus.textContent = 'No Tracking ID provided.';
        return;
    }

    // --- API CALL ---
    fetch(`/api/track?id=${trackingId}`)
        .then(response => {
            if (!response.ok) throw new Error('Shipment not found. Please check the tracking number.');
            return response.json();
        })
        .then(data => {
            updatePage(data);
        })
        .catch(error => {
            elements.currentStatus.textContent = error.message;
            elements.trackingIdHeader.textContent = 'Error';
        });

    // --- PAGE UPDATE FUNCTIONS ---
    function updatePage(data) {
        elements.trackingIdHeader.textContent = data.trackingId;
        elements.trackingStatusHeader.textContent = data.status;
        elements.currentStatus.textContent = data.status;
        elements.destinationCity.textContent = data.destination;
        elements.expectedDate.textContent = data.expectedDate;
        elements.progressBar.style.width = `${data.progressPercent}%`;
        elements.busIcon.style.left = `calc(${data.progressPercent}% - 15px)`;
        elements.recentEventStatus.textContent = data.recentEvent.status;
        elements.recentEventLocation.textContent = data.recentEvent.location;
        elements.recentEventTimestamp.textContent = data.recentEvent.timestamp;
        elements.recentEventDescription.textContent = data.recentEvent.description;

        elements.paymentButtonContainer.innerHTML = '';
        if (data.requiresPayment && data.paymentAmount > 0) {
            const paymentButton = document.createElement('button');
            paymentButton.textContent = `Make Payment of $${data.paymentAmount.toFixed(2)}`;
            paymentButton.className = 'button payment-button';
            paymentButton.addEventListener('click', () => {
                const amountInput = document.getElementById('payment-amount');
                amountInput.value = data.paymentAmount.toFixed(2);
                amountInput.readOnly = true;
                elements.paymentModal.style.display = 'flex';
            });
            elements.paymentButtonContainer.appendChild(paymentButton);
        }

        populateTrackingEvents(data.events);
        populateShipmentDetails(data.shipmentDetails);
    }

    function populateTrackingEvents(events) {
        if (!events || events.length === 0) {
            elements.allEventsTable.innerHTML = '<p>No events.</p>'; return;
        }
        let tableHTML = `<table><thead><tr><th>Date & Time</th><th>Status</th><th>Location</th></tr></thead><tbody>`;
        events.forEach(event => {
            tableHTML += `<tr><td>${event.timestamp}</td><td>${event.status}</td><td>${event.location}</td></tr>`;
        });
        tableHTML += '</tbody></table>';
        elements.allEventsTable.innerHTML = tableHTML;
    }

    function populateShipmentDetails(details) {
        if (!details) {
            elements.shipmentDetailsList.innerHTML = '<p>No details.</p>'; return;
        }
        elements.shipmentDetailsList.innerHTML = `<p><strong>Service:</strong> ${details.service}</p><p><strong>Weight:</strong> ${details.weight}</p>`;
    }

    // --- MODAL & ACCORDION LOGIC ---
    elements.closeModalBtn.addEventListener('click', () => { elements.paymentModal.style.display = 'none'; });
    elements.closeDeclineModalBtn.addEventListener('click', () => { elements.declineModal.style.display = 'none'; });
    window.addEventListener('click', (e) => {
        if (e.target === elements.paymentModal) elements.paymentModal.style.display = 'none';
        if (e.target === elements.declineModal) elements.declineModal.style.display = 'none';
    });
    elements.paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        elements.paymentModal.style.display = 'none';
        elements.declineModal.style.display = 'flex';
    });
    document.querySelectorAll('.faq-toggle').forEach(t => t.addEventListener('click', () => {
        t.classList.toggle('active');
        const content = t.nextElementSibling;
        content.style.display = content.style.display === 'block' ? 'none' : 'block';
    }));
});