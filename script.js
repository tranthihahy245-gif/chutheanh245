const methodData = {
  pomodoro: {
    title: 'Pomodoro – phù hợp khi bạn cần vào guồng nhanh',
    description:
      'Hãy chia buổi học thành 4 phiên 25 phút. Mỗi phiên chỉ tập trung vào một nhiệm vụ nhỏ, sau đó nghỉ 5 phút. Sau 4 phiên, nghỉ dài 15–20 phút để não bộ phục hồi.',
    points: [
      'Bắt đầu bằng mục tiêu nhỏ, rõ ràng.',
      'Tắt thông báo trong suốt phiên học.',
      'Đánh dấu số Pomodoro hoàn thành mỗi ngày.'
    ]
  },
  'active-recall': {
    title: 'Active Recall – phù hợp khi bạn muốn nhớ lâu hơn',
    description:
      'Thay vì đọc đi đọc lại, hãy đóng tài liệu và tự trả lời câu hỏi bằng trí nhớ. Đây là cách ép não truy xuất thông tin, từ đó giúp ghi nhớ sâu và bền.',
    points: [
      'Biến tiêu đề bài học thành câu hỏi.',
      'Tự viết lại ý chính mà không nhìn sách.',
      'Kiểm tra lỗ hổng kiến thức ngay sau khi trả lời.'
    ]
  },
  'spaced-repetition': {
    title: 'Spaced Repetition – phù hợp khi bạn sợ quên nhanh',
    description:
      'Ôn tập theo chu kỳ giãn cách: ôn lại sau 1 ngày, 3 ngày, 7 ngày và 14 ngày. Việc lặp lại đúng lúc giúp não củng cố thông tin trước khi quên hẳn.',
    points: [
      'Lập lịch ôn sau mỗi buổi học mới.',
      'Kết hợp flashcard để ôn nhanh.',
      'Ưu tiên ôn phần bạn vừa trả lời sai.'
    ]
  },
  mindmap: {
    title: 'Mindmap – phù hợp khi bạn cần nhìn tổng thể',
    description:
      'Dùng sơ đồ nhánh để gom các ý chính của một chương học. Cách này đặc biệt hữu ích khi môn học có nhiều khái niệm liên quan với nhau.',
    points: [
      'Đặt chủ đề ở trung tâm.',
      'Mỗi nhánh lớn là một chương hoặc một ý chính.',
      'Dùng màu sắc để phân loại nội dung.'
    ]
  },
  feynman: {
    title: 'Feynman – phù hợp khi bạn muốn hiểu sâu',
    description:
      'Hãy thử giải thích kiến thức bằng lời thật đơn giản như đang dạy cho người mới bắt đầu. Chỗ nào giải thích còn rối là chỗ bạn chưa hiểu chắc.',
    points: [
      'Giải thích lại bằng từ ngữ đời thường.',
      'Phát hiện đoạn nào mình còn mơ hồ.',
      'Quay lại tài liệu và học lại đúng phần còn hổng.'
    ]
  }
};

const suggestionData = {
  focus: {
    title: 'Pomodoro + kỹ năng tập trung',
    message:
      'Bạn nên bắt đầu với Pomodoro để giảm áp lực khi vào học. Hãy chia buổi học thành phiên ngắn và đặt mục tiêu thật cụ thể cho từng phiên.'
  },
  memory: {
    title: 'Active Recall + Spaced Repetition',
    message:
      'Đây là cặp phương pháp phù hợp nhất để nhớ lâu. Hãy tự kiểm tra bằng câu hỏi rồi lên lịch ôn lại theo chu kỳ 1-3-7 ngày.'
  },
  understand: {
    title: 'Feynman',
    message:
      'Nếu bạn cần hiểu sâu, hãy giải thích lại bài bằng ngôn ngữ đơn giản và tự tìm ra phần mình chưa thật sự nắm chắc.'
  },
  overview: {
    title: 'Mindmap',
    message:
      'Khi nội dung nhiều và rời rạc, mindmap sẽ giúp bạn thấy cấu trúc lớn trước rồi mới đi vào chi tiết.'
  }
};

const storageKeys = {
  schedule: 'ht_hoc_schedule',
  flashcards: 'ht_hoc_flashcards',
  tracker: 'ht_hoc_tracker'
};

const methodCards = document.querySelectorAll('.method-card');
const methodTitle = document.getElementById('method-title');
const methodDescription = document.getElementById('method-description');
const methodPoints = document.getElementById('method-points');
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');

const scheduleForm = document.getElementById('schedule-form');
const scheduleList = document.getElementById('schedule-list');
const flashcardForm = document.getElementById('flashcard-form');
const flashcardStack = document.getElementById('flashcard-stack');
const trackerForm = document.getElementById('tracker-form');
const trackerChart = document.getElementById('tracker-chart');
const suggestionForm = document.getElementById('suggestion-form');
const suggestionResult = document.getElementById('suggestion-result');
const learningStyleForm = document.getElementById('learning-style-form');
const learningStyleResult = document.getElementById('learning-style-result');
const memoryForm = document.getElementById('memory-form');
const memoryResult = document.getElementById('memory-result');
const communityForm = document.getElementById('community-form');
const communityLatestTitle = document.getElementById('community-latest-title');
const communityLatestContent = document.getElementById('community-latest-content');

const display = document.getElementById('pomodoro-display');
const startBtn = document.getElementById('start-timer');
const pauseBtn = document.getElementById('pause-timer');
const resetBtn = document.getElementById('reset-timer');
const presetButtons = document.querySelectorAll('.preset');

let scheduleItems = loadFromStorage(storageKeys.schedule, [
  { subject: 'Toán', duration: 45, priority: 'Cao', timeSlot: '19:30 - 21:00' },
  { subject: 'Tiếng Anh', duration: 30, priority: 'Trung bình', timeSlot: '06:30 - 08:00' }
]);

let flashcards = loadFromStorage(storageKeys.flashcards, [
  { front: 'Pomodoro là gì?', back: 'Phương pháp học tập trung theo phiên ngắn, thường 25 phút.' },
  { front: 'Active Recall nghĩa là gì?', back: 'Tự nhớ lại thông tin thay vì chỉ đọc lại tài liệu.' }
]);

let trackerData = loadFromStorage(storageKeys.tracker, [
  { day: 'T2', hours: 2 },
  { day: 'T3', hours: 3 },
  { day: 'T4', hours: 2.5 },
  { day: 'T5', hours: 4 },
  { day: 'T6', hours: 3.5 }
]);

let timerMinutes = 25;
let timeLeft = timerMinutes * 60;
let timerId = null;

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore storage issues in restricted environments.
  }
}

function renderMethod(methodKey) {
  const method = methodData[methodKey];
  if (!method) return;

  methodTitle.textContent = method.title;
  methodDescription.textContent = method.description;
  methodPoints.innerHTML = method.points.map((point) => `<li>${point}</li>`).join('');

  methodCards.forEach((card) => {
    const active = card.dataset.method === methodKey;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-pressed', String(active));
  });
}

methodCards.forEach((card) => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('click', () => renderMethod(card.dataset.method));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      renderMethod(card.dataset.method);
    }
  });
});

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('is-open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('is-open'));
  });
}

function getPriorityClass(priority) {
  if (priority === 'Cao') return 'high';
  if (priority === 'Trung bình') return 'medium';
  return 'light';
}

function renderSchedule() {
  if (!scheduleList) return;

  if (!scheduleItems.length) {
    scheduleList.innerHTML = '<li class="empty-state">Chưa có mục nào. Hãy thêm một phiên học đầu tiên.</li>';
    return;
  }

  scheduleList.innerHTML = scheduleItems
    .map(
      (item) => `
        <li>
          <div>
            <strong>${item.subject}</strong>
            <div class="schedule-meta">
              <span>${item.timeSlot}</span>
              <span>${item.duration} phút</span>
            </div>
          </div>
          <span class="schedule-priority ${getPriorityClass(item.priority)}">${item.priority}</span>
        </li>
      `
    )
    .join('');
}

scheduleForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const subject = document.getElementById('subject').value.trim();
  const duration = Number(document.getElementById('duration').value);
  const priority = document.getElementById('priority').value;
  const timeSlot = document.getElementById('time-slot').value;

  if (!subject || !duration) return;

  scheduleItems.unshift({ subject, duration, priority, timeSlot });
  saveToStorage(storageKeys.schedule, scheduleItems);
  renderSchedule();
  scheduleForm.reset();
  document.getElementById('duration').value = 45;
});

function renderFlashcards() {
  if (!flashcardStack) return;

  if (!flashcards.length) {
    flashcardStack.innerHTML = '<div class="empty-state">Bạn chưa có flashcard nào. Hãy tạo thẻ đầu tiên.</div>';
    return;
  }

  flashcardStack.innerHTML = flashcards
    .map(
      (card, index) => `
        <button class="flashcard" type="button" data-index="${index}" aria-label="Lật flashcard ${index + 1}">
          <span class="flashcard-inner">
            <span class="flashcard-face front">
              <span class="flashcard-label">Mặt trước</span>
              <p>${card.front}</p>
            </span>
            <span class="flashcard-face back">
              <span class="flashcard-label">Mặt sau</span>
              <p>${card.back}</p>
            </span>
          </span>
        </button>
      `
    )
    .join('');

  document.querySelectorAll('.flashcard').forEach((button) => {
    button.addEventListener('click', () => {
      button.classList.toggle('is-flipped');
    });
  });
}

flashcardForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const front = document.getElementById('flashcard-front').value.trim();
  const back = document.getElementById('flashcard-back').value.trim();

  if (!front || !back) return;

  flashcards.unshift({ front, back });
  saveToStorage(storageKeys.flashcards, flashcards);
  renderFlashcards();
  flashcardForm.reset();
});

function renderTracker() {
  if (!trackerChart) return;

  if (!trackerData.length) {
    trackerChart.innerHTML = '<div class="empty-state">Chưa có dữ liệu giờ học để hiển thị.</div>';
    return;
  }

  const maxValue = Math.max(...trackerData.map((item) => item.hours), 1);

  trackerChart.innerHTML = trackerData
    .map((item) => {
      const height = Math.max((item.hours / maxValue) * 150, 18);
      return `
        <div class="chart-bar">
          <span class="chart-value">${item.hours}h</span>
          <div class="chart-bar-fill" style="height: ${height}px"></div>
          <span class="chart-label">${item.day}</span>
        </div>
      `;
    })
    .join('');
}

trackerForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const day = document.getElementById('tracker-day').value.trim();
  const hours = Number(document.getElementById('tracker-hours').value);
  if (!day || !hours) return;

  trackerData.push({ day, hours });
  trackerData = trackerData.slice(-7);
  saveToStorage(storageKeys.tracker, trackerData);
  renderTracker();
  trackerForm.reset();
  document.getElementById('tracker-hours').value = 2;
});

suggestionForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const goal = document.getElementById('goal-select').value;
  const suggestion = suggestionData[goal];
  suggestionResult.innerHTML = `<strong>${suggestion.title}</strong><br />${suggestion.message}`;
});

learningStyleForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(learningStyleForm);
  const counts = { visual: 0, reading: 0, practice: 0 };

  answers.forEach((value) => {
    counts[value] += 1;
  });

  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const mapping = {
    visual:
      '<strong>Phong cách học trực quan.</strong><br />Bạn nên dùng mindmap, màu sắc, sơ đồ và hình ảnh để ghi nhớ nhanh hơn.',
    reading:
      '<strong>Phong cách học qua ghi chép.</strong><br />Bạn hợp với Cornell notes, tóm tắt ngắn và hệ thống hóa nội dung bằng chữ.',
    practice:
      '<strong>Phong cách học qua thực hành.</strong><br />Bạn sẽ tiến bộ nhanh khi tự làm bài, dùng flashcard và active recall thường xuyên.'
  };

  learningStyleResult.innerHTML = mapping[best];
});

memoryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(memoryForm);
  const counts = { image: 0, sound: 0, logic: 0 };

  answers.forEach((value) => {
    counts[value] += 1;
  });

  const best = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  const mapping = {
    image:
      '<strong>Bạn ghi nhớ tốt bằng hình ảnh.</strong><br />Hãy ưu tiên mindmap nhiều màu, biểu tượng và flashcard có từ khóa ngắn.',
    sound:
      '<strong>Bạn ghi nhớ tốt bằng âm thanh và nhịp điệu.</strong><br />Hãy thử đọc nhẩm theo nhịp hoặc tự ghi âm nội dung để nghe lại.',
    logic:
      '<strong>Bạn ghi nhớ tốt bằng cấu trúc logic.</strong><br />Hãy hiểu bản chất trước, rồi mới tóm tắt thành sơ đồ hoặc bảng hệ thống.'
  };

  memoryResult.innerHTML = mapping[best];
});

communityForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.getElementById('community-title').value.trim();
  const content = document.getElementById('community-content').value.trim();

  if (!title || !content) return;

  communityLatestTitle.textContent = title;
  communityLatestContent.textContent = content;
  communityForm.reset();
});

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const remainingSeconds = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainingSeconds}`;
}

function updateDisplay() {
  if (display) {
    display.textContent = formatTime(timeLeft);
  }
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  if (timerId) return;

  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft -= 1;
      updateDisplay();
      return;
    }

    stopTimer();
    display.textContent = 'Hoàn thành!';
  }, 1000);
}

function setMinutes(minutes) {
  timerMinutes = minutes;
  timeLeft = minutes * 60;
  stopTimer();
  updateDisplay();

  presetButtons.forEach((button) => {
    button.classList.toggle('is-active', Number(button.dataset.minutes) === minutes);
  });
}

presetButtons.forEach((button) => {
  button.addEventListener('click', () => setMinutes(Number(button.dataset.minutes)));
});

startBtn?.addEventListener('click', startTimer);
pauseBtn?.addEventListener('click', stopTimer);
resetBtn?.addEventListener('click', () => setMinutes(timerMinutes));

renderMethod('pomodoro');
renderSchedule();
renderFlashcards();
renderTracker();
updateDisplay();
