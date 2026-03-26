// CHATBOT LOGIC
const faqRules = [
    { patterns: ['delivery time','how long','time','fast','quick','eta','minutes'], reply: '⏱️ We deliver in <strong>20–40 minutes</strong> to Petia Basti area. During peak hours it may take up to 50 minutes. Real-time tracking available after ordering!' },
    { patterns: ['minimum order','min order','minimum','min','how much'], reply: '🛒 Minimum order starts from just <strong>₹69</strong> depending on the restaurant. No hidden charges!' },
    { patterns: ['offer','discount','coupon','promo','deal','off','code'], reply: '🎉 Current offers:\n• <strong>FOODIEX40</strong> – 40% off on 1st order\n• <strong>FREESHIP</strong> – Free delivery above ₹199\n• <strong>WEEKEND20</strong> – 20% off weekends' },
    { patterns: ['contact','phone','call','number','reach','email','mail'], reply: '📞 Reach us at: <strong>6202305828</strong>\n📧 <strong>sumitkumardav95@gmail.com</strong>\n📸 Instagram: @sumiiit_x__24\n🐦 X: @Sumiiit_x__' },
    { patterns: ['location','address','where','area','place','zone','petia'], reply: '📍 We deliver from <strong>Petia Basti, Patna, Bihar</strong>. We cover a 5km radius including nearby areas.' },
    { patterns: ['track','order status','where is my order','tracking','status'], reply: '🔍 To track your order:\n1. Go to <strong>My Account</strong>\n2. Click on <strong>Active Orders</strong>\n3. You\'ll see live tracking on a map!' },
    { patterns: ['payment','pay','upi','card','cash','cod','online'], reply: '💳 We accept:\n• UPI (GPay, PhonePe, Paytm)\n• Credit/Debit Cards\n• Net Banking\n• Cash on Delivery (COD)' },
    { patterns: ['cancel','cancellation','refund','return','money back'], reply: '🔄 You can cancel your order within <strong>2 minutes</strong> of placing it. Refunds are processed in 5–7 business days.' },
    { patterns: ['veg','vegetarian','pure veg'], reply: '🥦 Yes! We have many <strong>pure veg restaurants</strong> on our platform. Look for the green badge when browsing restaurants.' },
    { patterns: ['hi','hello','hey','hlo','namaste','hii'], reply: '😊 Hello! Welcome to FoodieX! I\'m here to help you with orders, delivery info, offers, and more. What do you need?' },
    { patterns: ['bye','goodbye','thanks','thank you','ok','okay'], reply: '👋 Thanks for visiting FoodieX! Enjoy your meal! 🍽️' },
    { patterns: ['help','support','assist'], reply: '🆘 I can help with:\n• Delivery time & tracking\n• Offers & discounts\n• Payment options\n• Contact & location\n• Order cancellation\nJust ask!' },
    { patterns: ['restaurant','food','order','menu'], reply: '🍽️ Browse our top restaurants above! We have Biryani, Pizza, Burgers, Momos, Thali & more. Tap any restaurant to see their menu!' },
  ];

  function getBotReply(input) {
    const lower = input.toLowerCase();
    for (const rule of faqRules) {
      if (rule.patterns.some(p => lower.includes(p))) {
        return rule.reply;
      }
    }
    return "🤔 I didn't understand that. Try asking about:\n• Delivery time\n• Offers\n• Payment\n• Contact info\nOr call us at <strong>6202305828</strong>!";
  }

  function addMsg(text, type) {
    const msgs = document.getElementById('chat-msgs');
    const div = document.createElement('div');
    div.className = `msg ${type}`;
    div.innerHTML = text.replace(/\n/g, '<br>');
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendMsg() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    setTimeout(() => addMsg(getBotReply(text), 'bot'), 500);
  }

  function sendChip(el) {
    const text = el.textContent.replace(/[^\w\s?]/g, '').trim();
    addMsg(text, 'user');
    setTimeout(() => addMsg(getBotReply(text), 'bot'), 500);
  }

  function toggleChat() {
    const win = document.getElementById('chat-window');
    const icon = document.getElementById('chat-icon');
    win.classList.toggle('open');
    icon.className = win.classList.contains('open') ? 'fas fa-times' : 'fas fa-comment-dots';
  }