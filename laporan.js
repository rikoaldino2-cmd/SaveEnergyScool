/* =========================================
   LAPORAN.JS
   SAVE ENERGY SCHOOL
========================================= */

const REPORT_STORAGE = "saveEnergyReports";


/* =========================================
   DOM CONTENT LOADED
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MOBILE MENU
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

        });


        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");

            });

        });

    }


    /* =====================================
       FORM LAPORAN
    ===================================== */

    const form = document.getElementById("reportForm");
    const message = document.getElementById("reportMessage");


    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();


            /* =========================
               AMBIL DATA FORM
            ========================= */

            const reporter =
                document.getElementById("reporter")?.value.trim() || "";

            const className =
                document.getElementById("className")?.value || "";

            const typeInput =
                document.getElementById("reportType")?.value || "";

            const location =
                document.getElementById("location")?.value.trim() || "";

            const description =
                document.getElementById("description")?.value.trim() || "";


            /* =========================
               VALIDASI
            ========================= */

            if (
                !reporter ||
                !className ||
                !typeInput ||
                !location ||
                !description
            ) {

                showMessage(
                    "❌ Mohon lengkapi semua data laporan.",
                    "error"
                );

                return;
            }


            if (reporter.length < 2) {

                showMessage(
                    "❌ Nama pelapor minimal 2 karakter.",
                    "error"
                );

                return;
            }


            if (location.length < 3) {

                showMessage(
                    "❌ Lokasi masalah terlalu singkat.",
                    "error"
                );

                return;
            }


            if (description.length < 10) {

                showMessage(
                    "❌ Deskripsi laporan minimal 10 karakter.",
                    "error"
                );

                return;
            }


            /* =========================
               NORMALISASI JENIS
            ========================= */

            let type = "";

            if (typeInput.toLowerCase() === "air") {

                type = "Air";

            } else if (
                typeInput.toLowerCase() === "energi"
            ) {

                type = "Energi";

            } else {

                type = typeInput;

            }


            /* =========================
               DATA USER LOGIN
            ========================= */

            let loggedInUser = null;

            try {

                loggedInUser = JSON.parse(
                    localStorage.getItem("loggedInUser")
                );

            } catch (error) {

                loggedInUser = null;

            }


            /* =========================
               WAKTU
            ========================= */

            const now = new Date();


            /* =========================
               DATA LAPORAN
            ========================= */

            const report = {

                id:
                    Date.now() +
                    "_" +
                    Math.random()
                        .toString(36)
                        .substring(2, 8),

                userId:
                    loggedInUser?.id || "",

                user:
                    loggedInUser?.name || reporter,

                username:
                    loggedInUser?.username || "",

                reporter:
                    reporter,

                className:
                    className,

                type:
                    type,

                title:
                    type === "Air"
                        ? "Pemborosan Air"
                        : type === "Energi"
                            ? "Pemborosan Energi"
                            : "Laporan Lingkungan",

                location:
                    location,

                description:
                    description,

                status:
                    "Menunggu",

                date:
                    now.toLocaleDateString(
                        "id-ID",
                        {
                            day: "2-digit",
                            month: "long",
                            year: "numeric"
                        }
                    ),

                time:
                    now.toLocaleTimeString(
                        "id-ID",
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    ),

                createdAt:
                    now.toISOString()

            };


            /* =========================
               AMBIL LAPORAN LAMA
            ========================= */

            let reports = [];

            try {

                const storedReports =
                    localStorage.getItem(REPORT_STORAGE);

                if (storedReports) {

                    reports = JSON.parse(storedReports);

                }

                if (!Array.isArray(reports)) {

                    reports = [];

                }

            } catch (error) {

                console.error(
                    "Gagal membaca data laporan:",
                    error
                );

                reports = [];

            }


            /* =========================
               TAMBAHKAN LAPORAN
            ========================= */

            reports.unshift(report);


            /* =========================
               SIMPAN
            ========================= */

            try {

                localStorage.setItem(
                    REPORT_STORAGE,
                    JSON.stringify(reports)
                );

            } catch (error) {

                console.error(
                    "Gagal menyimpan laporan:",
                    error
                );

                showMessage(
                    "❌ Laporan gagal disimpan. Penyimpanan browser mungkin penuh.",
                    "error"
                );

                return;
            }


            /* =========================
               BERHASIL
            ========================= */

            showMessage(
                "✅ Laporan berhasil dikirim! Terima kasih sudah membantu menjaga lingkungan sekolah.",
                "success"
            );


            /* =========================
               RESET FORM
            ========================= */

            form.reset();


            /* =========================
               UPDATE
            ========================= */

            renderMyReports();

            updatePageStatistics();


            /* =========================
               RESET COUNTER
            ========================= */

            const charCount =
                document.getElementById("charCount");

            if (charCount) {

                charCount.textContent = "0";

            }


            /* =========================
               SCROLL KE PESAN
            ========================= */

            if (message) {

                message.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });

            }

        });

    }


    /* =====================================
       CHARACTER COUNTER
    ===================================== */

    const description =
        document.getElementById("description");

    const charCount =
        document.getElementById("charCount");


    if (description && charCount) {

        function updateCharacterCount() {

            charCount.textContent =
                description.value.length;

        }


        description.addEventListener(
            "input",
            updateCharacterCount
        );


        updateCharacterCount();

    }


    /* =====================================
       LOAD DATA
    ===================================== */

    renderMyReports();

    updatePageStatistics();

});


/* =========================================
   PESAN FORM
========================================= */

function showMessage(text, type) {

    const message =
        document.getElementById("reportMessage");


    if (!message) {

        return;

    }


    const className =
        type === "success"
            ? "form-message form-success"
            : "form-message form-error";


    message.innerHTML = `

        <div class="${className}">

            ${escapeHTML(text)}

        </div>

    `;

}


/* =========================================
   TAMPILKAN RIWAYAT LAPORAN
========================================= */

function renderMyReports() {

    const container =
        document.getElementById("myReports");


    if (!container) {

        return;

    }


    let reports = [];


    try {

        const storedReports =
            localStorage.getItem(REPORT_STORAGE);


        if (storedReports) {

            reports = JSON.parse(storedReports);

        }


        if (!Array.isArray(reports)) {

            reports = [];

        }

    } catch (error) {

        console.error(
            "Gagal membaca riwayat laporan:",
            error
        );

        reports = [];

    }


    /* =====================================
       BELUM ADA LAPORAN
    ===================================== */

    if (reports.length === 0) {

        container.innerHTML = `

            <div class="report-card">

                <h3>
                    📭 Belum ada laporan
                </h3>

                <p>
                    Laporan yang kamu kirim akan muncul di sini.
                </p>

            </div>

        `;

        return;

    }


    /* =====================================
       BERSIHKAN
    ===================================== */

    container.innerHTML = "";


    /* =====================================
       TAMPILKAN
    ===================================== */

    reports.forEach(function (report) {

        let icon = "🌱";


        /* =========================
           ICON
        ========================= */

        if (
            report.type &&
            String(report.type).toLowerCase() === "air"
        ) {

            icon = "💧";

        } else if (
            report.type &&
            String(report.type).toLowerCase() === "energi"
        ) {

            icon = "⚡";

        }


        /* =========================
           STATUS
        ========================= */

        const status =
            report.status || "Menunggu";


        let statusClass =
            "status-pending";


        const normalizedStatus =
            String(status).toLowerCase();


        if (
            normalizedStatus === "diproses"
        ) {

            statusClass =
                "status-process";

        } else if (
            normalizedStatus === "selesai"
        ) {

            statusClass =
                "status-done";

        }


        /* =========================
           CARD
        ========================= */

        const card =
            document.createElement("div");


        card.className =
            "report-card";


        card.innerHTML = `

            <div class="report-card-top">

                <div>

                    <h3>

                        ${icon}

                        ${escapeHTML(
                            getTypeName(report.type)
                        )}

                    </h3>


                    <p>

                        📍

                        ${escapeHTML(
                            report.location || "-"
                        )}

                    </p>

                </div>


                <span class="status ${statusClass}">

                    ${escapeHTML(status)}

                </span>

            </div>


            <p>

                <strong>
                    Pelapor:
                </strong>

                ${escapeHTML(
                    report.reporter ||
                    report.user ||
                    "-"
                )}

            </p>


            <p>

                <strong>
                    Kelas:
                </strong>

                ${escapeHTML(
                    report.className || "-"
                )}

            </p>


            <p>

                <strong>
                    Tanggal:
                </strong>

                ${escapeHTML(
                    report.date || "-"
                )}

                ${
                    report.time
                        ? " - " +
                          escapeHTML(report.time)
                        : ""
                }

            </p>


            <p style="margin-top:10px;">

                ${escapeHTML(
                    report.description || "-"
                )}

            </p>

        `;


        container.appendChild(card);

    });

}


/* =========================================
   NAMA JENIS LAPORAN
========================================= */

function getTypeName(type) {

    if (!type) {

        return "Masalah Lainnya";

    }


    const normalizedType =
        String(type).toLowerCase();


    if (normalizedType === "air") {

        return "Masalah Air";

    }


    if (normalizedType === "energi") {

        return "Masalah Energi";

    }


    return "Masalah Lainnya";

}


/* =========================================
   UPDATE STATISTIK
========================================= */

function updatePageStatistics() {

    const totalWater =
        document.getElementById(
            "totalWaterReports"
        );


    const totalEnergy =
        document.getElementById(
            "totalEnergyReports"
        );


    const totalReports =
        document.getElementById(
            "totalReports"
        );


    const userPoints =
        document.getElementById(
            "userPoints"
        );


    let reports = [];


    try {

        const storedReports =
            localStorage.getItem(REPORT_STORAGE);


        if (storedReports) {

            reports =
                JSON.parse(storedReports);

        }


        if (!Array.isArray(reports)) {

            reports = [];

        }

    } catch (error) {

        console.error(
            "Gagal membaca statistik laporan:",
            error
        );

        reports = [];

    }


    /* =====================================
       AIR
    ===================================== */

    const waterReports =
        reports.filter(function (report) {

            return (
                report &&
                report.type &&
                String(report.type).toLowerCase() === "air"
            );

        }).length;


    /* =====================================
       ENERGI
    ===================================== */

    const energyReports =
        reports.filter(function (report) {

            return (
                report &&
                report.type &&
                String(report.type).toLowerCase() === "energi"
            );

        }).length;


    /* =====================================
       TOTAL
    ===================================== */

    const total =
        reports.length;


    /* =====================================
       POIN
       1 laporan = 10 poin
    ===================================== */

    const points =
        total * 10;


    /* =====================================
       TAMPILKAN
    ===================================== */

    if (totalWater) {

        totalWater.textContent =
            waterReports;

    }


    if (totalEnergy) {

        totalEnergy.textContent =
            energyReports;

    }


    if (totalReports) {

        totalReports.textContent =
            total;

    }


    if (userPoints) {

        userPoints.textContent =
            points;

    }

}


/* =========================================
   STORAGE EVENT
========================================= */

window.addEventListener(
    "storage",
    function (event) {

        if (
            event.key === REPORT_STORAGE
        ) {

            renderMyReports();

            updatePageStatistics();

        }

    }
);


/* =========================================
   SECURITY
   MENCEGAH HTML DARI USER
========================================= */

function escapeHTML(value) {

    const div =
        document.createElement("div");


    div.textContent =
        value ?? "";


    return div.innerHTML;

}