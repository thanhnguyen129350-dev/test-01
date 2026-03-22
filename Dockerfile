FROM node:24.14.0

# Tạo thư mục app trong container
WORKDIR /app


COPY . .

# Cài dependencies
RUN npm install

# Expose port
EXPOSE 3000

# Chạy app
CMD ["node", "server.js"]
