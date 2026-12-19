FROM node:jod-alpine3.24
COPY . .
RUN npm install
EXPOSE 3000
CMD ["node", "server.js"]