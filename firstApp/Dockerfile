FROM node:22-alpine AS build
WORKDIR /firstApp

COPY package*.json ./
RUN npm ci

COPY . .
ARG VITE_API_URL=http://localhost:3000
RUN npm run build

FROM node:22-alpine AS production
WORKDIR /firstApp

RUN npm install -g serve
COPY --from=build /firstApp/dist ./dist

EXPOSE 5173
CMD ["serve", "-s", "dist", "-l", "5173"]
