FROM node:alpine
WORKDIR /app
COPY package.json ./
RUN npm install
ADD index.js ./
EXPOSE 5050
CMD ["node", "index.js"]