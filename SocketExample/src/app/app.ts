import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common'; // Нужно для работы циклов в HTML
import { FormsModule } from '@angular/forms';   // Нужно для работы чат-бокса (ngModel)
import { SocketService } from "./socket";

@Component({
    selector: 'app-root',
    standalone: true,                        // ВАЖНО: твой компонент теперь самостоятельный
    imports: [CommonModule, FormsModule],    // ВАЖНО: подключаем инструменты прямо здесь
    templateUrl: './app.html',
    styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, OnDestroy {

    public messages: Array<any>; // Массив всех строчек чата
    public chatBox: string;      // Переменная, куда пишется текст из поля ввода

    // В конструкторе мы "нанимаем" наш сервис (socket) на работу
    public constructor(private socket: SocketService) {
        this.messages = [];
        this.chatBox = "";
    }

    // ngOnInit — запускается ОДИН РАЗ при старте приложения
    public ngOnInit() {
        // Мы подписываемся на наш "громкоговоритель" из сервиса
        this.socket.getEventListener().subscribe(event => {
            // Если пришло сообщение от кого-то
            if(event.type == "message") {
                let data = event.data.content;
                if(event.data.sender) {
                    data = event.data.sender + ": " + data;
                }
                this.messages.push(data); // Добавляем сообщение в список на экране
            }
            // Если сокет закрылся
            if(event.type == "close") {
                this.messages.push("/Соединение потеряно");
            }
            // Если сокет открылся
            if(event.type == "open") {
                this.messages.push("/Соединение установлено");
            }
        });
    }

    // ngOnDestroy — когда мы закрываем вкладку или уходим со страницы
    public ngOnDestroy() {
        this.socket.close(); // Просим сервис закрыть сокет
    }

    // Метод для кнопки "Отправить"
    public send() {
        if(this.chatBox) {
            this.socket.send(this.chatBox); // Шлем текст в сокет
            this.chatBox = ""; // Очищаем поле ввода
        }
    }

    // Метод для выделения системных сообщений (которые начинаются на /)
    public isSystemMessage(message: string) {
        return message.startsWith("/") ? "<strong>" + message.substring(1) + "</strong>" : message;
    }
}
