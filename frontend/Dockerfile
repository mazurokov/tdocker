FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173

CMD sh -c "if [ \"$MODE\" = 'prod' ]; then npm run build && npx serve dist -l 5173; else npm run dev -- --host; fi"