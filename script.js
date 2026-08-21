/* =========================================
   SAVE ENERGY SCHOOL
   SCRIPT UTAMA
========================================= */


document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       MOBILE MENU
    ===================================== */

    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("show");

        });


        const navLinks =
            navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");

            });

        });

    }


    /* =====================================
       POINT SYSTEM
    ===================================== */

    let points =
        Number(localStorage.getItem("saveEnergyPoints")) || 0;


    function updatePoints() {

        const pointElement =
            document.getElementById("userPoints");

        if (pointElement) {

            pointElement.textContent = points;

        }

        localStorage.setItem(
            "saveEnergyPoints",
            points
        );
    }


    updatePoints();


    /* =====================================
       CHALLENGE
    ===================================== */

    const challengeButtons =
        document.querySelectorAll(".challenge-btn");


    challengeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const value =
                Number(button.dataset.points);

            points += value;

            updatePoints();

            button.textContent =
                "✓ Berhasil!";

            button.disabled = true;

            button.style.background =
                "#dcfce7";

            button.style.color =
                "#166534";

            alert(
                "🎉 Selamat! Kamu mendapatkan +" +
                value +
                " poin."
            );

        });

    });


    /* =====================================
       WATER CHECKLIST
    ===================================== */

    const waterButton =
        document.getElementById("waterComplete");


    if (waterButton) {

        waterButton.addEventListener(
            "click",
            function () {

                const checks =
                    document.querySelectorAll(
                        ".water-check"
                    );

                let completed = 0;

                checks.forEach(function (check) {

                    if (check.checked) {
                        completed++;
                    }

                });


                if (completed < checks.length) {

                    alert(
                        "💧 Yuk selesaikan semua checklist terlebih dahulu!"
                    );

                    return;
                }


                points += 10;

                updatePoints();

                alert(
                    "🌱 Hebat! Checklist hemat air selesai. +10 poin!"
                );

                waterButton.textContent =
                    "✓ Checklist Selesai";

                waterButton.disabled = true;

            }
        );

    }


    /* =====================================
       ENERGY CHECK
    ===================================== */

    const energyItems =
        document.querySelectorAll(
            ".class-check-item"
        );


    energyItems.forEach(function (item) {

        item.addEventListener(
            "click",
            function () {

                item.classList.toggle("checked");

            }
        );

    });


    const energyButton =
        document.getElementById("energyComplete");


    if (energyButton) {

        energyButton.addEventListener(
            "click",
            function () {

                const checked =
                    document.querySelectorAll(
                        ".class-check-item.checked"
                    ).length;


                if (checked < energyItems.length) {

                    alert(
                        "⚡ Pastikan semua peralatan sudah dicek!"
                    );

                    return;
                }


                points += 10;

                updatePoints();

                alert(
                    "⚡ Mantap! Kamu berhasil menyelesaikan pengecekan energi. +10 poin!"
                );

                energyButton.textContent =
                    "✓ Sudah Selesai";

                energyButton.disabled = true;

            }
        );

    }


    /* =====================================
       QUIZ
    ===================================== */

    const questions = [

        {
            question:
                "Apa yang harus dilakukan ketika meninggalkan kelas?",

            answers: [
                "Membiarkan lampu menyala",
                "Membiarkan AC menyala",
                "Mematikan peralatan yang tidak digunakan",
                "Menyalakan semua lampu"
            ],

            correct: 2
        },


        {
            question:
                "Apa yang harus dilakukan ketika menemukan keran bocor?",

            answers: [
                "Membiarkannya",
                "Melaporkannya kepada guru atau petugas",
                "Bermain dengan air",
                "Menutup mata"
            ],

            correct: 1
        },


        {
            question:
                "Mengapa kita harus menghemat energi?",

            answers: [
                "Agar listrik terbuang",
                "Agar semua alat menyala",
                "Untuk mengurangi pemborosan energi",
                "Supaya lampu selalu menyala"
            ],

            correct: 2
        },


        {
            question:
                "Bagaimana cara menghemat air?",

            answers: [
                "Membiarkan keran terbuka",
                "Menggunakan air sebanyak mungkin",
                "Menggunakan air secukupnya",
                "Bermain air"
            ],

            correct: 2
        },


        {
            question:
                "Apa manfaat Save Energy School?",

            answers: [
                "Meningkatkan pemborosan",
                "Membentuk kebiasaan peduli lingkungan",
                "Membuang sumber daya",
                "Menyalakan semua alat"
            ],

            correct: 1
        }

    ];


    let currentQuestion = 0;
    let quizScore = 0;
    let answered = false;


    const questionElement =
        document.getElementById("question");

    const answersElement =
        document.getElementById("answers");

    const numberElement =
        document.getElementById("questionNumber");

    const resultElement =
        document.getElementById("quizResult");

    const nextButton =
        document.getElementById("nextQuestion");


    function loadQuestion() {

        if (!questionElement) {
            return;
        }


        const data =
            questions[currentQuestion];


        numberElement.textContent =
            currentQuestion + 1;


        questionElement.textContent =
            data.question;


        answersElement.innerHTML = "";

        resultElement.textContent = "";

        nextButton.classList.add("hidden");

        answered = false;


        data.answers.forEach(
            function (answer, index) {

                const button =
                    document.createElement("button");

                button.className =
                    "answer-btn";

                button.textContent =
                    answer;


                button.addEventListener(
                    "click",
                    function () {

                        checkAnswer(
                            index,
                            button
                        );

                    }
                );


                answersElement.appendChild(
                    button
                );

            }
        );

    }


    function checkAnswer(index, button) {

        if (answered) {
            return;
        }

        answered = true;


        const correct =
            questions[currentQuestion].correct;


        const buttons =
            answersElement.querySelectorAll(
                ".answer-btn"
            );


        buttons.forEach(
            function (btn, i) {

                if (i === correct) {

                    btn.classList.add(
                        "correct"
                    );

                }

            }
        );


        if (index === correct) {

            quizScore++;

            resultElement.textContent =
                "🎉 Benar! Jawaban kamu tepat.";

            resultElement.style.color =
                "#166534";

        } else {

            button.classList.add("wrong");

            resultElement.textContent =
                "❌ Belum tepat. Jawaban yang benar sudah ditandai.";

            resultElement.style.color =
                "#991b1b";

        }


        nextButton.classList.remove(
            "hidden"
        );

    }


    if (nextButton) {

        nextButton.addEventListener(
            "click",
            function () {

                currentQuestion++;


                if (
                    currentQuestion >=
                    questions.length
                ) {

                    showQuizResult();

                    return;

                }


                loadQuestion();

            }
        );

    }


    function showQuizResult() {

        questionElement.textContent =
            "🎉 Kuis Selesai!";

        answersElement.innerHTML = "";

        numberElement.textContent =
            questions.length;

        resultElement.textContent =
            "Skor kamu: " +
            quizScore +
            " dari " +
            questions.length;

        nextButton.classList.add(
            "hidden"
        );


        if (quizScore === questions.length) {

            points += 20;

            updatePoints();

            resultElement.textContent +=
                " — Luar biasa! Kamu mendapatkan +20 poin.";

        }

    }


    loadQuestion();


    /* =====================================
       LOAD REPORT STATISTICS
    ===================================== */

    updateReportStatistics();

});


/* =========================================
   STATISTIK LAPORAN
========================================= */

function updateReportStatistics() {

    const reports =
        JSON.parse(
            localStorage.getItem(
                "saveEnergyReports"
            )
        ) || [];


    const total =
        document.getElementById(
            "totalReports"
        );

    const water =
        document.getElementById(
            "totalWaterReports"
        );

    const energy =
        document.getElementById(
            "totalEnergyReports"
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

}