Автоматизований тест зміни мови у Wikipedia
Цей проєкт автоматизує тест-кейс для зміни мови інтерфейсу у Wikipedia з використанням Playwright.

Автоматизований тест-кейс
ID: TC-1

Назва: Успішне перемикання мови інтерфейсу вебзастосунку Wikipedia авторизованим користувачем.

Передумови: Користувач має дійсний акаунт у Wikipedia (логін та пароль).

Браузер відкритий на головній сторінці https://en.wikipedia.org/wiki/Main_Page.

Інтерфейс спочатку встановлено англійською мовою.

Кроки: 

1. Натиснути "Log in".

2. Ввести ім'я користувача.

3. Ввести пароль.

4. Натиснути "Log in".

5. Перевірити успішний вхід (видима кнопка "Log out").

6. Натиснути "Preferences".

7. У розділі "User profile" > "Internationalisation" натиснути "More language settings".

8. Знайти "Ukrainian" та вибрати "українська".

9. Натиснути "Apply settings".

10. Перезавантажити сторінку.

11. Перевірити інтерфейс українською мовою ("Log out" змінюється на "Вийти").

Очікуваний результат: Інтерфейс застосунку відображається вибраною мовою (українською).

Постумови: Вийти з акаунта.

Як використовувати цей проєкт:

Локальний запуск

Клонувати репозиторій: git clone https://github.com/yourusername/wikipedia-playwright-test.git

Перейти в директорію: cd wikipedia-playwright-test

Встановити залежності: npm install

Встановити Playwright: npx playwright install

Скопіювати .env.example у .env та заповнити USERNAME і PASSWORD.

Запустити тест: npx playwright test

Переглянути звіт: відкрити playwright-report/index.html

Запуск у Docker

Зібрати образ: docker build -t wikipedia-language-test .

Запустити контейнер:

docker run --rm -v $(pwd)/playwright-report:/app/playwright-report -e USERNAME=your_username -e PASSWORD=your_password wikipedia-language-test

Звіт буде доступний у локальній папці open ./playwright-report/index.html
