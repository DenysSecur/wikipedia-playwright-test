FROM mcr.microsoft.com/playwright:v1.58.2-noble

WORKDIR /app

COPY . .

RUN npm install

RUN npx playwright install --with-deps

CMD ["npx", "playwright", "test"]