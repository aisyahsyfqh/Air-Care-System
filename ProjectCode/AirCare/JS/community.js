const DB_NAME = 'AirCareCommunityDB';
const DB_VERSION = 1;
const STORE_NAME = 'reports';
let dbInstance = null;

// Track map instances globally
let mapInstance = null;
let activeMarker = null;

function initDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = function (event) {
            const db = event.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            }
        };
        request.onsuccess = function (event) {
            dbInstance = event.target.result;
            resolve(dbInstance);
        };
        request.onerror = function (event) {
            reject('IndexedDB initialization failed: ' + event.target.error);
        };
    });
}

function saveReportToDB(report) {
    return new Promise((resolve, reject) => {
        const transaction = dbInstance.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.add(report);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

function getAllReportsFromDB() {
    return new Promise((resolve, reject) => {
        const transaction = dbInstance.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function deleteReportFromDB(id) {
    return new Promise((resolve, reject) => {
        const transaction = dbInstance.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
    });
}

async function seedDatabaseIfEmpty() {
    const records = await getAllReportsFromDB();
    if (records.length === 0) {
        const initialMock = [
            {
                location: "Gong Badak (Campus Border)",
                issueType: "Open Burning",
                description: "Open brush fire sighted behind student housing units. High ash density floating on breeze.",
                timestamp: "12 mins ago",
                image: "",
                isUserReport: false
            },
            {
                location: "Kuala Nerus Bypass Track",
                issueType: "Heavy Haze",
                description: "Thick smog layers settling down on highway tracks. Drivers should slow down due to visibility checks.",
                timestamp: "2 hours ago",
                image: "",
                isUserReport: false
            }
        ];
        for (const item of initialMock) {
            await saveReportToDB(item);
        }
    }
}

// Map Initialization Engine Setup
function initializeMapPicker() {
    const mapElement = document.getElementById('pickerMap');
    if (!mapElement) return;
    const defaultLat = 5.4054;
    const defaultLng = 103.0877;

    mapInstance = L.map('pickerMap', {
        zoomControl: false
    }).setView([defaultLat, defaultLng], 14);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }).addTo(mapInstance);

    mapInstance.on('click', function (e) {
        const clickedLat = e.latlng.lat.toFixed(5);
        const clickedLng = e.latlng.lng.toFixed(5);

        if (activeMarker) {
            activeMarker.setLatLng(e.latlng);
        } else {
            activeMarker = L.marker(e.latlng).addTo(mapInstance);
        }

        const locationInput = document.getElementById('location');
        if (locationInput) {
            locationInput.value = `Pinpoint: [${clickedLat}, ${clickedLng}]`;
        }
    });
}

async function renderGlobalFeed() {
    const container = document.getElementById('feedContainer');
    if (!container) return;

    const data = await getAllReportsFromDB();
    container.innerHTML = '';

    data.reverse().forEach((report, index) => {
        const badgeColor = report.issueType === 'Open Burning' || report.issueType === 'Industrial Smoke' ? 'badge-severe' : 'badge-caution';
        const personalMarker = report.isUserReport ? ` <span style="color:#ffffff; font-size:11px; font-weight:700; background:rgba(0,0,0,0.2); padding:2px 6px; border-radius:6px;">• You</span>` : '';

        let imageElementHTML = '';
        if (report.image) {
            imageElementHTML = `<img src="${report.image}" class="attached-report-img" alt="Evidence Scan">`;
        }

        const cardHTML = `
            <article class="community-card" style="animation-delay: ${index * 0.05}s">
                <div class="card-top-row">
                    <span class="card-location"><i class="bi bi-geo-alt-fill"></i> ${report.location}</span>
                    <span class="status-badge ${badgeColor}">${report.issueType}</span>
                </div>
                <div class="card-time-marker"><i class="bi bi-clock-fill"></i> Reported: ${report.timestamp}${personalMarker}</div>
                ${imageElementHTML}
                <p class="card-description">${report.description}</p>
            </article>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}

async function renderMyReportsFeed() {
    const container = document.getElementById('myReportsContainer');
    if (!container) return;

    const data = await getAllReportsFromDB();
    const myReports = data.filter(item => item.isUserReport === true);
    container.innerHTML = '';

    if (myReports.length === 0) {
        container.innerHTML = `
            <div class="community-card" style="text-align: center; color: white; padding: 40px 20px; width: 100%;">
                <i class="bi bi-folder-x" style="font-size: 32px; display:block; margin-bottom:8px;"></i>
                <p style="font-size: 14px; font-weight:500;">No incident traces recorded by your profile yet.</p>
            </div>
        `;
        return;
    }

    myReports.reverse().forEach((report, index) => {
        const badgeColor = report.issueType === 'Open Burning' || report.issueType === 'Industrial Smoke' ? 'badge-severe' : 'badge-caution';

        let imageElementHTML = '';
        if (report.image) {
            imageElementHTML = `<img src="${report.image}" class="attached-report-img" alt="Evidence Scan">`;
        }

        const cardHTML = `
            <article class="community-card" style="animation-delay: ${index * 0.05}s">
                <div class="card-top-row">
                    <span class="card-location"><i class="bi bi-geo-alt-fill"></i> ${report.location}</span>
                    <span class="status-badge ${badgeColor}">${report.issueType}</span>
                </div>
                <div class="card-time-marker"><i class="bi bi-clock-fill"></i> Reported: ${report.timestamp}</div>
                ${imageElementHTML}
                <p class="card-description">${report.description}</p>
                <button class="delete-report-trigger" onclick="deleteReportRecord(${report.id})">
                    <i class="bi bi-trash3-fill"></i> Remove Report
                </button>
            </article>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}

window.deleteReportRecord = async function (id) {
    if (confirm("Permanently strip this incident tracing log from public directories?")) {
        await deleteReportFromDB(id);
        renderMyReportsFeed();
    }
};

let encodedImageBase64 = "";
const fileInputElement = document.getElementById('imageFile');
if (fileInputElement) {
    fileInputElement.addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (event) {
            encodedImageBase64 = event.target.result;
            const previewImg = document.getElementById('mediaPreview');
            previewImg.src = encodedImageBase64;
            previewImg.style.display = 'block';
        };
        reader.readAsDataURL(file);
    });
}

const reportFormElement = document.getElementById('reportForm');
if (reportFormElement) {
    reportFormElement.addEventListener('submit', async function (e) {
        e.preventDefault();

        const dataPayload = {
            location: document.getElementById('location').value.trim(),
            issueType: document.getElementById('issueType').value,
            description: document.getElementById('description').value.trim(),
            image: encodedImageBase64,
            timestamp: "Just Now",
            isUserReport: true
        };

        await saveReportToDB(dataPayload);
        window.location.href = 'my-reports.html';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initDatabase()
        .then(async () => {
            await seedDatabaseIfEmpty();
            initializeMapPicker();
            renderGlobalFeed();
            renderMyReportsFeed();
        })
        .catch(err => console.error(err));
});