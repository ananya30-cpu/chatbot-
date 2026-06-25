console.log("dashboard.js loaded");

/* =========================
   FAQ TABLE
========================= */

const saveBtn =
document.getElementById("saveBtn");

async function loadFAQs() {

    try {

        const response =
        await fetch("/faqs");

        const faqs =
        await response.json();

        let html = "";

        faqs.forEach(faq => {

            html += `
            <tr>

                <td class="border p-3 text-center">
                    ${faq.id}
                </td>

                <td class="border p-3">
                    ${faq.question}
                </td>

                <td class="border p-3">
                    ${faq.answer}
                </td>

                <td class="border p-3 text-center">

                    <button
                    onclick="deleteFAQ(${faq.id})"
                    class="bg-red-500 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600">

                    Delete

                    </button>

                </td>

            </tr>
            `;
        });

        document.getElementById(
        "faqTable"
        ).innerHTML = html;

    }

    catch(error){

        console.error(
        "Error loading FAQs:",
        error
        );

    }

}

/* =========================
   DASHBOARD STATS
========================= */

async function loadStats(){

    try {

        const response =
        await fetch("/stats");

        const data =
        await response.json();

        document.getElementById(
        "faqCount"
        ).innerText =
        data.faq_count;

        document.getElementById(
        "questionCount"
        ).innerText =
        data.question_count;

        document.getElementById(
        "userCount"
        ).innerText =
        data.user_count;

    }

    catch(error){

        console.error(
        "Stats Error:",
        error
        );

    }

}

/* =========================
   ADD FAQ
========================= */

saveBtn.addEventListener(
"click",
async () => {

    const question =
    document.getElementById(
    "question"
    ).value.trim();

    const answer =
    document.getElementById(
    "answer"
    ).value.trim();

    if (!question || !answer){

        alert(
        "Please fill all fields"
        );

        return;
    }

    try {

        const response =
        await fetch(
        "/addfaq",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                question,
                answer
            })
        });

        const data =
        await response.json();

        alert(
        data.message
        );

        document.getElementById(
        "question"
        ).value = "";

        document.getElementById(
        "answer"
        ).value = "";

        await loadFAQs();

        await loadStats();

    }

    catch(error){

        console.error(error);

        alert(
        "Failed to save FAQ"
        );

    }

});

/* =========================
   DELETE FAQ
========================= */

async function deleteFAQ(id){

    const confirmDelete =
    confirm(
    "Delete this FAQ?"
    );

    if(!confirmDelete) return;

    try {

        await fetch(
        `/deletefaq/${id}`,
        {
            method:"DELETE"
        });

        await loadFAQs();

        await loadStats();

    }

    catch(error){

        console.error(
        error
        );

    }

}

/* =========================
   CHAT POPUP
========================= */

const chatBtn =
document.getElementById(
"chatBtn"
);

const chatPopup =
document.getElementById(
"chatPopup"
);

const closeChat =
document.getElementById(
"closeChat"
);

if(chatBtn){

    chatBtn.addEventListener(
    "click",
    () => {

        chatPopup.classList.toggle(
        "hidden"
        );

    });

}

if(closeChat){

    closeChat.addEventListener(
    "click",
    () => {

        chatPopup.classList.add(
        "hidden"
        );

    });

}

/* =========================
   CHATBOT
========================= */

const sendBtn =
document.getElementById(
"sendBtn"
);

const userInput =
document.getElementById(
"userInput"
);

const chatMessages =
document.getElementById(
"chatMessages"
);

if(sendBtn){

    sendBtn.addEventListener(
    "click",
    sendMessage
    );

}

if(userInput){

    userInput.addEventListener(
    "keydown",
    function(e){

        if(
        e.key === "Enter"
        ){
            sendMessage();
        }

    }
    );

}

async function sendMessage(){

    const message =
    userInput.value.trim();

    if(!message) return;

    chatMessages.innerHTML += `
    <div class="text-right mb-3">

        <span
        class="bg-purple-900 text-white px-3 py-2 rounded-lg inline-block">

        ${message}

        </span>

    </div>
    `;

    userInput.value = "";

    chatMessages.scrollTop =
    chatMessages.scrollHeight;

    try {

        const response =
        await fetch(
        "/chat",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                message
            })
        });

        const data =
        await response.json();

        chatMessages.innerHTML += `
        <div class="mb-3">

            <span
            class="bg-white px-3 py-2 rounded-lg shadow inline-block">

            ${data.reply}

            </span>

        </div>
        `;

        chatMessages.scrollTop =
        chatMessages.scrollHeight;

        await loadStats();

    }

    catch(error){

        console.error(
        error
        );

        chatMessages.innerHTML += `
        <div class="mb-3">

            <span
            class="bg-red-100 text-red-700 px-3 py-2 rounded-lg">

            Server Error

            </span>

        </div>
        `;

    }

}

/* =========================
   INITIAL LOAD
========================= */

window.onload = async () => {

    await loadFAQs();

    await loadStats();

};
