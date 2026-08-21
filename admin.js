/* =========================================
   ADMIN.JS
========================================= */


document.addEventListener(
    "DOMContentLoaded",
    function () {


        /* ================================
           MOBILE MENU
        ================================= */

        const menuToggle =
            document.getElementById(
                "menuToggle"
            );

        const navMenu =
            document.getElementById(
                "navMenu"
            );


        if (menuToggle && navMenu) {

            menuToggle.addEventListener(
                "click",
                function () {

                    navMenu.classList.toggle(
                        "show"
                    );

                }
            );

        }


        /* ================================
           FILTER
        ================================= */

        const filterType =
            document.getElementById(
                "filterType"
            );


        const filterStatus =
            document.getElementById(
                "filterStatus"
            );


        if (filterType) {

            filterType.addEventListener(
                "change",
                renderAdminReports
            );

        }


        if (filterStatus) {

            filterStatus.addEventListener(
                "change",
                renderAdminReports
            );

        }


        updateAdminDashboard();

    }
);


/* =========================================
   AMBIL DATA
========================================= */

function getReports() {

    return JSON.parse(
        localStorage.getItem(
            "saveEnergyReports"
        )
    ) || [];

}


/* =========================================
   DASHBOARD STATISTIK
========================================= */

function updateAdminDashboard() {

    const reports =
        getReports();


    const total =
        document.getElementById(
            "adminTotal"
        );


    const water =
        document.getElementById(
            "adminWater"
        );


    const energy =
        document.getElementById(
            "adminEnergy"
        );


    const pending =
        document.getElementById(
            "adminPending"
        );


    if (total) {

        total.textContent =
            reports.length;

    }


    if (water) {

        water.textContent =
            reports.filter(
                report =>
                    report.type === "air"
            ).length;

    }


    if (energy) {

        energy.textContent =
            reports.filter(
                report =>
                    report.type === "energi"
            ).length;

    }


    if (pending) {

        pending.textContent =
            reports.filter(
                report =>
                    report.status ===
                    "Belum Ditangani"
            ).length;

    }


    renderAdminReports();

}


/* =========================================
   RENDER LAPORAN ADMIN
========================================= */

function renderAdminReports() {

    const container =
        document.getElementById(
            "adminReports"
        );


    if (!container) {
        return;
    }


    const typeFilter =
        document.getElementById(
            "filterType"
        ).value;


    const statusFilter =
        document.getElementById(
            "filterStatus"
        ).value;


    let reports =
        getReports();


    /* ================================
       FILTER JENIS
    ================================= */

    if (typeFilter !== "all") {

        reports =
            reports.filter(
                report =>
                    report.type ===
                    typeFilter
            );

    }


    /* ================================
       FILTER STATUS
    ================================= */

    if (statusFilter !== "all") {

        reports =
            reports.filter(
                report =>
                    report.status ===
                    statusFilter
            );

    }


    if (reports.length === 0) {

        container.innerHTML = `

            <div class="admin-report-card">

                <h3>
                    📭 Tidak ada laporan
                </h3>

                <p>
                    Belum ada laporan yang
                    sesuai dengan filter.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    reports.forEach(
        function (report) {

            let icon = "🌱";


            if (report.type === "air") {
                icon = "💧";
            }

            if (report.type === "energi") {
                icon = "⚡";
            }


            let statusClass =
                "status-pending";


            if (
                report.status ===
                "Diproses"
            ) {

                statusClass =
                    "status-process";

            }


            if (
                report.status ===
                "Selesai"
            ) {

                statusClass =
                    "status-done";

            }


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "admin-report-card";


            card.innerHTML = `

                <div class="admin-report-header">

                    <div>

                        <h3>
                            ${icon}
                            ${escapeHTML(
                                getTypeName(
                                    report.type
                                )
                            )}
                        </h3>

                        <div class="report-meta">

                            <span class="meta-tag">
                                👤
                                ${escapeHTML(
                                    report.reporter
                                )}
                            </span>

                            <span class="meta-tag">
                                🏫
                                ${escapeHTML(
                                    report.className
                                )}
                            </span>

                            <span class="meta-tag">
                                📍
                                ${escapeHTML(
                                    report.location
                                )}
                            </span>

                            <span class="meta-tag">
                                📅
                                ${escapeHTML(
                                    report.date
                                )}
                            </span>

                        </div>

                    </div>


                    <span class="status ${statusClass}">
                        ${escapeHTML(
                            report.status
                        )}
                    </span>

                </div>


                <p>
                    <strong>
                        Deskripsi:
                    </strong>

                    ${escapeHTML(
                        report.description
                    )}
                </p>


                <div class="admin-actions">

                    ${
                        report.status !==
                        "Diproses"
                        ?
                        `
                        <button
                            class="action-btn process-btn"
                            onclick="updateStatus(${report.id}, 'Diproses')">

                            ⏳ Proses

                        </button>
                        `
                        :
                        ""
                    }


                    ${
                        report.status !==
                        "Selesai"
                        ?
                        `
                        <button
                            class="action-btn done-btn"
                            onclick="updateStatus(${report.id}, 'Selesai')">

                            ✓ Selesai

                        </button>
                        `
                        :
                        ""
                    }


                    <button
                        class="action-btn delete-btn"
                        onclick="deleteReport(${report.id})">

                        🗑 Hapus

                    </button>

                </div>

            `;


            container.appendChild(card);

        }
    );

}


/* =========================================
   UPDATE STATUS
========================================= */

function updateStatus(
    id,
    newStatus
) {

    let reports =
        getReports();


    const report =
        reports.find(
            item =>
                item.id === id
        );


    if (!report) {
        return;
    }


    report.status =
        newStatus;


    localStorage.setItem(
        "saveEnergyReports",
        JSON.stringify(reports)
    );


    updateAdminDashboard();


    alert(
        "Status laporan berhasil diubah menjadi: " +
        newStatus
    );

}


/* =========================================
   HAPUS LAPORAN
========================================= */

function deleteReport(id) {

    const confirmDelete =
        confirm(
            "Apakah kamu yakin ingin menghapus laporan ini?"
        );


    if (!confirmDelete) {
        return;
    }


    let reports =
        getReports();


    reports =
        reports.filter(
            report =>
                report.id !== id
        );


    localStorage.setItem(
        "saveEnergyReports",
        JSON.stringify(reports)
    );


    updateAdminDashboard();


    alert(
        "Laporan berhasil dihapus."
    );

}


/* =========================================
   NAMA JENIS
========================================= */

function getTypeName(type) {

    if (type === "air") {
        return "Masalah Air";
    }

    if (type === "energi") {
        return "Masalah Energi";
    }

    return "Masalah Lainnya";

}


/* =========================================
   SECURITY
========================================= */

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value;

    return div.innerHTML;

}