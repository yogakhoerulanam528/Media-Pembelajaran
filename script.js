const questions = [
    {
        q: "Apa fungsi utama media pembelajaran bagi siswa?",
        a: ["Menambah beban belajar", "Mempermudah pemahaman konsep", "Hanya sebagai hiasan kelas", "Menggantikan peran guru sepenuhnya"],
        c: 1
    },
    {
        q: "E-learning merupakan singkatan dari...",
        a: ["Easy Learning", "Extended Learning", "Electronic Learning", "Efficient Learning"],
        c: 2
    },
    {
        q: "Manakah yang merupakan ciri khas e-learning?",
        a: ["Hanya bisa dilakukan tatap muka", "Menggunakan perangkat elektronik dan internet", "Tidak memerlukan koneksi listrik", "Wajib menggunakan buku cetak saja"],
        c: 1
    },
    {
        q: "Media visual yang membantu proses pembelajaran adalah...",
        a: ["Hanya teks polos", "Infografis dan Gambar", "Suara tanpa gambar", "Ruangan yang gelap"],
        c: 1
    },
    {
        q: "Keunggulan belajar secara digital adalah...",
        a: ["Waktu lebih kaku", "Materi sulit diperbarui", "Fleksibilitas waktu dan tempat", "Biaya cetak yang mahal"],
        c: 2
    }
];

let currentIdx = 0;
let score = 0;

function renderQuestion() {
    const area = document.getElementById('quiz-area');
    const data = questions[currentIdx];
    const progress = ((currentIdx + 1) / questions.length) * 100;

    area.innerHTML = `
        <div class="progress-bar"><div class="progress-fill" style="width: ${progress}%"></div></div>
        <span class="text-blue-600 font-bold text-sm uppercase tracking-widest">Pertanyaan ${currentIdx + 1}</span>
        <h3 class="text-2xl font-bold mt-2 mb-8">${data.q}</h3>
        <div class="space-y-3">
            ${data.a.map((opt, i) => `
                <button onclick="checkAnswer(${i})" class="option-btn">
                    ${opt}
                </button>
            `).join('')}
        </div>
    `;
}

function checkAnswer(selected) {
    if (selected === questions[currentIdx].c) {
        score++;
    }

    if (currentIdx < questions.length - 1) {
        currentIdx++;
        renderQuestion();
    } else {
        showFinalResult();
    }
}

function showFinalResult() {
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('result-area').classList.remove('hidden');
    
    const finalScore = (score / questions.length) * 100;
    document.getElementById('score-display').innerText = finalScore;
    
    const msg = finalScore >= 70 ? "Selamat! Kamu memahami materi dengan sangat baik." : "Jangan menyerah, coba pelajari lagi materinya.";
    document.getElementById('result-msg').innerText = msg;
}

function restartQuiz() {
    currentIdx = 0;
    score = 0;
    document.getElementById('quiz-area').classList.remove('hidden');
    document.getElementById('result-area').classList.add('hidden');
    renderQuestion();
}

// Start
window.onload = renderQuestion;