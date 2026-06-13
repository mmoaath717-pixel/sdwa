document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatMessages = document.getElementById('chatMessages');

    // ⚠️ ضع مفتاح الـ API الخاص بك من OpenAI هنا ليعمل الذكاء الحقيقي
    const OPENAI_API_KEY = "ضع_مفتاح_الـ_API_هنا"; 

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    async function sendMessage() {
        const text = userInput.value.trim();
        if (!text) return;

        // 1. إضافة رسالة المستخدم للواجهة
        appendMessage(text, 'user-message', '👤');
        userInput.value = '';

        // 2. إضافة رسالة "جاري التفكير..." مؤقتة من الذكاء الاصطناعي
        const thinkingMessage = appendMessage('جاري التفكير وكتابة الكود...', 'ai-message', '🤖');

        // 3. الاتصال بسيرفر الذكاء الاصطناعي الفعلي
        try {
            const response = await fetch('https://openai.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini", // نموذج سريع وممتاز للبرمجة
                    messages: [
                        { role: "system", content: "أنت خبير ومطور محترف في برمجة خوادم فايف إم (FiveM). تجيب دائماً بأكواد دقيقة بلغة Lua وتدعم أنظمة QBCore و ESX وتصليح ملفات fxmanifest وطرق حل المشاكل البرمجية باللغة العربية." },
                        { role: "user", content: text }
                    ]
                })
            });

            const data = await response.json();
            
            // حذف رسالة التفكير واستبدالها بالرد الحقيقي
            thinkingMessage.remove();

            if (data.choices && data.choices[0]) {
                const aiResponse = data.choices[0].message.content;
                appendMessage(aiResponse, 'ai-message', '🤖');
            } else {
                appendMessage('عذراً، حدث خطأ في الاتصال بالذكاء الاصطناعي. تأكد من صلاحية الـ API Key.', 'ai-message', '🤖');
            }

        } catch (error) {
            thinkingMessage.remove();
            appendMessage('فشل الاتصال بالسيرفر. يرجى التحقق من الإنترنت ومفتاح الـ API.', 'ai-message', '🤖');
            console.error(error);
        }
    }

    function appendMessage(text, className, avatar) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${className}`;
        
        messageDiv.innerHTML = `
            <div class="avatar">${avatar}</div>
            <div class="text">${text}</div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return messageDiv;
    }
});
