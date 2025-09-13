# React Docker Compose App

## Mô tả
Ứng dụng React được containerized với Docker và quản lý bằng Docker Compose. Dự án hỗ trợ cả môi trường development và production với Nginx reverse proxy.

## Cấu trúc dự án
```
.
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── public/
│   └── index.html
├── nginx/
│   ├── nginx.conf
│   └── default.conf
├── Dockerfile
├── docker-compose.yml          # Development
├── docker-compose.prod.yml     # Production
├── package.json
├── .dockerignore
└── README.md
```

## Yêu cầu hệ thống
- Docker Engine 20.10+
- Docker Compose v2.0+

## Kiểm tra Docker Compose
```bash
docker compose version
```

## Môi trường Development

### 1. Khởi chạy môi trường phát triển
```bash
# Từ thư mục gốc dự án
docker compose up dev --build
```

### 2. Kiểm tra ứng dụng
- Mở trình duyệt và truy cập: http://localhost:3000
- Ứng dụng hỗ trợ hot-reloading
- Sửa code trong `src/` để kiểm tra tính năng này

### 3. Dừng môi trường development
```bash
# Nhấn Ctrl+C trong terminal đang chạy
# Hoặc từ terminal khác:
docker compose down
```

## Môi trường Production

### 1. Khởi chạy môi trường production
```bash
# Build và chạy với Nginx reverse proxy
docker compose -f docker-compose.prod.yml up --build -d
```

### 2. Kiểm tra ứng dụng production
- Truy cập: http://localhost
- Ứng dụng được phục vụ qua Nginx với các tối ưu hóa:
  - Gzip compression
  - Static file caching
  - Security headers
  - Rate limiting

### 3. Dừng môi trường production
```bash
docker compose -f docker-compose.prod.yml down
```

## Các lệnh hữu ích

### Xem logs
```bash
# Development
docker compose logs -f dev

# Production
docker compose -f docker-compose.prod.yml logs -f
```

### Rebuild image
```bash
# Development
docker compose build dev --no-cache

# Production
docker compose -f docker-compose.prod.yml build --no-cache
```

### Xem trạng thái containers
```bash
docker compose ps
```

### Dọn dẹp
```bash
# Xóa containers và networks
docker compose down

# Xóa cả volumes
docker compose down -v

# Xóa images
docker compose down --rmi all
```

## Kiến trúc Production

```
[Client] → [Nginx Reverse Proxy] → [React App Container]
```

### Nginx Features:
- **Reverse Proxy**: Chuyển tiếp requests đến React app
- **Static File Caching**: Cache các file JS, CSS, images
- **Gzip Compression**: Nén response để tăng tốc độ
- **Security Headers**: Thêm các header bảo mật
- **Rate Limiting**: Giới hạn số requests
- **Health Check**: Endpoint `/health` để kiểm tra trạng thái

## Troubleshooting

### Port đã được sử dụng
```bash
# Kiểm tra process đang sử dụng port
netstat -tulpn | grep :3000

# Hoặc thay đổi port trong docker-compose.yml
ports:
  - "3001:3000"  # Sử dụng port 3001 thay vì 3000
```

### Container không khởi động
```bash
# Xem logs chi tiết
docker compose logs dev

# Kiểm tra trạng thái
docker compose ps
```

### Hot-reloading không hoạt động
- Đảm bảo `CHOKIDAR_USEPOLLING=true` trong environment
- Kiểm tra volume mapping trong docker-compose.yml

## Tùy chỉnh

### Thay đổi port
Sửa file `docker-compose.yml` hoặc `docker-compose.prod.yml`:
```yaml
ports:
  - "<port_mới>:<port_container>"
```

### Thêm environment variables
```yaml
environment:
  - REACT_APP_API_URL=http://localhost:8080
  - REACT_APP_ENV=development
```

### Cấu hình Nginx
Sửa file `nginx/default.conf` để tùy chỉnh:
- Thêm SSL/HTTPS
- Cấu hình cache
- Thêm security headers
- Load balancing

## Phát triển thêm

1. **Thêm backend API**: Tạo service mới trong docker-compose
2. **Database**: Thêm PostgreSQL/MySQL container
3. **SSL/HTTPS**: Cấu hình Let's Encrypt với Nginx
4. **Monitoring**: Thêm Prometheus + Grafana
5. **CI/CD**: Tích hợp với GitHub Actions

## Liên hệ
Nếu có vấn đề, vui lòng tạo issue hoặc liên hệ team phát triển.