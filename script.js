document.addEventListener('DOMContentLoaded', () => {
    // Obtenemos los elementos de la página
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // Función para agregar un mensaje a la caja de chat
    function addMessage(sender, message) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
        messageDiv.textContent = message;
        chatBox.appendChild(messageDiv);
        
        // Mantenemos el scroll al final del chat para ver el último mensaje
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    // Función para manejar el envío de mensajes
    function sendMessage() {
        const message = userInput.value.trim();
        
        if (message) {
            // Muestra el mensaje del usuario en la interfaz
            addMessage('user', message);
            // Limpia la caja de texto
            userInput.value = '';

            // --- ESTA ES LA PARTE QUE VAMOS A MODIFICAR MÁS ADELANTE ---
            // Por ahora, solo simulamos una respuesta del bot.
            // Cuando tengamos el backend de Python, aquí haremos una llamada a la API.
            setTimeout(() => {
                const botResponse = "Mba'éichapa! Ko'ãg̃a añeha'ã aheja ndehegui. Aguero'ita jey peteĩ mba'e porãve."; // Hola, por ahora solo puedo recibir mensajes. Pronto te daré una respuesta mejor.
                addMessage('bot', botResponse);
            }, 1000);
            // --------------------------------------------------------
        }
    }

    // Escucha el clic en el botón de enviar
    sendButton.addEventListener('click', sendMessage);

    // Escucha la tecla "Enter" en la caja de texto
    userInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });

    // Mensaje de bienvenida inicial cuando la página carga
    addMessage('bot', 'Mbaʼéichapa! (Hola!) Koʼápe roipytyvõ haguã. (Estoy aquí para ayudarte.)');
});