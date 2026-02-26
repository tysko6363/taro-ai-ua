const OPENAI_API_KEY = "openai_key";
let firstMessageSent = false;

function openModal(type = 'login') {
  document.getElementById("modal").style.display = "flex";
  switchForm(type);
}

function switchForm(type) {
  document.getElementById("login-form").style.display = type === 'login' ? "block" : "none";
  document.getElementById("register-form").style.display = type === 'register' ? "block" : "none";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
}

function autoResizeTextarea(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

document.getElementById("question").addEventListener("input", function () {
  autoResizeTextarea(this);
});

document.getElementById("question").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    askFortune();
  }
});

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  msg.innerText = text;
  document.getElementById("chat-container").appendChild(msg);
  document.getElementById("chat-container").scrollTop = document.getElementById("chat-container").scrollHeight;
  return msg;
}

async function askFortune() {
  const questionInput = document.getElementById("question");
  const question = questionInput.value.trim();
  if (!question) return;

  if (!firstMessageSent) {
    document.getElementById("start-message").style.display = "none";
    document.getElementById("chat-container").style.display = "flex";
    document.getElementById("app").style.justifyContent = "flex-start";
    document.getElementById("input-area").classList.remove("centered");
    firstMessageSent = true;
  }

  addMessage(question, "user");
  questionInput.value = "";
  autoResizeTextarea(questionInput);
  const loadingMsg = addMessage("🔮 Ворожу", "bot");
  saveToHistory(question);

  let dotCount = 0;
  const dotsInterval = setInterval(() => {
    dotCount = (dotCount + 1) % 4;
    loadingMsg.innerText = "🔮 Ворожу" + ".".repeat(dotCount);
  }, 500);

  const messages = [
    {
      role: "system",
      content: "Ти виступаєш у ролі ворожки. Відповідай на питання інтуїтивно, м’яко й глибоко. Якщо питання немає сенсу, або не відноситься до того, про що можна ворожити відповідай так: «Спробуй ще раз. Зосередься й запитай знову.»"
    },
    {
      role: "user",
      content: question
    }
  ];

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: messages,
        temperature: 0.8,
        max_tokens: 300
      })
    });

    clearInterval(dotsInterval);

    if (!response.ok) throw new Error("Помилка відповіді від AI");

    const data = await response.json();
    const reply = data.choices[0].message.content.trim();

    loadingMsg.remove();
    addMessage(reply, "bot");
  } catch (err) {
    clearInterval(dotsInterval);
    loadingMsg.remove();
    addMessage("❌ " + err.message, "bot");
  }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

const historyList = document.getElementById("history-list");

function saveToHistory(question) {
  const li = document.createElement("li");
  li.textContent = question;
  li.onclick = () => {
    document.getElementById("question").value = question;
    askFortune();
  };
  historyList.prepend(li);
}

function newChat() {
  document.getElementById("chat-container").innerHTML = "";
  document.getElementById("start-message").style.display = "block";
  document.getElementById("chat-container").style.display = "none";
  document.getElementById("app").style.justifyContent = "center";
  document.getElementById("input-area").classList.add("centered");
  firstMessageSent = false;
}

function openLightbox() {
      const imgSrc = document.getElementById('tarot-image').src;
      document.getElementById('lightbox-img').src = imgSrc;
      document.getElementById('lightbox').style.display = 'block';
    }

    function closeLightbox() {
      document.getElementById('lightbox').style.display = 'none';
    }

    function toggleMenu() {
      const menu = document.getElementById('menu-dropdown');
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    }

    document.addEventListener('click', function (e) {
      const menu = document.getElementById('menu-dropdown');
      const button = document.getElementById('menu-button');
      if (!menu.contains(e.target) && e.target !== button) {
        menu.style.display = 'none';
      }
});



